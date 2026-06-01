function sortFiles(items) {
    return [...items].sort((a, b) => {
        const left = String(a.input || '');
        const right = String(b.input || '');
        return left.localeCompare(right, undefined, { numeric: true, sensitivity: 'base' });
    });
}

const SubtaskMatcher = [
    {
        regex: /^(([\w.-]*?)(?:(\d*)[-_])?(\d+))\.(in|IN|txt|TXT|in\.txt|IN\.TXT)$/,
        output: (a) => ['out', 'ans']
            .flatMap((i) => [i, i.toUpperCase(), `${i}.txt`, `${i.toUpperCase()}.TXT`])
            .flatMap((i) => [`${a[1]}.${i}`, `${a[1]}.${i}`.replace(/input/g, 'output').replace(/INPUT/g, 'OUTPUT')])
            .concat(a[1].includes('input') ? `${a[1]}.txt`.replace(/input/g, 'output') : null),
        id: (a) => +a[4],
        subtask: (a) => +(a[3] || 1),
        preferredScorerType: (a) => (a[3] ? 'min' : 'sum'),
    },
    {
        // Match legacy "name.in1" / "name.out1" test pairs.
        regex: /^(\D*)\.(in|IN)(\d+)$/,
        output: (a) => [
            `${a[1]}.${a[2] === 'in' ? 'ou' : 'OU'}${a[3]}`,
            `${a[1]}.${a[2] === 'in' ? 'out' : 'OUT'}${a[3]}`,
        ].flatMap((i) => [i, i.replace(/input/g, 'output').replace(/INPUT/g, 'OUTPUT')]),
        id: (a) => +a[2],
        subtask: () => 1,
        preferredScorerType: () => 'sum',
    },
    {
        regex: /^(\D*)([0-9]+)([-_])([0-9]+)\.(in|IN)$/,
        output: (a) => ['out', 'ans', 'OUT', 'ANS'].flatMap((i) => `${a[1]}${a[2]}${a[3]}${a[4]}.${i}`),
        id: (a) => +a[4],
        subtask: (a) => +a[2],
        preferredScorerType: () => 'min',
    },
    {
        regex: /^(([0-9]+)[-_].*)\.(in|IN)$/,
        output: (a) => ['out', 'ans', 'OUT', 'ANS'].flatMap((i) => `${a[1]}.${i}`),
        id: (a) => +a[2],
        subtask: () => 1,
        preferredScorerType: () => 'sum',
    },
];

export function readSubtasksFromFiles(files, config = {}) {
    const subtask = {};
    for (const s of config.subtasks || []) if (s.id && Number.isSafeInteger(s.id)) subtask[s.id] = s;
    for (const file of files) {
        let match = false;
        for (const rule of SubtaskMatcher) {
            const data = rule.regex.exec(file);
            if (!data) continue;
            const sid = rule.subtask(data);
            const c = { input: file, output: '', id: rule.id(data) };
            const type = rule.preferredScorerType(data);
            const outputs = (config.noOutputFile ? ['/dev/null'] : rule.output(data)).filter((i) => i);
            for (const output of outputs) {
                if (output === file) continue;
                if (output === '/dev/null' || files.includes(output)) {
                    match = true;
                    c.output = output;
                    if (!subtask[sid]) {
                        subtask[sid] = {
                            time: config.time,
                            memory: config.memory,
                            type,
                            cases: [c],
                            id: sid,
                        };
                    } else if (!subtask[sid].cases) subtask[sid].cases = [c];
                    else if (!subtask[sid].cases.find((i) => i.input === c.input && i.output === c.output)) {
                        subtask[sid].cases.push(c);
                    }
                    break;
                }
            }
            if (match) break;
        }
    }
    for (const id in subtask) subtask[id].cases = sortFiles(subtask[id].cases);
    return Object.values(subtask);
}
