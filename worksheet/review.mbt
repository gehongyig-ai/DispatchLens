// Experimental assessment module. Original validator and reports remain untouched.

///|
#derive(ToJson)
priv struct Grade {
  target : String
  grade : String
  claimed : Json
  expected : Json
  misconception : String?
  expected_segments : Array[Int32]
  expected_csv_row : Int32?
  zh : String
  en : String
}

///|
#derive(ToJson)
priv struct Review {
  schema : String
  scope : String
  profile : String
  shipment : String
  report_status : String
  verdict : String
  checks : Array[Grade]
}

///|
fn get(j : Json, k : String) -> Json {
  match j {
    Object(m) => m.get(k).unwrap_or(@json.null)
    _ => @json.null
  }
}

///|
fn txt(j : Json) -> String {
  match j {
    String(s) => s
    _ => ""
  }
}

///|
fn arr(j : Json) -> Array[Json] {
  match j {
    Array(a) => a
    _ => []
  }
}

///|
fn integer(j : Json) -> Int32? {
  match j {
    Number(n, ..) =>
      if n >= 1.0 && n <= 20001.0 && n == n.to_int().to_double() {
        Some(n.to_int())
      } else {
        None
      }
    _ => None
  }
}

///|
fn contains(a : Array[Int32], n : Int32) -> Bool {
  for x in a {
    if x == n {
      return true
    }
  }
  false
}

///|
fn unique_ids(j : Json) -> Array[Int32]? {
  guard j is Array(js) else { return None }
  if js.length() > 200 {
    return None
  }
  let out : Array[Int32] = []
  for x in js {
    guard integer(x) is Some(n) else { return None }
    if !contains(out, n) {
      out.push(n)
    }
  }
  out.sort()
  Some(out)
}

///|
fn evidence(rows : Array[Json]) -> Array[Int32] {
  let out : Array[Int32] = []
  for r in rows {
    if integer(get(r, "segment")) is Some(n) {
      if !contains(out, n) {
        out.push(n)
      }
    }
  }
  out.sort()
  out
}

///|
fn subset(a : Array[Int32], b : Array[Int32]) -> Bool {
  for x in a {
    if !contains(b, x) {
      return false
    }
  }
  true
}

///|
fn decimal(s : String) -> Int64? {
  let mut n = 0L
  let mut frac = 0
  let mut dot = false
  let mut digits = 0
  let mut negative = false
  let mut first = true
  for c in s {
    if first && (c == '-' || c == '+') {
      negative = c == '-'
      first = false
      continue
    }
    first = false
    if c == '.' && !dot && digits > 0 {
      dot = true
      continue
    }
    if c < '0' || c > '9' || (dot && frac == 3) || digits >= 19 {
      return None
    }
    let d = (c.to_int() - 48).to_int64()
    if n > (9223372036854775807L - d) / 10L {
      return None
    }
    n = n * 10L + d
    digits += 1
    if dot {
      frac += 1
    }
  }
  if digits == 0 || (dot && frac == 0) {
    return None
  }
  for _ in frac..<3 {
    if n > 922337203685477580L {
      return None
    }
    n *= 10L
  }
  Some(if negative { -n } else { n })
}

///|
fn numequal(a : Json, b : Json) -> Bool {
  match (decimal(txt(a)), decimal(txt(b))) {
    (Some(x), Some(y)) => x == y
    _ => false
  }
}

///|
fn claim_ids(j : Json) -> Bool {
  unique_ids(j) is Some(_)
}

///|
fn valid_claim(j : Json) -> Bool {
  guard j is Object(m) else { return false }
  if txt(get(j, "schema")) != "dispatchlens-claims/1" {
    return false
  }
  let scope = txt(get(j, "scope"))
  if scope != "practice" && scope != "reconciliation" {
    return false
  }
  for k in m.keys() {
    if k != "schema" &&
      k != "scope" &&
      k != "overall" &&
      k != "entities" &&
      k != "items" &&
      k != "blocker" {
      return false
    }
  }
  let state = txt(get(j, "overall"))
  if !["passed", "failed", "unknown", "unsupported", "not_checked"].contains(
      state,
    ) {
    return false
  }
  guard get(j, "entities") is Array(es) else { return false }
  guard get(j, "items") is Array(its) else { return false }
  if es.length() + its.length() > 200 ||
    (es.is_empty() && its.is_empty() && get(j, "blocker") == @json.null) {
    return false
  }
  let seen : Map[String, Bool] = Map([])
  for ent in es {
    guard ent is Object(em) else { return false }
    if em.length() != 3 ||
      !em.contains("type") ||
      !em.contains("count") ||
      !em.contains("segments") {
      return false
    }
    let kind = txt(get(ent, "type"))
    let key = "entities:" + kind
    if !["CT", "PX"].contains(kind) ||
      seen.contains(key) ||
      !claim_ids(get(ent, "segments")) {
      return false
    }
    guard decimal(txt(get(ent, "count"))) is Some(n) else { return false }
    if n < 0L || n % 1000L != 0L {
      return false
    }
    seen[key] = true
  }
  for it in its {
    guard it is Object(im) else { return false }
    if im.length() != 6 ||
      !im.contains("key") ||
      !im.contains("advised") ||
      !im.contains("outcome") ||
      !im.contains("delta") ||
      !im.contains("segments") ||
      !im.contains("csv_row") {
      return false
    }
    let key = txt(get(it, "key"))
    if key.length() == 0 ||
      key.length() > 120 ||
      seen.contains(key) ||
      !claim_ids(get(it, "segments")) {
      return false
    }
    guard decimal(txt(get(it, "advised"))) is Some(n) else { return false }
    if n < 0L {
      return false
    }
    let outcome = txt(get(it, "outcome"))
    if !["MATCH", "SHORT", "OVER", "MISSING", "UNLISTED", "OBSERVED"].contains(
        outcome,
      ) {
      return false
    }
    let delta = get(it, "delta")
    if delta != @json.null && decimal(txt(delta)) is None {
      return false
    }
    let row = get(it, "csv_row")
    if row != @json.null && integer(row) is None {
      return false
    }
    seen[key] = true
  }
  let block = get(j, "blocker")
  if block != @json.null {
    guard block is Object(bm) else { return false }
    if bm.length() != 2 ||
      txt(get(block, "code")).length() == 0 ||
      integer(get(block, "segment")) is None {
      return false
    }
  }
  true
}

///|
fn message(code : String?) -> (String, String) {
  match code {
    Some("ROOT_PAC_DOUBLE_COUNT") =>
      (
        "数值与根PAC重复计入的模式吻合；请重新区分逻辑根和实体包装。",
        "Value matches double-counting the root declaration; distinguish root and physical packages.",
      )
    Some("CROSS_UNIT_ADDITION") =>
      (
        "数值与混合单位相加的模式吻合；件与千克必须分开核对。",
        "Value matches adding distinct units; pieces and kilograms must remain separate.",
      )
    Some("PARTIAL_CARTON_OMISSION") =>
      (
        "所选数量段只覆盖部分分箱，与漏计特征吻合。", "Selected quantity segments cover only part of the contributing cartons.",
      )
    Some("DELTA_SIGN_REVERSED") =>
      (
        "数量正确，但差额方向相反；报文量减清册量。", "Quantity is correct, but delta sign is reversed; advised minus expected.",
      )
    Some("MANIFEST_ONLY_MISSED") =>
      (
        "漏报仅在清册存在的商品；从清册反查报文。", "A manifest-only item was omitted; reconcile from the manifest back to the message.",
      )
    Some("EVIDENCE_MISMATCH") =>
      (
        "结论正确但证据不完整或不匹配。", "Value is correct but evidence is missing or mismatched.",
      )
    _ =>
      (
        "请根据原文证据重新核对。", "Review again against the source evidence.",
      )
  }
}

///|
fn grade(
  target : String,
  kind : String,
  claimed : Json,
  expected : Json,
  code : String?,
  segs : Array[Int32],
  row : Int32?,
) -> Grade {
  let (zh, en) = if kind == "exact" {
    ("结论和要求的证据一致。", "Claim and required evidence agree.")
  } else {
    message(code)
  }
  {
    target,
    grade: kind,
    claimed,
    expected,
    misconception: code,
    expected_segments: segs,
    expected_csv_row: row,
    zh,
    en,
  }
}

///|
fn evidence_grade(
  got : Array[Int32],
  want : Array[Int32],
  actual_row : Json,
  required_row : Json,
) -> String {
  if got == want && actual_row == required_row {
    "exact"
  } else if subset(got, want) &&
    (actual_row == @json.null || actual_row == required_row) {
    "partial_evidence"
  } else {
    "wrong_evidence"
  }
}

///|
fn find_key(rows : Array[Json], key : String) -> Json? {
  for r in rows {
    if txt(get(r, "key")) == key {
      return Some(r)
    }
  }
  None
}

///|
fn amount_of_rows(
  lines : Array[Json],
  segs : Array[Int32],
  key : String,
) -> Int64? {
  let mut sum = 0L
  for n in segs {
    let mut matched = false
    for line in lines {
      if integer(get(get(line, "qty"), "segment")) == Some(n) &&
        txt(get(line, "key")) == key {
        // raw values may use the EDIFACT decimal comma; use decimal string exactly.
        let raw = txt(get(line, "raw_quantity")).replace(old=",", new=".")
        guard decimal(raw) is Some(v) else { return None }
        if v < 0L || sum > 9223372036854775807L - v {
          return None
        }
        sum += v
        matched = true
        break
      }
    }
    if !matched {
      return None
    }
  }
  Some(sum)
}

///|
fn error_json(code : String) -> String {
  Json::object({
    "schema": Json::string("dispatchlens-review/1"),
    "error": Json::string(code),
  }).stringify()
}

///|
// A review accepts a report from the original validator, not arbitrary claims about it.
// Reject incoherent/duplicate references before issuing any affirmative verdict.
// Shape checks do not authenticate a saved report; the UI/CLI still re-run check().
fn coherent_report(r : Json) -> Bool {
  if txt(get(r, "profile")) != "DL-D96A/1" {
    return false
  }
  for k in ["status", "syntax", "envelope", "business", "reconciliation"] {
    if ![
        "passed", "failed", "unknown", "unsupported", "not_checked", "not_requested",
      ].contains(txt(get(r, k))) {
      return false
    }
  }
  if get(r, "truncated") != Json::boolean(false) &&
    get(r, "truncated") != Json::boolean(true) {
    return false
  }
  guard get(r, "segments") is Array(ss) else { return false }
  guard get(r, "lines") is Array(ls) else { return false }
  guard get(r, "totals") is Array(ts) else { return false }
  guard get(r, "packages") is Array(ps) else { return false }
  guard get(r, "issues") is Array(_) else { return false }
  guard get(r, "entities") is Object(ents) else { return false }
  let refs : Map[Int32, Json] = Map([])
  for s in ss {
    guard integer(get(s, "segment")) is Some(n) else { return false }
    if refs.contains(n) {
      return false
    }
    refs[n] = s
  }
  if txt(get(r, "business")) != "passed" {
    return ts.is_empty() && ls.is_empty() && ps.is_empty()
  }
  let known_qty : Map[Int32, String] = Map([])
  let amounts : Map[String, Int64] = Map([])
  for l in ls {
    let q = get(l, "qty")
    guard integer(get(q, "segment")) is Some(n) else { return false }
    let key = txt(get(l, "key"))
    if key == "" || known_qty.contains(n) || refs.get(n) != Some(q) {
      return false
    }
    known_qty[n] = key
    let raw = txt(get(l, "raw_quantity")).replace(old=",", new=".")
    guard decimal(raw) is Some(qty) else { return false }
    let prior = amounts.get_or_default(key, 0L)
    if qty < 0L || prior > 9223372036854775807L - qty {
      return false
    }
    amounts[key] = prior + qty
  }
  let seen_keys : Map[String, Bool] = Map([])
  let seen_qty : Map[Int32, Bool] = Map([])
  let seen_rows : Map[Int32, Bool] = Map([])
  let mode = txt(get(r, "reconciliation"))
  if (mode == "unknown" || mode == "unsupported") && !ts.is_empty() {
    return false
  }
  for t in ts {
    let key = txt(get(t, "key"))
    if key == "" || seen_keys.contains(key) {
      return false
    }
    seen_keys[key] = true
    guard decimal(txt(get(t, "actual"))) is Some(a) else { return false }
    if a < 0L {
      return false
    }
    guard get(t, "rows") is Array(rows) else { return false }
    let o = txt(get(t, "outcome"))
    let cr = get(t, "csv_row")
    let want = get(t, "expected")
    let delta = get(t, "delta")
    if o == "OBSERVED" || o == "UNLISTED" {
      if cr != @json.null || want != @json.null || delta != @json.null {
        return false
      }
      if (o == "OBSERVED") != (mode == "not_requested") {
        return false
      }
    } else {
      guard integer(cr) is Some(row) else { return false }
      if row < 2 || seen_rows.contains(row) {
        return false
      }
      seen_rows[row] = true
      guard decimal(txt(want)) is Some(e) else { return false }
      if e < 0L || decimal(txt(delta)) != Some(a - e) {
        return false
      }
      if (o == "MATCH" && a != e) ||
        (o == "SHORT" && a >= e) ||
        (o == "OVER" && a <= e) ||
        (o == "MISSING" && (a != 0L || !rows.is_empty())) ||
        !["MATCH", "SHORT", "OVER", "MISSING"].contains(o) {
        return false
      }
      if mode != "passed" && mode != "failed" {
        return false
      }
      if mode == "passed" && o != "MATCH" {
        return false
      }
    }
    if o != "MISSING" && (rows.is_empty() || amounts.get(key) != Some(a)) {
      return false
    }
    if o == "MISSING" && amounts.contains(key) {
      return false
    }
    for q in rows {
      guard integer(get(q, "segment")) is Some(n) else { return false }
      if refs.get(n) != Some(q) ||
        known_qty.get(n) != Some(key) ||
        seen_qty.contains(n) {
        return false
      }
      seen_qty[n] = true
    }
  }
  if mode != "unknown" &&
    mode != "unsupported" &&
    seen_qty.length() != known_qty.length() {
    return false
  }
  let seen_pkg : Map[Int32, Bool] = Map([])
  let count : Map[String, Int32] = Map([])
  for p in ps {
    let pac = get(p, "pac")
    guard integer(get(pac, "segment")) is Some(n) else { return false }
    if seen_pkg.contains(n) || refs.get(n) != Some(pac) {
      return false
    }
    seen_pkg[n] = true
    let kind = txt(get(p, "package_type"))
    if !["CT", "PX"].contains(kind) {
      return false
    }
    if txt(get(p, "parent")) != "" {
      count[kind] = count.get_or_default(kind, 0) + 1
    }
  }
  for k in ["CT", "PX"] {
    match ents.get(k) {
      Some(Number(n, ..)) =>
        if n != count.get_or_default(k, 0).to_double() {
          return false
        }
      None => if count.get_or_default(k, 0) != 0 { return false }
      _ => return false
    }
  }
  true
}

///|
fn evaluate(report : Json, claims : Json) -> String {
  if txt(get(report, "schema")) != "dispatchlens/1" || !valid_claim(claims) {
    return error_json("CLAIMS_OR_REPORT_SCHEMA")
  }
  if !coherent_report(report) || !consistent_evidence(report) {
    return error_json("REPORT_INTEGRITY")
  }
  let status = txt(get(report, "status"))
  let scope = txt(get(claims, "scope"))
  let ship = txt(get(report, "shipment"))
  let profile = txt(get(report, "profile"))
  let checks : Array[Grade] = []
  let overall = get(claims, "overall")
  let truth = get(report, "status")
  checks.push(
    grade(
      "overall",
      if overall == truth {
        "exact"
      } else {
        "wrong_value"
      },
      overall,
      truth,
      None,
      [],
      None,
    ),
  )
  let business = txt(get(report, "business"))
  let reconciliation = txt(get(report, "reconciliation"))
  let totals = arr(get(report, "totals"))
  let lines = arr(get(report, "lines"))
  let pkgs = arr(get(report, "packages"))
  let issues = arr(get(report, "issues"))
  let complete = business == "passed" &&
    get(report, "truncated") == Json::boolean(false)
  let entities = arr(get(claims, "entities"))
  let items = arr(get(claims, "items"))
  let block = get(claims, "blocker")
  let missing_type = entities
    .iter()
    .any(fn(c) {
      get(get(report, "entities"), txt(get(c, "type"))) == @json.null
    })
  if get(report, "truncated") == Json::boolean(true) ||
    business == "not_checked" ||
    reconciliation == "unknown" ||
    reconciliation == "unsupported" ||
    missing_type ||
    (!complete && (!entities.is_empty() || !items.is_empty())) {
    let result : Review = {
      schema: "dispatchlens-review/1",
      scope,
      profile,
      shipment: ship,
      report_status: status,
      verdict: "not_assessable",
      checks,
    }
    return @json.to_json(result).stringify()
  }
  for c in entities {
    let kind = txt(get(c, "type"))
    let target = "entities:" + kind
    let given = get(c, "count")
    let got = unique_ids(get(c, "segments")).unwrap_or([])
    let expected_n = match get(get(report, "entities"), kind) {
      Number(n, ..) => n.to_int()
      _ => 0
    }
    let expected = Json::string(expected_n.to_string())
    let physical : Array[Json] = []
    let mut root : Json = @json.null
    for p in pkgs {
      if txt(get(p, "package_type")) == kind {
        if txt(get(p, "parent")) == "" {
          root = p
        } else {
          physical.push(get(p, "pac"))
        }
      }
    }
    let want = evidence(physical)
    let mut code : String? = None
    let g = if numequal(given, expected) {
      let k = evidence_grade(got, want, @json.null, @json.null)
      if k != "exact" {
        code = Some("EVIDENCE_MISMATCH")
      }
      k
    } else {
      if decimal(txt(get(root, "count"))) is Some(rn) &&
        decimal(txt(given)) is Some(gn) &&
        integer(get(get(root, "pac"), "segment")) is Some(rs) &&
        contains(got, rs) &&
        rn <= 9223372036854775807L - expected_n.to_int64() * 1000L &&
        gn == rn + expected_n.to_int64() * 1000L {
        code = Some("ROOT_PAC_DOUBLE_COUNT")
      }
      "wrong_value"
    }
    checks.push(grade(target, g, c, expected, code, want, None))
  }
  let assessed : Map[String, Bool] = Map([])
  for c in items {
    let key = txt(get(c, "key"))
    assessed[key] = true
    let got = unique_ids(get(c, "segments")).unwrap_or([])
    let target = "item:" + key
    guard find_key(totals, key) is Some(t) else {
      checks.push(grade(target, "wrong_value", c, @json.null, None, [], None))
      continue
    }
    let want = evidence(arr(get(t, "rows")))
    let row = get(t, "csv_row")
    let row_num = integer(row)
    let actual = get(t, "actual")
    let delta = get(t, "delta")
    let outcome = get(t, "outcome")
    let given = get(c, "advised")
    let cd = get(c, "delta")
    let actual_ok = numequal(actual, given)
    let delta_ok = (delta == @json.null && cd == @json.null) ||
      numequal(delta, cd)
    let ok = actual_ok && delta_ok && outcome == get(c, "outcome")
    let mut code : String? = None
    let g = if ok {
      let k = evidence_grade(got, want, get(c, "csv_row"), row)
      if k != "exact" {
        code = Some("EVIDENCE_MISMATCH")
      }
      k
    } else {
      if actual_ok &&
        decimal(txt(delta)) is Some(d) &&
        d != 0L &&
        decimal(txt(cd)) is Some(gd) &&
        gd == -d {
        code = Some("DELTA_SIGN_REVERSED")
      } else if !actual_ok &&
        !got.is_empty() &&
        got.length() < want.length() &&
        subset(got, want) &&
        amount_of_rows(lines, got, key) == decimal(txt(given)) {
        code = Some("PARTIAL_CARTON_OMISSION")
      } else if !actual_ok &&
        decimal(txt(actual)) is Some(a) &&
        decimal(txt(given)) is Some(v) {
        let parts = key.split("/").collect()
        if parts.length() == 3 {
          let other = parts[0].to_owned() +
            "/" +
            parts[1].to_owned() +
            "/" +
            (if parts[2] == "PCE" { "KGM" } else { "PCE" })
          if find_key(totals, other) is Some(ot) &&
            decimal(txt(get(ot, "actual"))) is Some(o) &&
            o >= 0L &&
            a >= 0L &&
            a <= 9223372036854775807L - o &&
            a + o == v {
            let oe = evidence(arr(get(ot, "rows")))
            if got.iter().any(fn(n) { contains(oe, n) }) &&
              got.iter().any(fn(n) { contains(want, n) }) {
              code = Some("CROSS_UNIT_ADDITION")
            }
          }
        }
      }
      "wrong_value"
    }
    checks.push(grade(target, g, c, t, code, want, row_num))
  }
  if block != @json.null {
    // The answer key must come from a real business diagnostic. Never
    // substitute the learner's own pointer for the reference segment.
    let expected = if !complete { issues[0] } else { @json.null }
    let reference = integer(get(get(expected, "source"), "segment"))
    let correct_code = expected != @json.null &&
      get(block, "code") == get(expected, "code")
    let g = if !correct_code {
      "wrong_value"
    } else if reference != integer(get(block, "segment")) {
      "wrong_evidence"
    } else {
      "exact"
    }
    checks.push(
      grade(
        "blocker",
        g,
        block,
        expected,
        if g == "wrong_evidence" {
          Some("EVIDENCE_MISMATCH")
        } else {
          None
        },
        if reference is Some(n) {
          [n]
        } else {
          []
        },
        None,
      ),
    )
  }
  let mut assessable = true
  if scope == "reconciliation" {
    if !complete ||
      (reconciliation != "passed" && reconciliation != "failed") ||
      totals.is_empty() ||
      totals.length() > 200 {
      assessable = false
    }
    for t in totals {
      if arr(get(t, "rows")).length() > 200 {
        assessable = false
      }
      let key = txt(get(t, "key"))
      let o = txt(get(t, "outcome"))
      if !assessed.contains(key) {
        checks.push(
          grade(
            "item:" + key,
            if o == "MATCH" {
              "unassessed_item"
            } else {
              "missed_discrepancy"
            },
            @json.null,
            t,
            if o == "MISSING" {
              Some("MANIFEST_ONLY_MISSED")
            } else {
              None
            },
            evidence(arr(get(t, "rows"))),
            integer(get(t, "csv_row")),
          ),
        )
      }
    }
  }
  let all = checks.iter().all(fn(g) { g.grade == "exact" })
  let verdict = if !assessable {
    "not_assessable"
  } else if !all {
    "needs_correction"
  } else if scope == "practice" {
    "verified_subset"
  } else {
    "verified"
  }
  let result : Review = {
    schema: "dispatchlens-review/1",
    scope,
    profile,
    shipment: ship,
    report_status: status,
    verdict,
    checks,
  }
  @json.to_json(result).stringify()
}

///|
#export_name("review")
pub fn review(report : String, claims : String) -> String {
  if claims.length() > 65536 || report.length() > 16777216 {
    return error_json("SIZE_LIMIT")
  }
  try {
    let r = @json.parse(
      report,
      max_nesting_depth=24,
      reject_duplicate_keys=true,
    )
    let c = @json.parse(
      claims,
      max_nesting_depth=12,
      reject_duplicate_keys=true,
    )
    evaluate(r, c)
  } catch {
    _ => error_json("INVALID_JSON")
  }
}
