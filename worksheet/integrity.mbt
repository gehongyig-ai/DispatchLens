// Check consistency of the *report*, without attempting to parse EDI again.
// A self-consistent JSON file is still not evidence of its origin. Entry points
// regenerate the report from raw input before assessing any worksheet.

///|
fn index_value(j : Json) -> Int32? {
  match j {
    Number(n, ..) if n >= 0.0 && n <= 1048576.0 && n == n.to_int().to_double() =>
      Some(n.to_int())
    _ => None
  }
}

///|
fn report_id(s : String, bound : Int32, digits_only~ : Bool = false) -> Bool {
  if s.length() == 0 || s.length() > bound {
    return false
  }
  for c in s {
    if c >= '0' && c <= '9' {
      continue
    }
    if digits_only || !(c == '-' || c == '.' || (c >= 'A' && c <= 'Z')) {
      return false
    }
  }
  true
}

///|
fn key_matches(key : String, ship : String) -> Bool {
  let parts = key.split("/").collect()
  guard parts.length() == 3 &&
    parts[0] == ship &&
    (parts[2] == "PCE" || parts[2] == "KGM") else {
    return false
  }
  let item = parts[1].split(":").collect()
  item.length() == 2 &&
  ["SA", "BP", "EN"].contains(item[0].to_owned()) &&
  report_id(item[1].to_owned(), 35)
}

///|
fn positive_quantity(key : String, s : String) -> Bool {
  if s.has_prefix("-") ||
    s.has_prefix("+") ||
    s.length() > (if s.contains(".") { 16 } else { 15 }) {
    return false
  }
  guard decimal(s) is Some(v) else { return false }
  v > 0L && (!key.has_suffix("/PCE") || v % 1000L == 0L)
}

///|
// In the closed, successful profile the four headers precede CPS/PAC and
// LIN/QTY pairs. Check their order, identity and ownership in a single walk.
fn consistent_tree(r : Json, ss : Array[Json]) -> Bool {
  let ps = arr(get(r, "packages"))
  let ls = arr(get(r, "lines"))
  let ship = txt(get(r, "shipment"))
  if ps.length() < 2 ||
    ls.is_empty() ||
    !report_id(ship, 35) ||
    ss.length() != 6 + 2 * (ps.length() + ls.length()) {
    return false
  }
  let depths : Map[String, Int32] = Map([])
  let parents : Map[String, Bool] = Map([])
  let loaded : Map[String, Bool] = Map([])
  let line_numbers : Map[String, Bool] = Map([])
  let root = txt(get(ps[0], "id"))
  let mut owner = ""
  let mut p = 0
  let mut l = 0
  let mut direct = 0
  let mut mark = ""
  for pos = 4; pos < ss.length() - 2; pos = pos + 2 {
    if p < ps.length() && get(ps[p], "cps") == ss[pos] {
      let node = ps[p]
      let id = txt(get(node, "id"))
      guard get(node, "parent") is String(parent) else { return false }
      let count = txt(get(node, "count"))
      if get(node, "pac") != ss[pos + 1] ||
        !report_id(id, 12) ||
        depths.contains(id) ||
        !report_id(count, 8, digits_only=true) {
        return false
      }
      let owner_width = if parent == "" { 0 } else { 1 + parent.length() }
      if span_width(ss[pos]) < 5 + id.length() + owner_width ||
        span_width(ss[pos + 1]) < 9 + count.length() {
        return false
      }
      let depth = if p == 0 {
        if parent != "" {
          return false
        }
        0
      } else {
        guard depths.get(parent) is Some(d) else { return false }
        if count.trim_start(chars="0") != "1" || loaded.contains(parent) {
          return false
        }
        if parent == root {
          if get(node, "package_type") != get(ps[0], "package_type") {
            return false
          }
          direct += 1
        }
        parents[parent] = true
        d + 1
      }
      if index_value(get(node, "depth")) != Some(depth) {
        return false
      }
      depths[id] = depth
      owner = id
      p += 1
    } else {
      if l >= ls.length() || owner == "" || owner == root {
        return false
      }
      let line = ls[l]
      let number = txt(get(line, "line"))
      let canonical = number.trim_start(chars="0").to_owned()
      let key = txt(get(line, "key"))
      let raw = txt(get(line, "raw_quantity"))
      if get(line, "lin") != ss[pos] ||
        get(line, "qty") != ss[pos + 1] ||
        txt(get(line, "cps")) != owner ||
        !report_id(number, 6, digits_only=true) ||
        line_numbers.contains(canonical) ||
        !key_matches(key, ship) ||
        !positive_quantity(key, raw.replace(old=",", new=".")) {
        return false
      }
      // Escapes can make a raw segment longer but never shorter.
      let item_width = key.length() - ship.length() - 8
      if span_width(ss[pos]) < 10 + number.length() + item_width ||
        span_width(ss[pos + 1]) < 12 + raw.length() {
        return false
      }
      let sep = if raw.contains(",") {
        ","
      } else if raw.contains(".") {
        "."
      } else {
        ""
      }
      if sep != "" {
        if mark != "" && sep != mark {
          return false
        }
        mark = sep
      }
      line_numbers[canonical] = true
      loaded[owner] = true
      l += 1
    }
  }
  guard get(r, "entities") is Object(counts) else { return false }
  for key, value in counts {
    if !["CT", "PX"].contains(key) || integer(value) is None {
      return false
    }
  }
  p == ps.length() &&
  l == ls.length() &&
  parents.length() + loaded.length() == p &&
  direct > 0 &&
  txt(get(ps[0], "count")).trim_start(chars="0").to_owned() ==
  direct.to_string()
}

///|
fn consistent_totals(r : Json, mode : String, issues : Array[Json]) -> Bool {
  let ship = txt(get(r, "shipment"))
  let mut count = 0
  let mut last = 1
  let mut difference = 0
  for total in arr(get(r, "totals")) {
    let key = txt(get(total, "key"))
    let outcome = txt(get(total, "outcome"))
    if !key_matches(key, ship) {
      return false
    }
    if integer(get(total, "csv_row")) is Some(n) {
      if !positive_quantity(key, txt(get(total, "expected"))) {
        return false
      }
      count += 1
      if last < n {
        last = n
      }
    }
    let refs = arr(get(total, "rows"))
    let mut prev = 0
    for pointer in refs {
      guard integer(get(pointer, "segment")) is Some(pos) && pos > prev else {
        return false
      }
      prev = pos
    }
    if outcome != "MATCH" && outcome != "OBSERVED" {
      if difference >= issues.length() {
        return false
      }
      let issue = issues[difference]
      if txt(get(issue, "layer")) != "manifest" ||
        txt(get(issue, "kind")) != "failed" ||
        txt(get(issue, "code")) != outcome ||
        get(issue, "row") != get(total, "csv_row") ||
        get(issue, "source") != refs.get(0).unwrap_or(@json.null) {
        return false
      }
      difference += 1
    }
  }
  let status = txt(get(r, "status"))
  if difference != issues.length() || last != count + 1 {
    return false
  }
  match mode {
    "passed" => count > 0 && difference == 0 && status == "passed"
    "failed" => count > 0 && difference > 0 && status == "failed"
    "not_requested" => count == 0 && difference == 0 && status == "passed"
    _ => false
  }
}

///|
fn consistent_evidence(r : Json) -> Bool {
  let ss = arr(get(r, "segments"))
  let issues = arr(get(r, "issues"))
  let business = txt(get(r, "business"))
  let mode = txt(get(r, "reconciliation"))
  let status = txt(get(r, "status"))
  if txt(get(r, "upstream_rules")) != "not_checked" ||
    ss.length() > 20000 ||
    issues.length() > 40 {
    return false
  }
  let mut previous = 0
  for i, s in ss {
    guard index_value(get(s, "start")) is Some(start) &&
      index_value(get(s, "end")) is Some(end) else {
      return false
    }
    if integer(get(s, "segment")) != Some(i + 1) ||
      start < previous ||
      end - start < 4 ||
      end - start > 4096 {
      return false
    }
    previous = end
  }
  if business == "not_checked" {
    // Parse failures can point to EOF or a field, without a document.
    // No worksheet may obtain a positive verdict from such a report.
    return !issues.is_empty() &&
      (status == "failed" || status == "unsupported") &&
      (mode == "not_checked" || mode == "not_requested")
  }
  if txt(get(r, "syntax")) != "passed" || txt(get(r, "envelope")) != "passed" {
    return false
  }
  if business == "passed" {
    if integer(get(r, "messages")) != Some(1) || !consistent_tree(r, ss) {
      return false
    }
    if mode == "unknown" ||
      mode == "unsupported" ||
      get(r, "truncated") == Json::boolean(true) {
      return true
    }
    return consistent_totals(r, mode, issues)
  }
  if !["failed", "unsupported", "unknown"].contains(business) ||
    status != business ||
    (mode != "not_checked" && mode != "not_requested") ||
    issues.length() != 1 {
    return false
  }
  let issue = issues[0]
  let src = get(issue, "source")
  let code = txt(get(issue, "code"))
  guard integer(get(src, "segment")) is Some(n) else { return false }
  if !blocker_shape(code, business, n, index_value(get(r, "messages"))) {
    return false
  }
  if code != "MESSAGE_SCOPE" && integer(get(r, "messages")) != Some(1) {
    return false
  }
  txt(get(issue, "layer")) == "business" &&
  txt(get(issue, "kind")) == business &&
  code != "" &&
  ss.get(n - 1) == Some(src) &&
  get(issue, "row") == @json.null &&
  get(r, "entities") == Json::object({})
}

///|
fn span_width(s : Json) -> Int32 {
  index_value(get(s, "end")).unwrap_or(0) -
  index_value(get(s, "start")).unwrap_or(0)
}

///|
// Recognize only the frozen validator's business-layer diagnostics. The report
// has no raw segment text, so a shape check cannot establish provenance.
fn blocker_shape(
  code : String,
  kind : String,
  n : Int32,
  messages : Int32?,
) -> Bool {
  let expected = match code {
    "DTM_MISSING"
    | "DTM_DATE"
    | "CPS_DUPLICATE"
    | "CPS_CONFLICT"
    | "CPS_CYCLE"
    | "CPS_ORPHAN"
    | "PAC_COUNT"
    | "ROOT_COUNT"
    | "ROOT_TYPE" => "failed"
    "LEAF_EMPTY" | "QTY_REPEAT" | "LIN_REPEAT" | "QTY_MISSING" => "unknown"
    "MESSAGE_SCOPE"
    | "UNB_SCOPE"
    | "MESSAGE_TYPE"
    | "BGM_SCOPE"
    | "DTM_SCOPE"
    | "CPS_FIELDS"
    | "SEGMENT_SCOPE"
    | "NO_CPS"
    | "ROOT_SCOPE"
    | "CPS_FORWARD"
    | "PAC_REPEAT"
    | "PAC_MISSING"
    | "PAC_TYPE"
    | "ROOT_ONLY"
    | "ENTITY_COUNT"
    | "PAC_QTY"
    | "QTY_QUALIFIER"
    | "NONLEAF_LIN"
    | "LIN_FIELDS"
    | "QTY_UNIT"
    | "QTY_NUMBER"
    | "QTY_PIECES"
    | "SUM_OVERFLOW" => "unsupported"
    _ => return false
  }
  if kind != expected {
    return false
  }
  match code {
    "MESSAGE_SCOPE" => n == 1 && messages != None && messages != Some(1)
    "UNB_SCOPE" => n == 1
    "MESSAGE_TYPE" => n == 2
    "BGM_SCOPE" => n == 3
    "NO_CPS" => n == 3 || n == 5
    "DTM_MISSING" | "DTM_DATE" | "DTM_SCOPE" => n == 4
    "ROOT_ONLY" => n == 5
    "ROOT_COUNT" => n == 6
    _ => n >= 5
  }
}
