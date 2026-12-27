///|
priv struct Node {
  id : String
  parent : String
  cps : @edi.Segment
  body : Array[@edi.Segment]
  mut children : Int32
  mut depth : Int32
  mut color : Int32
}

// One UNB/UNH envelope has already been validated by MoonEdifact.
// Separate CPS slices before assigning any QTY, so no stale LIN can cross a boundary.

///|
fn analyze(
  doc : @edi.Document,
  r : Report,
  csv : String,
  supplied : Bool,
) -> Unit {
  let ss = doc.segments
  if !shape(ss[0], [2, 1, 1, 2, 1]) {
    return r.stop(
      ss[0],
      "UNB_SCOPE",
      "仅接受基础交换头，不处理额外参数",
      "Only the minimal UNB fields are supported",
    )
  }
  let h = ss[1]
  if !shape(h, [1, 4]) ||
    field(h, 1) != "DESADV" ||
    field(h, 1, c=1) != "D" ||
    field(h, 1, c=2) != "96A" ||
    field(h, 1, c=3) != "UN" {
    return r.stop(
      h, "MESSAGE_TYPE", "仅处理 DESADV:D:96A:UN", "Expected DESADV:D:96A:UN",
    )
  }
  let b = ss[2]
  if b.tag != "BGM" ||
    !shape(b, [1, 1, 1]) ||
    field(b, 0) != "351" ||
    !token(field(b, 1), 35) ||
    field(b, 2) != "9" {
    return r.stop(
      b, "BGM_SCOPE", "要求 BGM+351+批次标识+9", "Expected BGM+351+shipment+9",
    )
  }
  r.shipment = field(b, 1)
  let nodes : Map[String, Node] = Map([])
  let mut current : Node? = None
  let dtm = ss[3]
  if dtm.tag != "DTM" {
    return r.stop(
      dtm,
      "DTM_MISSING",
      "BGM 后需要一条通知日期 DTM",
      "Document date DTM required immediately after BGM",
      kind="failed",
    )
  }
  if !shape(dtm, [3]) || field(dtm, 0) != "137" || field(dtm, 0, c=2) != "102" {
    return r.stop(
      dtm, "DTM_SCOPE", "仅支持 DTM+137:YYYYMMDD:102", "Only DTM+137:YYYYMMDD:102 is supported",
    )
  }
  if !calendar_day(field(dtm, 0, c=1)) {
    return r.stop(
      dtm,
      "DTM_DATE",
      "通知日期须为有效公历日期 YYYYMMDD",
      "Expected a real Gregorian date YYYYMMDD",
      kind="failed",
    )
  }
  for i = 4; i < ss.length() - 2; i = i + 1 {
    let s = ss[i]
    if s.tag == "CPS" {
      let id = field(s, 0)
      let parent = field(s, 1)
      if !(shape(s, [1]) || shape(s, [1, 1])) ||
        !token(id, 12) ||
        (parent != "" && !token(parent, 12)) {
        return r.stop(
          s, "CPS_FIELDS", "仅支持 CPS 标识和可选父标识", "Expected CPS id and optional parent only",
        )
      }
      if nodes.get(id) is Some(prev) {
        let code = if prev.parent == parent {
          "CPS_DUPLICATE"
        } else {
          "CPS_CONFLICT"
        }
        return r.stop(
          s,
          code,
          "节点 \{id} 重复，首次见段 \{prev.cps.index}",
          "Duplicate node \{id}, first seen at segment \{prev.cps.index}",
          kind="failed",
        )
      }
      let n : Node = {
        id,
        parent,
        cps: s,
        body: [],
        children: 0,
        depth: 0,
        color: 0,
      }
      nodes[id] = n
      current = Some(n)
    } else if current is Some(n) {
      if s.tag != "PAC" && s.tag != "LIN" && s.tag != "QTY" {
        return r.stop(
          s,
          "SEGMENT_SCOPE",
          "不支持 \{s.tag}，停止解释后续数量",
          "Unsupported \{s.tag}, QTY context uncertain",
        )
      }
      n.body.push(s)
    } else {
      return r.stop(
        s, "NO_CPS", "本段不在受支持的 CPS 分组内", "Segment outside a supported CPS group",
      )
    }
  }
  if nodes.is_empty() {
    return r.stop(b, "NO_CPS", "缺少包装层级", "No packing hierarchy")
  }
  hierarchy(nodes, r)
  if !r.issues.is_empty() {
    return
  }
  let sums : Map[String, Sum] = Map([])
  let ids : Map[String, Bool] = Map([])
  let mark = if doc.profile.decimal == b',' { ',' } else { '.' }
  for n in nodes.values() {
    scan_lines(r, n, sums, ids, mark)
    if !r.issues.is_empty() {
      return
    }
  }
  r.business = "passed"
  r.status = "passed"
  reconcile(r, sums, csv, supplied)
}

///|
fn hierarchy(nodes : Map[String, Node], r : Report) -> Unit {
  let roots : Array[Node] = []
  for n in nodes.values() {
    if n.parent == "" {
      roots.push(n)
    } else if nodes.get(n.parent) is Some(p) {
      p.children += 1
    } else {
      return r.stop(
        n.cps,
        "CPS_ORPHAN",
        "父节点 \{n.parent} 未声明",
        "Undeclared parent \{n.parent}",
        kind="failed",
      )
    }
  }
  // Iterative three-color walk. Detect cycles before reporting forward references.
  for n in nodes.values() {
    let path : Array[Node] = []
    let mut cursor = n
    while cursor.color == 0 {
      cursor.color = 1
      path.push(cursor)
      if cursor.parent == "" {
        break
      }
      cursor = nodes[cursor.parent]
    }
    if cursor.color == 1 && cursor.parent != "" {
      return r.stop(
        cursor.cps,
        "CPS_CYCLE",
        "节点 \{cursor.id} 位于环中",
        "Parent cycle at \{cursor.id}",
        kind="failed",
      )
    }
    for x in path {
      x.color = 2
    }
  }
  if roots.length() != 1 {
    return r.stop(
      roots[1].cps,
      "ROOT_SCOPE",
      "仅支持一个逻辑根",
      "Expected one logical root",
    )
  }
  // Resolve every reference before comparing declared root totals.
  for n in nodes.values() {
    if n.parent != "" && nodes[n.parent].cps.index >= n.cps.index {
      return r.stop(
        n.cps,
        "CPS_FORWARD",
        "约定父节点先声明",
        "Profile requires parent before child",
      )
    }
    for i, s in n.body {
      if i > 0 && s.tag == "PAC" {
        return r.stop(
          s, "PAC_REPEAT", "同层多个 PAC 归属不明确", "Multiple PAC groups are ambiguous",
        )
      }
    }
  }
  let root = roots[0]
  let mut root_type = ""
  for n in nodes.values() {
    if n.parent != "" {
      let p = nodes[n.parent]
      if p.cps.index >= n.cps.index {
        return r.stop(
          n.cps,
          "CPS_FORWARD",
          "约定父节点先声明",
          "Profile requires parent before child",
        )
      }
      n.depth = p.depth + 1
    }
    guard n.body.get(0) is Some(pac) else {
      return r.stop(
        n.cps,
        "PAC_MISSING",
        "每层需一个 PAC",
        "One PAC required per CPS",
      )
    }
    if pac.tag != "PAC" {
      return r.stop(
        pac, "PAC_MISSING", "每个 CPS 后应紧跟 PAC", "Expected PAC immediately after CPS",
      )
    }
    let count = field(pac, 0)
    let typ = field(pac, 2)
    if !shape(pac, [1, 1, 1]) ||
      field(pac, 1) != "" ||
      (typ != "CT" && typ != "PX") {
      return r.stop(
        pac, "PAC_TYPE", "只支持 PAC+数量++CT 或 PX", "Expected PAC+count++CT or PX",
      )
    }
    if !digits(count, 8) || count.trim_start(chars="0").is_empty() {
      return r.stop(
        pac,
        "PAC_COUNT",
        "包装数应为 1 至 8 位正整数",
        "Package count must be a positive integer of up to eight digits",
        kind="failed",
      )
    }
    let normalized = count.trim_start(chars="0").to_owned()
    if n.parent == "" {
      if n.children == 0 {
        return r.stop(
          n.cps,
          "ROOT_ONLY",
          "根为逻辑汇总，需下设实体包装",
          "Logical root needs physical children",
        )
      }
      root_type = typ
      if normalized != root.children.to_string() {
        return r.stop(
          pac,
          "ROOT_COUNT",
          "根声明 \{count}，直接子包装为 \{root.children}",
          "Root declares \{count}, found \{root.children} direct children",
          kind="failed",
        )
      }
    } else {
      if normalized != "1" {
        return r.stop(
          pac, "ENTITY_COUNT", "每个非根节点仅代表一个实体包装", "One physical package per non-root CPS",
        )
      }
      if n.depth == 1 && typ != root_type {
        return r.stop(
          pac,
          "ROOT_TYPE",
          "直接子包装与根声明类型 \{root_type} 不符",
          "Direct child disagrees with declared root type \{root_type}",
          kind="failed",
        )
      }
      r.entities[typ] = r.entities.get_or_default(typ, 0) + 1
    }
    r.packages.push({
      id: n.id,
      parent: n.parent,
      depth: n.depth,
      count,
      package_type: typ,
      cps: source(n.cps),
      pac: source(pac),
    })
  }
}
