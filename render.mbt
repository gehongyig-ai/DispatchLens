///|
fn location(s : Source) -> String {
  let id = match s.segment {
    Some(i) => "#\{i} "
    None => ""
  }
  "\{id}[\{s.start},\{s.end})"
}

///|
fn render(r : Report, zh : Bool) -> String {
  let out = StringBuilder()
  let heading = if zh { "教学规则检查" } else { "Training profile" }
  out.write_string("DispatchLens · \{heading} · \{r.status}\n")
  if zh {
    out.write_string(
      "语法 \{r.syntax}  封套 \{r.envelope}  业务 \{r.business}  清册 \{r.reconciliation}\n",
    )
  } else {
    out.write_string(
      "Syntax \{r.syntax}  Envelope \{r.envelope}  Business \{r.business}  Manifest \{r.reconciliation}\n",
    )
  }
  if r.business == "passed" {
    let heading = if zh { "批次" } else { "Shipment" }
    out.write_string("\{heading} \{r.shipment}\n")
    for p in r.packages {
      let pad = "  ".repeat(p.depth.min(12))
      let link = if p.parent == "" {
        if zh {
          "汇总"
        } else {
          "summary"
        }
      } else {
        "← \{p.parent}"
      }
      out.write_string(
        "\{pad}CPS \{p.id} \{link}  \{p.count} × \{p.package_type}  \{location(p.pac)}\n",
      )
    }
    for e in r.lines {
      out.write_string(
        "CPS \{e.cps}  LIN \{e.line}  \{e.key}  \{e.raw_quantity}  \{location(e.qty)}\n",
      )
    }
    for t in r.totals {
      let expected = t.expected.unwrap_or("—")
      let delta = t.delta.unwrap_or("—")
      let label = if zh {
        "报文 / 清册 / 差额"
      } else {
        "advised / expected / delta"
      }
      out.write_string(
        "\{t.outcome}  \{t.key}  \{label}  \{t.actual} / \{expected} / \{delta}\n",
      )
    }
  }
  for d in r.issues {
    let loc = match d.source {
      Some(s) => location(s)
      None => ""
    }
    let row = match d.row {
      Some(i) => " CSV #\{i}"
      None => ""
    }
    let reason = if zh { d.zh } else { d.en }
    out.write_string("\{d.code} \{loc}\{row}  \{reason}\n")
  }
  if r.truncated {
    out.write_string(
      if zh {
        "诊断已截断\n"
      } else {
        "Diagnostics truncated\n"
      },
    )
  }
  out.to_string()
}
