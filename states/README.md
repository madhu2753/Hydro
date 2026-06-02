# State Files

Change site: `packages/common/subtask.ts`, inside the `SubtaskMatcher` rule that parses legacy `name.in1` / `name.out1` test data filenames for `readSubtasksFromFiles`.

Current behavior: the legacy matcher computes the case id from capture group 2, which is the literal input extension (`in` or `IN`). That produces `NaN` case ids for matched files such as `sample.in1`.

Target behavior: the matcher should compute the case id from capture group 3, the numeric suffix after the input extension, so `sample.in1` produces case id `1`.

Verification approach: `tests/fail2pass.ts` checks legacy `.inN` / `.outN` pairs get numeric ids and matching outputs. `tests/pass2pass.ts` checks the existing numbered filename styles continue to parse into the expected subtasks and case ids.
