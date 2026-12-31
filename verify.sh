#!/bin/sh
set -eu
cd "$(dirname "$0")"
case "$#:${1-}" in
  0:)
    sh build.sh
    moon test . --frozen --target js --warn-list -27
    moon test ./cartons --frozen --target js --warn-list -27
    ;;
  1:--release-only)
    # Review the shipped assets; don't require MoonBit or rewrite them.
    ;;
  *)
    printf '%s\n' 'Usage: sh verify.sh [--release-only]' >&2
    exit 64
    ;;
esac
node web/bundle.mjs --check
node --test tests/*.test.mjs

# Keep the existing source-to-report compatibility mutation check in acceptance.
node tests/mutations.mjs
