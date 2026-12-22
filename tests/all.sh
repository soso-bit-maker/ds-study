#!/bin/sh
# 全部のテストを同時に動かす。使い方： sh tests/all.sh （playwright が必要。本物の教材は ../ds-study-data を使う）
cd "$(dirname "$0")" || exit 1
R=$(cd "${DS_REAL:-../../ds-study-data}" && pwd) || exit 1
T=$(mktemp -d); export DS_REAL="$R" DS_DATA="$T/data"
node ../tools/check.mjs "$R" || exit 1
node fixture.mjs "$DS_DATA" && node ../tools/check.mjs "$DS_DATA" >/dev/null && node ../tools/build-offline.mjs "$DS_DATA" >/dev/null || exit 1
node ../tools/build-offline.mjs "$R" "$T/real.html" >/dev/null || exit 1; export DS_REALHTML="$T/real.html"
for f in *.js; do [ "$f" = lib.js ] || { node "$f" > "$T/$f" 2>&1; echo $? > "$T/$f.rc"; } & done; wait
for f in "$T"/*.js; do echo "== $(basename "$f")：$(tail -1 "$f")"; grep -E "^(FAIL|CRASH)" "$f"; done
cat "$T"/*.rc | grep -qv '^0$' && exit 1; exit 0
