#!/usr/bin/env bash
# Docs-only matcher (WP-012; QG-01, D-608; tested by T-218 in tests/ci/docs-only-matcher.test.ts).
# Reads `git diff --name-status` lines on stdin and prints `true` when every change is documentation only, else `false`.
# A `true` lets CI skip S2 ui, S3 sql, S4 build and S5 e2e; S0 static and S1 unit always run.
# Fail-safe: empty input, any status other than added or modified (deleted, renamed, copied, type change), 300 or more
# changed files, or a line it cannot read all print `false`, which means the full run.
# Changing this file needs its test updated in the same pull request (QG-01).
set -u

count=0
while IFS= read -r line || [ -n "$line" ]; do
  [ -z "$line" ] && continue
  count=$((count + 1))
  if [ "$count" -ge 300 ]; then
    echo false
    exit 0
  fi
  status=${line%%$'\t'*}
  path=${line#*$'\t'}
  if [ "$status" = "$line" ] || [ -z "$path" ]; then
    echo false
    exit 0
  fi
  case "$status" in
    A | M) ;;
    *)
      echo false
      exit 0
      ;;
  esac
  case "$path" in
    docs/research/dashboard/*.md) ;;
    docs/research/dashboard/*)
      # The plan dashboard is code under docs/ (docs/research/dashboard/README.md): built in S4.
      echo false
      exit 0
      ;;
    docs/* | goals/* | *.md) ;;
    *)
      echo false
      exit 0
      ;;
  esac
done

if [ "$count" -eq 0 ]; then
  echo false
else
  echo true
fi
