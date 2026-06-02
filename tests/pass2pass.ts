import assert from 'node:assert/strict';
import { readSubtasksFromFiles } from '../states/before.ts';

function test_plain_numbered_input_output_pairs_still_parse() {
    const result = readSubtasksFromFiles([
        'aplusb1.in',
        'aplusb1.out',
        'aplusb2.in',
        'aplusb2.ans',
    ]);

    assert.equal(result.length, 1);
    assert.deepEqual(
        result[0].cases.map((c) => ({ id: c.id, input: c.input, output: c.output })),
        [
            { id: 1, input: 'aplusb1.in', output: 'aplusb1.out' },
            { id: 2, input: 'aplusb2.in', output: 'aplusb2.ans' },
        ],
    );
}

function test_subtask_prefixed_pairs_still_parse() {
    const result = readSubtasksFromFiles([
        '2-1.in',
        '2-1.out',
        '2-2.in',
        '2-2.out',
    ]);

    assert.equal(result.length, 1);
    assert.equal(result[0].id, 2);
    assert.equal(result[0].type, 'min');
    assert.deepEqual(result[0].cases.map((c) => c.id), [1, 2]);
}

test_plain_numbered_input_output_pairs_still_parse();
test_subtask_prefixed_pairs_still_parse();
