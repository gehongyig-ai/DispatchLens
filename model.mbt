///|
#derive(ToJson)
priv struct Source {
  segment : Int32?
  start : Int32
  end : Int32
}

///|
#derive(ToJson)
priv struct Issue {
  layer : String
  kind : String
  code : String
  zh : String
  en : String
  source : Source?
  row : Int32?
}

///|
#derive(ToJson)
priv struct Package {
  id : String
  parent : String
  depth : Int32
  count : String
  package_type : String
  cps : Source
  pac : Source
}

///|
#derive(ToJson)
priv struct Entry {
  cps : String
  line : String
  key : String
  raw_quantity : String
  lin : Source
  qty : Source
}

///|
#derive(ToJson)
priv struct Total {
  key : String
  actual : String
  expected : String?
  delta : String?
  csv_row : Int32?
  outcome : String
  rows : Array[Source]
}

///|
#derive(ToJson)
priv struct Report {
  schema : String
  profile : String
  mut status : String
  syntax : String
  mut envelope : String
  upstream_rules : String
  mut business : String
  mut reconciliation : String
  mut shipment : String
  mut messages : Int32?
  segments : Array[Source]
  packages : Array[Package]
  entities : Map[String, Int32]
  lines : Array[Entry]
  totals : Array[Total]
  issues : Array[Issue]
  mut truncated : Bool
}

///|
fn source(s : @edi.Segment) -> Source {
  { segment: Some(s.index), start: s.span.start, end: s.span.end, }
}

///|
fn Report::stop(
  self : Report,
  s : @edi.Segment,
  code : String,
  zh : String,
  en : String,
  kind~ : String = "unsupported",
) -> Unit {
  self.status = kind
  self.business = kind
  self.issues.push({
    layer: "business",
    kind,
    code,
    zh,
    en,
    source: Some(source(s)),
    row: None,
  })
}

///|
fn status_name(x : @edi.CheckStatus) -> String {
  match x {
    Passed => "passed"
    Failed => "failed"
    NotChecked => "not_checked"
  }
}

///|
fn field(s : @edi.Segment, e : Int32, c~ : Int32 = 0) -> String {
  if e >= s.elements.length() || c >= s.elements[e].components.length() {
    return ""
  }
  @utf8.decode_lossy(s.elements[e].components[c].value)
}

///|
fn shape(s : @edi.Segment, counts : Array[Int32]) -> Bool {
  if s.elements.length() != counts.length() {
    return false
  }
  for i, n in counts {
    if s.elements[i].components.length() != n {
      return false
    }
  }
  true
}

// Separators of the compound report key are outside the identifier alphabet.

///|
fn token(s : String, limit : Int32) -> Bool {
  if s.length() == 0 || s.length() > limit {
    return false
  }
  for c in s {
    if !((c >= '0' && c <= '9') ||
      (c >= 'A' && c <= 'Z') ||
      c == '-' ||
      c == '.') {
      return false
    }
  }
  true
}

///|
fn digits(s : String, limit : Int32) -> Bool {
  if s.length() == 0 || s.length() > limit {
    return false
  }
  for c in s {
    if c < '0' || c > '9' {
      return false
    }
  }
  true
}

///|
fn key_for(
  shipment : String,
  scheme : String,
  item : String,
  unit : String,
) -> String {
  "\{shipment}/\{scheme}:\{item}/\{unit}"
}

///|
fn scheme_ok(s : String) -> Bool {
  s == "SA" || s == "BP" || s == "EN"
}

///|
fn unit_ok(s : String) -> Bool {
  s == "PCE" || s == "KGM"
}

// <=15 digits, with at most 3 decimal places. The scaled value fits in Int64.

///|
fn milli(s : String, mark : Char) -> Int64? {
  let mut n = 0L
  let mut count = 0
  let mut places = -1
  for c in s {
    if c == mark && count > 0 && places < 0 {
      places = 0
    } else if c >= '0' && c <= '9' && count < 15 && places < 3 {
      n = n * 10L + (c.to_int() - 48).to_int64()
      count += 1
      if places >= 0 {
        places += 1
      }
    } else {
      return None
    }
  }
  if places == 0 || n == 0L {
    return None
  }
  Some(
    n *
    (match places {
      1 => 100L
      2 => 10L
      3 => 1L
      _ => 1000L
    }),
  )
}

///|
fn decimal(n : Int64) -> String {
  let whole = n / 1000L
  if n % 1000L == 0L {
    return whole.to_string()
  }
  let suffix = (1000L + n % 1000L).to_string()[1:].trim_end(chars="0")
  "\{whole}.\{suffix}"
}

///|
priv struct Sum {
  mut amount : Int64
  refs : Array[Source]
}
