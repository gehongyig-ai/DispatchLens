// A closed grammar: PAC (LIN QTY+12)+ on leaves. No traversal into subgroups.

///|
fn scan_lines(
  r : Report,
  n : Node,
  sums : Map[String, Sum],
  ids : Map[String, Bool],
  mark : Char,
) -> Unit {
  let body = n.body
  if n.children == 0 && body.length() == 1 {
    return r.stop(
      n.cps,
      "LEAF_EMPTY",
      "叶包装缺少商品行",
      "Leaf requires item lines",
      kind="unknown",
    )
  }
  let mut i = 1
  while i < body.length() {
    let lin = body[i]
    if lin.tag == "QTY" {
      if i == 1 {
        return r.stop(
          lin, "PAC_QTY", "包装级 QTY 不参与发货量", "Package-level QTY is outside the shipment calculation",
        )
      }
      if field(lin, 0) != "12" {
        return r.stop(
          lin, "QTY_QUALIFIER", "仅处理限定符 12", "Only dispatch qualifier 12 is supported",
        )
      }
      return r.stop(
        lin,
        "QTY_REPEAT",
        "同一行有多个发货数量",
        "Multiple despatch quantities on one line",
        kind="unknown",
      )
    }
    if n.children != 0 {
      return r.stop(
        lin, "NONLEAF_LIN", "只允许叶节点承载商品行", "Only leaf nodes carry lines",
      )
    }
    let line = field(lin, 0)
    let item = field(lin, 2)
    let scheme = field(lin, 2, c=1)
    if lin.tag != "LIN" ||
      !shape(lin, [1, 1, 2]) ||
      !digits(line, 6) ||
      field(lin, 1) != "" ||
      !token(item, 35) ||
      !scheme_ok(scheme) {
      return r.stop(
        lin, "LIN_FIELDS", "需要行号和 SA、BP 或 EN 商品标识", "Expected line number and SA, BP or EN item id",
      )
    }
    let canonical = line.trim_start(chars="0").to_owned()
    if ids.contains(canonical) {
      return r.stop(
        lin,
        "LIN_REPEAT",
        "同一报文内行号重复",
        "Duplicate line number within message",
        kind="unknown",
      )
    }
    ids[canonical] = true
    if i + 1 >= body.length() || body[i + 1].tag != "QTY" {
      return r.stop(
        lin,
        "QTY_MISSING",
        "缺少直接归属的 QTY+12",
        "No direct QTY+12 for line",
        kind="unknown",
      )
    }
    let q = body[i + 1]
    if field(q, 0) != "12" {
      return r.stop(
        q, "QTY_QUALIFIER", "只接受发货数量限定符 12", "Only dispatch qualifier 12 is supported",
      )
    }
    let unit = field(q, 0, c=2)
    if !shape(q, [3]) || !unit_ok(unit) {
      return r.stop(
        q, "QTY_UNIT", "要求明确单位 PCE 或 KGM，不换算", "Explicit PCE or KGM required, no conversion",
      )
    }
    let raw = field(q, 0, c=1)
    guard milli(raw, mark) is Some(amount) else {
      return r.stop(
        q, "QTY_NUMBER", "仅处理正数量，最多 15 位数字、3 位小数，须匹配小数点",
        "Expected positive quantity, at most 15 digits and 3 decimals with matching decimal mark",
      )
    }
    if unit == "PCE" && amount % 1000L != 0L {
      return r.stop(
        q, "QTY_PIECES", "件数应为整数", "Whole pieces required",
      )
    }
    let key = key_for(r.shipment, scheme, item, unit)
    let sum = sums.get_or_init(key, fn() { { amount: 0L, refs: [], } })
    if sum.amount > 9223372036854775807L - amount {
      return r.stop(
        q, "SUM_OVERFLOW", "累加超出精确表示范围", "Scaled sum exceeds signed 64-bit range",
      )
    }
    sum.amount += amount
    sum.refs.push(source(q))
    r.lines.push({
      cps: n.id,
      line,
      key,
      raw_quantity: raw,
      lin: source(lin),
      qty: source(q),
    })
    i += 2
  }
}
