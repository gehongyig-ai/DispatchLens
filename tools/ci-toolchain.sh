#!/usr/bin/env bash
# GitHub-hosted ephemeral x86_64 runner only. No registry account or upload.
set -euo pipefail
: "${RUNNER_TEMP:?GitHub runner required}" "${GITHUB_PATH:?}" "${GITHUB_ENV:?}"
test "$(uname -s)-$(uname -m)" = Linux-x86_64
root=$(mktemp -d "$RUNNER_TEMP/dispatchlens-sdk.XXXXXXXX")
cd "$root"
v='1.0.0-rc3%2B59b6157b9'
curl --fail --location --retry 2 --proto '=https' -o sdk.tgz "https://cli.moonbitlang.com/binaries/$v/moonbit-linux-x86_64.tar.gz"
curl --fail --location --retry 2 --proto '=https' -o core.tgz "https://cli.moonbitlang.com/cores/core-$v.tar.gz"
printf '%s  %s\n' 578dae6dfa7abb5d2a3e7c5072457daeacfeb0ae025623a987a576d43cc10e74 sdk.tgz 29b5deb23d0deee17dfac59f71a68e74df41d5c6fc3a94a8029a50404c88c5e8 core.tgz | sha256sum --check --strict
export MOON_HOME="$root/sdk"
mkdir -p "$MOON_HOME/lib"
tar xzf sdk.tgz -C "$MOON_HOME"
tar xzf core.tgz -C "$MOON_HOME/lib"
chmod +x "$MOON_HOME"/bin/*
export PATH="$MOON_HOME/bin:$PATH"
moonc -v | grep -F '1.0.0-rc3+59b6157b9'
(cd "$MOON_HOME/lib/core" && moon bundle --all)
printf '%s\n' "$MOON_HOME/bin" >> "$GITHUB_PATH"
printf 'MOON_HOME=%s\n' "$MOON_HOME" >> "$GITHUB_ENV"
