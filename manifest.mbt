///|
priv struct Expected {
  amount : Int64
  row : Int32
}

///|
fn Report::difference(
  self : Report,
  code : String,
  zh : String,
  en : String,
  row : Int32?,
  src : Source?,
  kind~ : String = "failed",
) -> Unit {
  self.status = kind
  self.reconciliation = kind
  if self.issues.length() >= 40 {
    self.truncated = true
    return
  }
  self.issues.push({ layer: "manifest", kind, code, zh, en, row, source: src, })
}

// Deliberately narrow CSV: no escaping, quoted fields, spaces or implicit units.
// Parse and validate the entire manifest before comparing even one item.

///|
fn read_manifest(
  r : Report,
  csv : String,
  dest : Map[String, Expected],
) -> Unit {
  if csv.length() > 262144 {
    return r.difference(
      "CSV_SIZE",
      "清册过大",
      "Manifest too large",
      None,
      None,
      kind="unsupported",
    )
  }
  let rows = csv.replace_all(old="\r\n", new="\n").split("\n").to_array()
  if csv.has_suffix("\n") {
    ignore(rows.pop())
  }
  if rows.length() < 2 || rows[0] != "shipment,scheme,item,unit,quantity" {
    return r.difference(
      "CSV_HEADER",
      "要求固定表头和至少一行数据",
      "Expected exact CSV header and at least one row",
      Some(1),
      None,
      kind="unsupported",
    )
  }
  for i = 1; i < rows.length(); i = i + 1 {
    let parts = rows[i].split(",").map(v => v.to_owned()).to_array()
    let row = Some(i + 1)
    if parts.length() != 5 ||
      !scheme_ok(parts[1]) ||
      !token(parts[2], 35) ||
      !unit_ok(parts[3]) {
      return r.difference(
        "CSV_FIELDS",
        "清册列数、商品或单位无法识别",
        "Unsupported CSV fields, scheme or unit",
        row,
        None,
        kind="unsupported",
      )
    }
    if parts[0] != r.shipment {
      return r.difference(
        "CSV_SHIPMENT",
        "清册批次与 BGM 不一致",
        "Manifest shipment differs from BGM",
        row,
        None,
        kind="unknown",
      )
    }
    let key = key_for(parts[0], parts[1], parts[2], parts[3])
    guard milli(parts[4], '.') is Some(amount) &&
      (parts[3] != "PCE" || amount % 1000L == 0L) else {
      return r.difference(
        "CSV_QUANTITY",
        "清册数量格式不支持",
        "Unsupported manifest quantity",
        row,
        None,
        kind="unsupported",
      )
    }
    if dest.contains(key) {
      return r.difference(
        "CSV_DUPLICATE",
        "清册键重复，无法唯一核对",
        "Duplicate manifest key",
        row,
        None,
        kind="unknown",
      )
    }
    dest[key] = { amount, row: i + 1, }
  }
}

///|
fn reconcile(
  r : Report,
  sums : Map[String, Sum],
  csv : String,
  supplied : Bool,
) -> Unit {
  let expected : Map[String, Expected] = Map([])
  if supplied {
    read_manifest(r, csv, expected)
    if !r.issues.is_empty() {
      return
    }
    r.reconciliation = "passed"
  }
  for key, sum in sums {
    let actual = decimal(sum.amount)
    let refs = sum.refs
    if expected.get(key) is Some(e) {
      let want = decimal(e.amount)
      let outcome = if sum.amount < e.amount {
        "SHORT"
      } else if sum.amount > e.amount {
        "OVER"
      } else {
        "MATCH"
      }
      if outcome != "MATCH" {
        let label = if outcome == "SHORT" { "缺发" } else { "超发" }
        r.difference(
          outcome,
          "\{label} \{key}，应发 \{want}，报文数量 \{actual}",
          "\{key} expected \{want}, advised \{actual}",
          Some(e.row),
          refs.get(0),
        )
      }
      r.totals.push({
        key,
        actual,
        expected: Some(want),
        outcome,
        rows: refs,
        csv_row: Some(e.row),
        delta: Some(signed_difference(sum.amount, e.amount)),
      })
    } else {
      if supplied {
        r.difference(
          "UNLISTED",
          "清册未列该商品或单位 \{key}",
          "Unlisted item or unit \{key}",
          None,
          refs.get(0),
        )
      }
      r.totals.push({
        key,
        actual,
        expected: None,
        csv_row: None,
        delta: None,
        outcome: if supplied {
          "UNLISTED"
        } else {
          "OBSERVED"
        },
        rows: refs,
      })
    }
  }
  for key, e in expected {
    if !sums.contains(key) {
      let want = decimal(e.amount)
      r.difference(
        "MISSING",
        "未见清册商品及单位 \{key}，应发 \{want}",
        "Missing \{key}, expected \{want}",
        Some(e.row),
        None,
      )
      r.totals.push({
        key,
        actual: "0",
        expected: Some(want),
        csv_row: Some(e.row),
        delta: Some(signed_difference(0L, e.amount)),
        outcome: "MISSING",
        rows: [],
      })
    }
  }
}

// Compute signed deltas in the same exact domain as totals, never in UI code.

///|
fn signed_difference(actual : Int64, expected : Int64) -> String {
  if actual < expected {
    "-" + decimal(expected - actual)
  } else if actual > expected {
    "+" + decimal(actual - expected)
  } else {
    "0"
  }
}
