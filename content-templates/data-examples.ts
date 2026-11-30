// Shape examples ONLY — illustrate the data format. Not content; do not copy the wording.

// Exit ticket decision table (src/data/entries.ts → decisions)
const decisions = [
  { evidence: '<describe the specific response pattern>', action: 'Reteach', next: '<what you would do>' },
  { evidence: '<pattern>', action: 'Regroup', next: '<support>' },
  { evidence: '<pattern>', action: 'Move on', next: '<next competency / extension>' },
];

// Analytic rubric (src/data/entries.ts → rubric)
const rubric = {
  title: 'PT-01 rubric',
  levels: [ { label: '<Level A>', points: 4 }, { label: '<Level B>', points: 3 }, { label: '<Level C>', points: 2 }, { label: '<Level D>', points: 1 } ],
  criteria: [ { name: '<Criterion>', weight: 1, descriptors: ['<A>', '<B>', '<C>', '<D>'] } ],
  statedMaximum: 4,
};

// TOS (src/data/tosExam.ts → tos)
const tos = { levels: ['<Level 1>', '<Level 2>'], rows: [ { objectiveId: 'OBJ-01', days: null, weightPct: null, items: { '<Level 1>': [1, 2], '<Level 2>': [3] } } ] };

// Exam (src/data/tosExam.ts → exam.sections)
const sections = [ { id: 'i', title: 'Part I', directions: '<exact directions>', items: [ { n: 1, stem: '<exact stem>', choices: ['<a>', '<b>', '<c>', '<d>'], answer: '<key>' } ] } ];
