#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -eq 0 ]; then
    tests=("tests/fail2pass.ts" "tests/pass2pass.ts")
else
    IFS=',' read -r -a tests <<< "$1"
fi

for test_file in "${tests[@]}"; do
    node "$test_file"
done
