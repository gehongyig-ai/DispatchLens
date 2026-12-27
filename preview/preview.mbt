// Preview deliberately has no access to the semantic validator or the manifest.
///|
#derive(ToJson)
priv struct SegmentRange {
  segment : Int
  start : Int
  end : Int
}

///|
#export_name("preview")
pub fn preview(raw : Bytes) -> String {
  let result = @edi.parse(raw, limits={
    max_input_bytes: 1048576,
    max_segments: 20000,
    max_segment_bytes: 4096,
    max_elements: 32,
    max_components: 16,
    max_diagnostics: 40,
  })
  guard result.document is Some(doc) else { return "[]" }
  let refs : Array[SegmentRange] = doc.segments.map(s => {
    segment: s.index, start: s.span.start, end: s.span.end,
  })
  @json.to_json(refs).stringify()
}
