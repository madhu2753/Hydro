import assert from 'node:assert/strict';
import { readSubtasksFromFiles } from '../states/before.ts';

function test_legacy_in_suffix_cases_get_numeric_ids() {
    const result = readSubtasksFromFiles([
        'sample.in1',
        'sample.out1',
        'sample.in2',
        'sample.out2',
    ]);

    assert.equal(result.length, 1);
    assert.equal(result[0].type, 'sum');
    assert.deepEqual(
        result[0].cases.map((c) => ({ id: c.id, input: c.input, output: c.output })),
        [
            { id: 1, input: 'sample.in1', output: 'sample.out1' },
            { id: 2, input: 'sample.in2', output: 'sample.out2' },
        ],
    );
}

test_legacy_in_suffix_cases_get_numeric_ids();
