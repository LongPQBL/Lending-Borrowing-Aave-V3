#!/bin/sh
set -eu
root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
repo="$root/protocol"
revision=8305565ae342f1773c42cd2e4593f175fe5968a0
if [ ! -d "$repo/.git" ] && [ ! -f "$repo/.git" ]; then
  git clone https://github.com/aave-dao/aave-v3-origin.git "$repo"
  git -C "$repo" checkout --detach "$revision"
  git -C "$repo" submodule update --init --recursive
fi
actual=$(git -C "$repo" rev-parse HEAD)
if [ "$actual" != "$revision" ]; then printf 'Protocol checkout is at %s, expected %s\n' "$actual" "$revision" >&2; exit 1; fi
for file in DemoAssets.sol DeployDemo.s.sol; do
  if [ -e "$repo/scripts/$file" ] && ! cmp -s "$root/contracts/$file" "$repo/scripts/$file"; then printf 'Refusing to overwrite %s\n' "$repo/scripts/$file" >&2; exit 1; fi
  cp "$root/contracts/$file" "$repo/scripts/$file"
done
if [ -e "$repo/tests/DemoAssets.t.sol" ] && ! cmp -s "$root/contracts/test/DemoAssets.t.sol" "$repo/tests/DemoAssets.t.sol"; then printf 'Refusing to overwrite test file\n' >&2; exit 1; fi
cp "$root/contracts/test/DemoAssets.t.sol" "$repo/tests/DemoAssets.t.sol"
printf 'Protocol checkout ready at %s\n' "$repo"
