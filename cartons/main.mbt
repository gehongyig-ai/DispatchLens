// DL-CT/1. Never take a user-supplied report as the source of truth.
// Read only the typed projection needed from the frozen dispatchlens/1 result.

///|
#derive(FromJson)
priv struct Node {
  id : String
  parent : String
  package_type : String
  cps : Json
  pac : Json
}

///|
#derive(FromJson, ToJson)
priv struct Line {
  cps : String
  line : String
  key : String
  raw_quantity : String
  lin : Json
  qty : Json
}

///|
#derive(FromJson)
priv struct BaseIssue {
  code : String
  zh : String
  en : String
  source : Json?
}

///|
#derive(FromJson)
priv struct Shipment {
  profile : String
  status : String
  business : String
  shipment : String
  packages : Array[Node]
  lines : Array[Line]
  issues : Array[BaseIssue]
  truncated : Bool
}

///|
#derive(ToJson)
priv struct Problem {
  code : String
  zh : String
  en : String
  plan_row : Int32?
  first_row : Int32?
  source : Json?
}

///|
#derive(ToJson)
priv struct Row {
  cps : String
  key : String
  actual : String
  expected : String?
  delta : String?
  outcome : String
  plan_row : Int32?
  cps_source : Json
  pac_source : Json
  lines : Array[Line]
}

///|
#derive(ToJson)
priv struct Comparison {
  schema : String
  profile : String
  shipment : String
  mut status : String
  mut issue : Problem?
  rows : Array[Row]
}

///|
priv struct Group {
  node : Node
  key : String
  mut actual : Int64
  lines : Array[Line]
  mut expected : Int64?
  mut row : Int32?
}

///|
fn Comparison::stop(
  self : Comparison,
  status : String,
  code : String,
  zh : String,
  en : String,
  row? : Int32,
  first? : Int32,
  source? : Json,
) -> Unit {
  self.status = status
  self.issue = Some({ code, zh, en, plan_row: row, first_row: first, source, })
  self.rows.clear()
}

///|
fn token(s : String, max : Int32) -> Bool {
  if s.is_empty() || s.length() > max {
    return false
  }
  for c in s {
    if !((c >= 'A' && c <= 'Z') ||
      (c >= '0' && c <= '9') ||
      c == '-' ||
      c == '.') {
      return false
    }
  }
  true
}

///|
// Plan grammar: unsigned decimal with at most 15 digits and 3 places.
// Every individual value, scaled by 1000, fits in a signed Int64.
fn milli(s : String) -> Int64? {
  let mut v = 0L
  let mut digits = 0
  let mut places = -1
  for c in s {
    if c == '.' && digits > 0 && places < 0 {
      places = 0
      continue
    }
    if c < '0' || c > '9' || digits >= 15 || places >= 3 {
      return None
    }
    v = v * 10L + (c.to_int() - 48).to_int64()
    digits += 1
    if places >= 0 {
      places += 1
    }
  }
  if places == 0 || v == 0L {
    return None
  }
  Some(
    v *
    (match places {
      1 => 100L
      2 => 10L
      3 => 1L
      _ => 1000L
    }),
  )
}

///|
fn decimal(v : Int64) -> String {
  let whole = (v / 1000L).to_string()
  if v % 1000L == 0L {
    return whole
  }
  whole +
  "." +
  (1000L + v % 1000L).to_string()[1:].trim_end(chars="0").to_owned()
}

///|
fn group_for(groups : Map[String, Group], n : Node, key : String) -> Group {
  // Both CPS IDs and all key components exclude the slash delimiter.
  groups.get_or_init(n.id + "/" + key, fn() {
    { node: n, key, actual: 0L, lines: [], expected: None, row: None, }
  })
}

///|
fn compare(r : Comparison, doc : Shipment, csv : String) -> Unit {
  if doc.status != "passed" ||
    doc.business != "passed" ||
    doc.truncated ||
    doc.profile != "DL-D96A/1" {
    if doc.issues.get(0) is Some(i) {
      r.issue = Some({
        code: i.code,
        zh: i.zh,
        en: i.en,
        source: i.source,
        plan_row: None,
        first_row: None,
      })
      return
    }
    return r.stop(
      "not_checked", "BASE", "基础报文未通过", "Source check incomplete",
    )
  }
  if csv.length() > 262144 || @utf8.encode(csv).length() > 262144 {
    return r.stop(
      "unsupported", "PLAN_SIZE", "计划超过 256 KiB", "Plan exceeds 256 KiB",
    )
  }
  let nodes : Map[String, Node] = Map([])
  let parents : Map[String, Bool] = Map([])
  for n in doc.packages {
    nodes[n.id] = n
    if n.parent != "" {
      parents[n.parent] = true
    }
  }
  let groups : Map[String, Group] = Map([])
  for l in doc.lines {
    let node = nodes[l.cps]
    if node.package_type != "CT" {
      return r.stop(
        "unsupported",
        "LEAF_TYPE",
        "只支持由叶箱 CT 承载的商品",
        "Only leaf CT cartons may carry items",
        source=node.pac,
      )
    }
    let g = group_for(groups, node, l.key)
    guard milli(l.raw_quantity.replace(old=",", new=".")) is Some(q) &&
      g.actual <= 9223372036854775807L - q else {
      return r.stop(
        "not_checked",
        "BASE_QUANTITY",
        "无法精确复核数量",
        "Source quantity unavailable",
        source=l.qty,
      )
    }
    g.actual += q
    g.lines.push(l)
  }
  let records = csv.replace_all(old="\r\n", new="\n").split("\n").to_array()
  if csv.has_suffix("\n") {
    ignore(records.pop())
  }
  if records.length() < 2 ||
    records[0] != "shipment,cps,scheme,item,unit,quantity" {
    return r.stop(
      "unsupported",
      "PLAN_HEADER",
      "需固定六列表头和至少一行计划",
      "Expected six-column plan header and at least one row",
      row=1,
    )
  }
  // Validate every plan row before materializing any comparisons.
  for i = 1; i < records.length(); i = i + 1 {
    let row = i + 1
    let a = records[i].split(",").map(v => v.to_owned()).to_array()
    if a.length() != 6 ||
      !token(a[0], 35) ||
      !token(a[1], 12) ||
      !["SA", "BP", "EN"].contains(a[2]) ||
      !token(a[3], 35) {
      return r.stop(
        "unsupported",
        "PLAN_FIELDS",
        "检查六列字段、标识及商品类型",
        "Check the six fields, identifiers and scheme",
        row~,
      )
    }
    if a[0] != doc.shipment {
      return r.stop(
        "unknown",
        "PLAN_SHIPMENT",
        "批次与 BGM 不符",
        "Shipment differs from BGM",
        row~,
      )
    }
    guard nodes.get(a[1]) is Some(n) else {
      return r.stop(
        "unknown",
        "PLAN_CPS",
        "报文未声明该 CPS 标识",
        "No such CPS identifier in this message",
        row~,
      )
    }
    if n.parent == "" {
      return r.stop(
        "unsupported",
        "PLAN_ROOT",
        "逻辑根不能作为箱号",
        "Logical root is not a carton",
        row~,
        source=n.cps,
      )
    }
    if n.package_type != "CT" {
      return r.stop(
        "unsupported",
        "PLAN_PALLET",
        "托盘不能作为叶箱",
        "A pallet is not a carton",
        row~,
        source=n.pac,
      )
    }
    if parents.contains(n.id) {
      return r.stop(
        "unsupported",
        "PLAN_PARENT",
        "该箱仍有下级包装",
        "Only a leaf carton can be planned",
        row~,
        source=n.cps,
      )
    }
    if a[4] != "KGM" && a[4] != "PCE" {
      return r.stop(
        "unsupported",
        "PLAN_UNIT",
        "单位限 PCE 或 KGM",
        "Use PCE or KGM",
        row~,
      )
    }
    guard milli(a[5]) is Some(v) && (a[4] != "PCE" || v % 1000L == 0L) else {
      return r.stop(
        "unsupported",
        "PLAN_QUANTITY",
        "数量须为正，最多 15 位数字和 3 位小数，件数须为整数",
        "Positive quantity, up to 15 digits and 3 places, whole PCE only",
        row~,
      )
    }
    let key = a[0] + "/" + a[2] + ":" + a[3] + "/" + a[4]
    let g = group_for(groups, n, key)
    if g.row is Some(first) {
      return r.stop(
        "unknown",
        "PLAN_DUPLICATE",
        "箱内商品和单位的计划行重复",
        "Duplicate carton/item/unit key",
        row~,
        first~,
        source=n.cps,
      )
    }
    g.row = Some(row)
    g.expected = Some(v)
  }
  r.status = "passed"
  for g in groups.values() {
    let v = g.actual
    let (outcome, delta) = match g.expected {
      None => ("UNLISTED", None)
      Some(e) if v < e =>
        (if v == 0L { "MISSING" } else { "SHORT" }, Some("-" + decimal(e - v)))
      Some(e) if v > e => ("OVER", Some("+" + decimal(v - e)))
      _ => ("MATCH", Some("0"))
    }
    if outcome != "MATCH" {
      r.status = "failed"
    }
    r.rows.push({
      cps: g.node.id,
      key: g.key,
      actual: decimal(v),
      expected: g.expected.map(decimal),
      delta,
      outcome,
      plan_row: g.row,
      cps_source: g.node.cps,
      pac_source: g.node.pac,
      lines: g.lines,
    })
  }
}

///|
fn location(j : Json) -> String {
  guard j is Object(m) else { return "" }
  let id = m.get("segment").map(v => v.stringify()).unwrap_or("?")
  let a = m.get("start").map(v => v.stringify()).unwrap_or("?")
  let b = m.get("end").map(v => v.stringify()).unwrap_or("?")
  "#" + id + " [" + a + "," + b + ")"
}

///|
fn text_report(r : Comparison, zh : Bool) -> String {
  let parts = [
    (if zh { "逐箱计划核对" } else { "Carton plan" }) +
    " · " +
    r.shipment +
    " · " +
    r.status,
  ]
  if r.status == "not_requested" {
    parts.push(
      if zh {
        "未提供逐箱计划，未核对各箱"
      } else {
        "No plan supplied. Cartons not compared."
      },
    )
  }
  if r.issue is Some(i) {
    parts.push(i.code + " " + (if zh { i.zh } else { i.en }))
    if i.source is Some(s) {
      parts.push("EDI " + location(s))
    }
    if i.first_row is Some(n) {
      parts.push("CSV #" + n.to_string())
    }
    if i.plan_row is Some(n) {
      parts.push("CSV #" + n.to_string())
    }
  }
  for x in r.rows {
    let refs = x.lines.map(l => location(l.qty)).join(" ")
    let row = x.plan_row.map(n => n.to_string()).unwrap_or("—")
    let want = x.expected.unwrap_or("—")
    let d = x.delta.unwrap_or("—")
    let values = if zh {
      "报文 \{x.actual} 计划 \{want} 差额 \{d}"
    } else {
      "advised \{x.actual} planned \{want} delta \{d}"
    }
    parts.push(
      "CPS \{x.cps} \{x.key} \{values} \{x.outcome} CSV \{row} QTY \{refs}",
    )
  }
  parts.join("\n") + "\n"
}

///|
#export_name("checkCartons")
pub fn check_cartons(
  raw : Bytes,
  csv : String,
  supplied : Bool,
  mode : String,
) -> String {
  let doc : Shipment? = if supplied {
    Some(@json.from_json(@json.parse(@base.check(raw, "", false, "json")))) catch {
      _ => None
    }
  } else {
    None
  }
  let r : Comparison = {
    schema: "dispatchlens-cartons/1",
    profile: "DL-CT/1",
    shipment: doc.map(x => x.shipment).unwrap_or(""),
    status: "not_checked",
    issue: None,
    rows: [],
  }
  if !supplied {
    r.status = "not_requested"
  } else if doc is Some(value) {
    compare(r, value, csv)
  } else {
    r.stop(
      "not_checked", "BASE_FORMAT", "无法读取原报文报告", "Unable to read validator output",
    )
  }
  if mode == "json" {
    @json.to_json(r).stringify()
  } else {
    text_report(r, mode == "zh")
  }
}
