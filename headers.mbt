// Read a short decimal field only after its fixed width and digits are verified.

///|
fn integer_at(s : String, pos : Int32, width : Int32) -> Int32 {
  let mut n = 0
  for i = pos; i < pos + width; i = i + 1 {
    n = 10 * n + s[i].to_int() - 48
  }
  n
}

///|
fn calendar_day(s : String) -> Bool {
  if s.length() != 8 || !digits(s, 8) {
    return false
  }
  let y = integer_at(s, 0, 4)
  let m = integer_at(s, 4, 2)
  let d = integer_at(s, 6, 2)
  let leap = y % 400 == 0 || (y % 4 == 0 && y % 100 != 0)
  let max_day = match m {
    2 => if leap { 29 } else { 28 }
    4 | 6 | 9 | 11 => 30
    1 | 3 | 5 | 7 | 8 | 10 | 12 => 31
    _ => 0
  }
  y > 0 && d > 0 && d <= max_day
}

// Syntax 3, UNB S002/S003 sender/receiver and S004 preparation date/time.
// No century inference for the six-digit preparation date.

///|
fn unb_problem(
  r : Report,
  s : @edi.Segment,
  e : Int32,
  c : Int32,
  code : String,
  zh : String,
  en : String,
) -> Unit {
  let span = s.elements[e].components[c].span
  r.status = "failed"
  r.envelope = "failed"
  r.issues.push({
    layer: "envelope",
    kind: "failed",
    code,
    zh,
    en,
    row: None,
    source: Some({ segment: Some(s.index), start: span.start, end: span.end, }),
  })
}

///|
fn check_header(r : Report, s : @edi.Segment) -> Unit {
  for i in [1, 2] {
    if field(s, i).length() > 35 {
      return unb_problem(
        r, s, i, 0, "UNB_PARTY_LENGTH", "UNB 发件方及收件方标识最多 35 字符",
        "UNB sender and recipient identifiers are limited to 35 characters",
      )
    }
  }
  let date = field(s, 3)
  let time = field(s, 3, c=1)
  if date.length() != 6 || !digits(date, 6) {
    return unb_problem(
      r, s, 3, 0, "UNB_DATE", "UNB 日期要求 6 位数字 YYMMDD", "UNB date requires six digits YYMMDD",
    )
  }
  if time.length() != 4 ||
    !digits(time, 4) ||
    integer_at(time, 0, 2) > 23 ||
    integer_at(time, 2, 2) > 59 {
    return unb_problem(
      r, s, 3, 1, "UNB_TIME", "UNB 时间要求四位数字 HHMM，范围 0000 至 2359",
      "UNB time must be a four-digit HHMM value within 0000 to 2359",
    )
  }
}
