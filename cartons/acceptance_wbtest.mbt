///|
#derive(FromJson)
priv struct AcceptanceQtySpan {
  segment : Int32
  start : Int32
  end : Int32
}

///|
test "all 14-piece line partitions and both plan orders preserve signed carton deltas and source evidence" {
  let prefix = "UNA:+.? '\nUNB+UNOA:3+DEMOSELLER+DEMOBUYER+261227:1100+DL-A01'\nUNH+MSG-A+DESADV:D:96A:UN'\nBGM+351+SYN-A01+9'\nDTM+137:20261227:102'\nCPS+001'\nPAC+2++CT'\nCPS+002+001'\nPAC+1++CT'\n"
  let other = "CPS+003+001'\nPAC+1++CT'\nLIN+3++00041:SA'\nQTY+12:7:PCE'\n"
  let manifest = "shipment,scheme,item,unit,quantity\nSYN-A01,SA,00041,PCE,21\n"
  let header = "shipment,cps,scheme,item,unit,quantity\n"
  let p2 = "SYN-A01,002,SA,00041,PCE,10\n"
  let p3 = "SYN-A01,003,SA,00041,PCE,11\n"
  for first = 0; first < 14; first = first + 1 {
    let merged = first == 0
    let left = if merged { 14 } else { first }
    let qty_a = "QTY+12:" + left.to_string() + ":PCE'"
    let qty_b = "QTY+12:" + (14 - left).to_string() + ":PCE'"
    let tail = if merged { "UNT+14+MSG-A'\n" } else { "UNT+16+MSG-A'\n" }
    let extra = if merged { "" } else { "LIN+2++00041:SA'\n" + qty_b + "\n" }
    let edi = prefix + "LIN+1++00041:SA'\n" + qty_a + "\n" + extra + other + tail + "UNZ+1+DL-A01'\n"
    let raw = @utf8.encode(edi)
    let whole : Shipment = @json.from_json(@json.parse(@base.check(raw, manifest, true, "json")))
    assert_true(whole.status == "passed")
    let doc : Shipment = @json.from_json(@json.parse(@base.check(raw, "", false, "json")))
    for reversed in [false, true] {
      let plan = if reversed { header + p3 + p2 } else { header + p2 + p3 }
      let r : Comparison = {schema: "dispatchlens-cartons/1", profile: "DL-CT/1", shipment: doc.shipment, status: "not_checked", issue: None, rows: []}
      compare(r, doc, plan)
      assert_true(r.status == "failed" && r.rows.length() == 2)
      let a = r.rows[0]
      let b = r.rows[1]
      let row_a = if reversed { 3 } else { 2 }
      let row_b = if reversed { 2 } else { 3 }
      assert_true(a.cps == "002" && a.actual == "14" && a.expected == Some("10") && a.delta == Some("+4") && a.outcome == "OVER" && a.plan_row == Some(row_a))
      assert_true(b.cps == "003" && b.actual == "7" && b.expected == Some("11") && b.delta == Some("-4") && b.outcome == "SHORT" && b.plan_row == Some(row_b))
      assert_true(a.key == "SYN-A01/SA:00041/PCE" && b.key == a.key)
      let expected_lines = if merged { 1 } else { 2 }
      assert_true(a.lines.length() == expected_lines && b.lines.length() == 1)
      let refs : Array[(Json, Int32, String)] = [(a.lines[0].qty, 10, qty_a)]
      if !merged { refs.push((a.lines[1].qty, 12, qty_b)) }
      let last_segment = if merged { 14 } else { 16 }
      refs.push((b.lines[0].qty, last_segment, "QTY+12:7:PCE'"))
      let mut prev_end = 0
      for reference in refs {
        let (source, expected_segment, expected_text) = reference
        let pos : AcceptanceQtySpan = @json.from_json(source)
        assert_true(pos.segment == expected_segment)
        assert_true(pos.start >= prev_end && pos.end > pos.start && pos.end <= edi.length())
        // This deliberately ASCII-only fixture makes byte offsets equal to string offsets.
        assert_true(edi[pos.start:pos.end].to_owned() == expected_text)
        prev_end = pos.end
      }
    }
  }
}
