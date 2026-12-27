///|
test "exact thousandths round-trip, including the decimal mark" {
  for i = 1; i <= 5000; i = i + 1 {
    let n = i.to_int64()
    assert_true(milli(decimal(n), '.') == Some(n))
    assert_true(milli(decimal(n).replace(old=".", new=","), ',') == Some(n))
  }
}

///|
test "no rounding or implicit separators" {
  for
    s in [
      "", "0", "-1", "1e3", ".3", "1.", "+2", "2.0001", "9999999999999999", "2,5",
      "2..3", " 4",
    ] {
    assert_true(milli(s, '.') == None)
  }
  assert_true(milli("00001.001", '.') == Some(1001L))
}

///|
test "compound key boundaries cannot be injected" {
  assert_false(token("X/Y", 35))
  assert_false(token("X:Y", 35))
  assert_true(token("00041", 35))
}

///|
test "no business pass on a parse failure" {
  let r = evaluate(b"broken", "", false)
  assert_true(r.business == "not_checked" && r.status != "passed")
}
