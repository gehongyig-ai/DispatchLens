// DL1 denotes the exact replay algorithm. Change it when changing the generated
// payload. No machine state, clock, network or student details enter an exercise.

///|
#derive(ToJson)
priv struct Exercise {
  schema : String
  id : String
  topic : String
  seed : String
  edi : String
  csv : String
}

///|
priv struct Sequence {
  mut value : Int32
}

// The intermediate fits Int32 even for the largest state. For instructional
// variation only. Call order is part of the DL1 replay contract.

///|
fn Sequence::pick(self : Sequence, limit : Int32) -> Int32 {
  self.value = (self.value * 1777 + 77771) % 1000003
  self.value % limit
}

///|
priv struct Shipment {
  lines : Array[String]
  mut number : Int32
}

///|
fn Shipment::add(
  self : Shipment,
  item : String,
  amount : String,
  unit : String,
) -> Unit {
  self.number += 1
  self.lines.push("LIN+\{self.number}++\{item}:SA'")
  self.lines.push("QTY+12:\{amount}:\{unit}'")
}

// Weight is constructed entirely in thousandths, never in floating point.

///|
fn weight(grams : Int32) -> String {
  let frac = (1000 + grams % 1000).to_string()[1:]
  "\{grams / 1000}.\{frac}"
}

// Every carton carries one share of the primary item. One carton also
// carries a second item (split) or a different unit of the same item (units).

///|
fn cartons(
  seq : Sequence,
  shipment : Shipment,
  batch : String,
  rows : Array[String],
  by_weight : Bool,
) -> Unit {
  let n = 2 + seq.pick(3)
  let mixed = seq.pick(n)
  let first = "0\{10000+seq.pick(30000)}"
  let second = if by_weight { first } else { "0\{50000+seq.pick(30000)}" }
  let pcs = 4 + seq.pick(20)
  let before = seq.pick(2) == 0
  shipment.lines.push("PAC+\{n}++CT'")
  let mut total = 0
  for i in 0..<n {
    shipment.lines.push("CPS+00\{i+2}+001'")
    shipment.lines.push("PAC+1++CT'")
    if mixed == i && before {
      shipment.add(second, pcs.to_string(), "PCE")
    }
    if by_weight {
      let proposed = 1001 + seq.pick(6998)
      let grams = if proposed % 1000 == 0 { proposed + 1 } else { proposed }
      total += grams
      shipment.add(first, weight(grams), "KGM")
    } else {
      let pieces = 3 + seq.pick(19)
      total += pieces
      shipment.add(first, pieces.to_string(), "PCE")
    }
    if mixed == i && !before {
      shipment.add(second, pcs.to_string(), "PCE")
    }
  }
  // The change affects just one manifest quantity. Include clean examples.
  let mode = seq.pick(3)
  let size = if by_weight { 1 + seq.pick(999) } else { 1 + seq.pick(3) }
  let expected = match mode {
    1 => total + size
    2 => total - size
    _ => total
  }
  let value = if by_weight {
    "KGM,\{weight(expected)}"
  } else {
    "PCE,\{expected}"
  }
  let row_a = "\{batch},SA,\{first},\{value}"
  let row_b = "\{batch},SA,\{second},PCE,\{pcs}"
  if seq.pick(2) == 0 {
    rows.push(row_a)
    rows.push(row_b)
  } else {
    rows.push(row_b)
    rows.push(row_a)
  }
}

// Root PALLET declaration vs direct children. Child cartons always have
// valid leaf lines and their quantities match the synthetic manifest.

///|
fn pallets(
  seq : Sequence,
  shipment : Shipment,
  batch : String,
  rows : Array[String],
) -> Unit {
  let n = 2 + seq.pick(2)
  let stated = match seq.pick(4) {
    0 => n - 1
    1 => n + 1
    _ => n
  }
  let item = "0\{10000+seq.pick(70000)}"
  shipment.lines.push("PAC+\{stated}++PX'")
  let mut total = 0
  for i in 0..<n {
    let parent = "00\{i+2}"
    shipment.lines.push("CPS+\{parent}+001'")
    shipment.lines.push("PAC+1++PX'")
    let count = if i == 0 { 2 } else { 1 + seq.pick(2) }
    for j in 0..<count {
      shipment.lines.push("CPS+\{parent}\{j+1}+\{parent}'")
      shipment.lines.push("PAC+1++CT'")
      let qty = 1 + seq.pick(23)
      total += qty
      shipment.add(item, qty.to_string(), "PCE")
    }
  }
  rows.push("\{batch},SA,\{item},PCE,\{total}")
}

///|
#export_name("exercise")
pub fn exercise(seed : String, topic : String) -> String {
  if seed.length() != 6 {
    return "{\"error\":\"INVALID_SEED\"}"
  }
  let mut index = 0
  for c in seed {
    if c < '0' || c > '9' {
      return "{\"error\":\"INVALID_SEED\"}"
    }
    index = index * 10 + (c.to_int() - 48)
  }
  let (code, offset) = match topic {
    "split" => ("S", 0)
    "units" => ("U", 17377)
    "packing" => ("P", 43981)
    _ => return "{\"error\":\"INVALID_TOPIC\"}"
  }
  let seq : Sequence = { value: (index + offset) % 1000003, }
  let batch = "SYN-\{code}-\{seed}"
  let rows = ["shipment,scheme,item,unit,quantity"]
  let lines = [
    "UNA:+.? '",
    "UNB+UNOA:3+DEMOSELLER+DEMOBUYER+261227:1100+\{batch}'",
    "UNH+\{code}\{seed}+DESADV:D:96A:UN'",
    "BGM+351+\{batch}+9'",
    "DTM+137:20261227:102'",
    "CPS+001'",
  ]
  let shipment : Shipment = { lines, number: 0, }
  if topic == "packing" {
    pallets(seq, shipment, batch, rows)
  } else {
    cartons(seq, shipment, batch, rows, topic == "units")
  }
  // UNH through UNT, excluding UNA and UNB.
  let segments = lines.length() - 1
  lines.push("UNT+\{segments}+\{code}\{seed}'")
  lines.push("UNZ+1+\{batch}'")
  let task : Exercise = {
    schema: "dispatchlens-exercise/1",
    id: "DL1-\{topic}-\{seed}",
    topic,
    seed,
    edi: lines.join("\n") + "\n",
    csv: rows.join("\n") + "\n",
  }
  @json.to_json(task).stringify()
}
