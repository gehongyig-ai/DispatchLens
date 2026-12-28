#!/bin/sh
set -eu
cd "$(dirname "$0")"
sh build.sh
moon test . --frozen --target js --warn-list -27
node --test tests/cli.test.mjs

node --test tests/worksheet.test.mjs tests/integrity.test.mjs tests/boundaries.test.mjs tests/generator.test.mjs tests/exercise.test.mjs tests/cartons.test.mjs tests/cartons-extra.test.mjs tests/cartons-properties.test.mjs
