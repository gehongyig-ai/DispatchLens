#!/bin/sh
set -eu
cd "$(dirname "$0")"
moon build . --frozen --target js --release --warn-list -27
artifact="_build/js/release/build/dispatchlens/validator/validator.js"
# Never replace the frozen 0.2 validator with a changed build.
node --input-type=module - "$artifact" <<'NODE'
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
const h=createHash("sha256").update(readFileSync(process.argv[2])).digest("hex");
if(h!=="7158a9181533cfd745d42cf7d27f0120fce81e056d0e3d6a86263b136be97605")
  throw Error("Validator checksum mismatch: use the recorded MoonBit SDK");
NODE
mkdir -p dist
cp "$artifact" dist/validator.js.tmp
mv dist/validator.js.tmp dist/validator.js
(cd worksheet && moon build --frozen --target js --release)
cp worksheet/_build/js/release/build/worksheet.js dist/worksheet.js.tmp
mv dist/worksheet.js.tmp dist/worksheet.js
moon build ./preview --frozen --target js --release --warn-list -27
cp _build/js/release/build/dispatchlens/validator/preview/preview.js dist/preview.js
(cd generator && moon build --frozen --target js --release)
cp generator/_build/js/release/build/generator.js dist/generator.js
moon build ./cartons --frozen --target js --release --warn-list -27
cp _build/js/release/build/dispatchlens/validator/cartons/cartons.js dist/cartons.js
node web/bundle.mjs
