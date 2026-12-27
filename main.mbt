///|
fn evaluate(raw : Bytes, manifest : String, supplied : Bool) -> Report {
  let p = @edi.parse(raw, limits={
    max_input_bytes: 1048576,
    max_segments: 20000,
    max_segment_bytes: 4096,
    max_elements: 32,
    max_components: 16,
    max_diagnostics: 40,
  })
  let r : Report = {
    schema: "dispatchlens/1",
    profile: "DL-D96A/1",
    status: "not_checked",
    syntax: status_name(p.syntax),
    envelope: status_name(p.envelope),
    upstream_rules: status_name(p.rules),
    business: "not_checked",
    reconciliation: if supplied {
      "not_checked"
    } else {
      "not_requested"
    },
    shipment: "",
    messages: None,
    segments: match p.document {
      Some(doc) => doc.segments.map(source)
      None => []
    },
    packages: [],
    entities: {},
    lines: [],
    totals: [],
    issues: [],
    truncated: false,
  }
  for d in p.diagnostics {
    if d.code == "R_DIAGNOSTICS" {
      r.truncated = true
    }
    let layer = match d.layer {
      Syntax => "syntax"
      Envelope => "envelope"
      Resource => "resource"
    }
    let kind = if d.code.contains("UNSUPPORTED") || layer == "resource" {
      "unsupported"
    } else {
      "failed"
    }
    if r.status != "failed" {
      r.status = kind
    }
    let zh = match d.code {
      "S_CHARSET_UNSUPPORTED" =>
        "仅支持 UNOA 或可打印 ASCII 范围的 UNOB"
      "E_MESSAGE_COUNT" => "UNT 所列段数与 UNH 至 UNT 实际段数不符"
      "E_INTERCHANGE_COUNT" => "UNZ 所列报文数与实际数不符"
      "E_MESSAGE_REFERENCE" => "UNH 和 UNT 的报文编号不一致"
      "E_INTERCHANGE_REFERENCE" => "UNB 和 UNZ 的交换编号不一致"
      _ =>
        match layer {
          "resource" => "超过解析资源上限"
          "syntax" =>
            "语法层无法解析，请检查服务字符、字符集和段终止符"
          _ =>
            "封套层未通过，请检查必填字段、顺序和控制编号"
        }
    }
    r.issues.push({
      layer,
      kind,
      code: d.code,
      en: d.message,
      zh,
      source: Some({
        segment: d.segment_index,
        start: d.span.start,
        end: d.span.end,
      }),
      row: None,
    })
  }
  guard p.syntax == Passed && p.envelope == Passed && p.diagnostics.is_empty() else {
    return r
  }
  guard p.document is Some(doc) else { return r }
  guard p.interchange is Some(exchange) else { return r }
  r.messages = Some(exchange.messages.length())
  if exchange.messages.length() != 1 {
    r.stop(
      doc.segments[0],
      "MESSAGE_SCOPE",
      "限定单个报文",
      "Exactly one message per interchange",
    )
    return r
  }
  check_header(r, doc.segments[0])
  if !r.issues.is_empty() {
    return r
  }
  analyze(doc, r, manifest, supplied)
  if r.business != "passed" {
    r.packages.clear()
    r.entities.clear()
    r.lines.clear()
  }
  r
}

///|
#export_name("check")
pub fn check(
  raw : Bytes,
  manifest : String,
  supplied : Bool,
  mode : String,
) -> String {
  let r = evaluate(raw, manifest, supplied)
  if mode == "json" {
    @json.to_json(r).stringify()
  } else {
    render(r, mode == "zh")
  }
}
