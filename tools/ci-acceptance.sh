#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
moon version --all
moonc -v | grep -F '1.0.0-rc3+59b6157b9'
for pkg in . ./preview ./cartons; do moon check "$pkg" --frozen --target js --warn-list -27; done
for mod in worksheet generator; do (cd "$mod" && moon check --frozen --target js); done
# Rebuild all five JS outputs, run native MoonBit source tests (JS backend), offline DOM/CLI tests and artifact check.
sh verify.sh
node bin/dispatchlens.mjs --zh examples/split.edi examples/split.csv
set +e
node bin/dispatchlens-cartons.mjs --zh examples/split.edi fixtures/split-cartons.csv
mismatch=$?
set -e
test "$mismatch" -eq 1
node bin/dispatchlens-cartons.mjs --json examples/split.edi fixtures/split-cartons-match.csv
# Same business code as the root checkout, packaged without nested workspace dependencies.
tmp=$(mktemp -d "${TMPDIR:-/tmp}/dispatchlens-pkg.XXXXXXXX")
trap 'rm -rf -- "$tmp"' EXIT
python3 tools/prepare-registry.py dispatchlens "$tmp/core"
(cd "$tmp/core" && moon check --frozen --target js && moon build --frozen --target js --release && moon test --frozen --target js && moon run ./example --frozen --target js && moon package --frozen)
python3 tools/test-packed-consumer.py "$tmp/core/_build/publish/dispatchlens-dispatchlens-0.6.3.zip"
