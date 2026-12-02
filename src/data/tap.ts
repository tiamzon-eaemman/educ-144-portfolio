import type { Competency, Objective, TapRow } from './types';

/**
 * Competencies, objectives and TAP routing — transcribed from the author's approved
 * TOS-FINALDRAFT-TIAMZON.pdf (Part 1: ABCD objectives, Part 2: cognitive levels, Part 3: routing).
 *
 * The 2023 MATATAG Science Curriculum Guide lists competencies without alphanumeric codes, so `code`
 * holds the identifier the TOS uses (grade, quarter and content area) and `text` the exact wording.
 * Weeks, the term, and competencies E1, E2 and W1 come from the author's Term Assessment Plan (Third Term, SY 2026–2027).
 */

const SRC = '2023 MATATAG Science Curriculum Guide, Grade 4, Fourth Quarter – Earth and Space';
const code = (content: string) => `Gr 4 · Q4 · ${content} (no code)`;

export const competencies: Competency[] = [
  { id: 'C-01', sequence: 3, code: code('Soils'), week: '3', source: SRC,
    text: '“participate in guided activities using simple equipment to compare different types of soil including sandy, clay, silt, and loam, including comparing the ability of the soils to hold water”' },
  { id: 'C-02', sequence: 5, code: code('Soils'), week: '5–6', source: SRC,
    text: '“participate in a guided investigation to identify the effect of different types of soil on the growth of plants”' },
  { id: 'C-03', sequence: 6, code: code('Characteristics of weather'), week: '6', source: SRC,
    text: '“identify some of the basic characteristics used to describe the weather, such as air temperature, air pressure, wind speed, wind direction, humidity, rain, and cloud cover”' },
  { id: 'C-04', sequence: 7, code: code('Characteristics of weather'), week: '7–8', source: SRC,
    text: '“use weather instruments to measure and record some of the characteristics of weather during a school day”' },
  { id: 'C-05', sequence: 8, code: code('Characteristics of weather'), week: '9', source: SRC,
    text: '“examine a local weather chart to make simple interpretations about the local weather and how it might change and describe and practice safety precautions to use during poor or extreme weather conditions”' },
  { id: 'C-06', sequence: 9, code: code('Characteristics of the Sun'), week: '10', source: SRC,
    text: '“describe some of the overall characteristics of the Sun, such as its composition, its size, and the main energy it radiates”' },
  { id: 'C-07', sequence: 10, code: code('Characteristics of the Sun'), week: '10–11', source: SRC,
    text: '“describe the changes in the direction and length of shadows from a shadow stick and use the information to infer why the Sun changes position during a day”' },
  { id: 'C-08', sequence: 11, code: code('Characteristics of the Sun'), week: '11', source: SRC,
    text: '“make suggestions about the importance of the Sun to living things for a group or class discussion and confirm and record ideas by referring to trustworthy secondary sources of information”' },
  { id: 'C-E1', sequence: 1, code: 'Gr 4 · Term 3 · Energy (BOW, paraphrased)', week: '1', source: "Grade 4 Science Three-Term Budget of Work (2026), as paraphrased in the author's TAP",
    text: 'Recognize that light, sound and heat energy can cause changes.' },
  { id: 'C-E2', sequence: 2, code: 'Gr 4 · Term 3 · Energy (BOW, paraphrased)', week: '2', source: "Grade 4 Science Three-Term Budget of Work (2026), as paraphrased in the author's TAP",
    text: 'Observe and identify sources and uses of light, sound and heat at school, at home and in the community.' },
  { id: 'C-W1', sequence: 4, code: 'Gr 4 · Term 3 · Soils (BOW, paraphrased)', week: '4', source: "Grade 4 Science Three-Term Budget of Work (2026), as paraphrased in the author's TAP",
    text: 'Recognize that water is a basic need of plants and animals.' },
];

export const objectives: Objective[] = [
  { id: 'OBJ-01', competencyId: 'C-01', cognitiveLevel: 'Applying (LOTS)',
    text: 'Given sets of soil samples – sandy, clay, silt, and loam – and simple equipment such as containers and water (C), Grade 4 learners (A) will compare (B) the four soil types based on texture, appearance, and their ability to hold water, correctly sorting at least three out of four samples during the guided activity (D).' },
  { id: 'OBJ-09', competencyId: 'C-01', cognitiveLevel: 'Applying (LOTS); essay 39 is HOTS',
    text: 'Given printed descriptions of sandy, clay, silt, and loam soil samples and a garden situation (C), Grade 4 learners (A) will compare (B) the soil types by texture and by how well they hold water, answering at least 7 of the 11 written items correctly (D). [Examination version of Objectives 1 and 2]' },
  { id: 'OBJ-02', competencyId: 'C-02', cognitiveLevel: 'Analyzing (HOTS)',
    text: 'Using seedlings planted in the four soil types and observed over a one-week guided investigation (C), Grade 4 learners (A) will identify (B) which soil type best supports plant growth by recording plant height and leaf condition, with observations logged for at least four of the seven days (D).' },
  { id: 'OBJ-03', competencyId: 'C-03', cognitiveLevel: 'Remembering (LOTS)',
    text: 'Given descriptions of weather conditions and weather instruments (C), Grade 4 learners (A) will identify (B) the basic characteristics used to describe weather – air temperature, air pressure, wind speed, wind direction, humidity, rain, and cloud cover – and the instrument that measures each, answering at least 7 of the 11 written items correctly (D).' },
  { id: 'OBJ-04', competencyId: 'C-04', cognitiveLevel: 'Applying (LOTS)',
    text: 'Using a thermometer, rain gauge, and wind vane available in the classroom (C), Grade 4 learners (A) will measure and record (B) at least three characteristics of the day’s weather in a simple weather log, with no more than one recording error (D).' },
  { id: 'OBJ-05', competencyId: 'C-05', cognitiveLevel: 'Analyzing (HOTS); recall items 12 and 32–34 are LOTS',
    text: 'Given short written weather records and situations, such as a week of daily temperature and sky conditions (C), Grade 4 learners (A) will interpret (B) them to describe how the weather might change and to state appropriate safety precautions for poor or extreme weather, answering at least 4 of the 6 written items correctly (D).' },
  { id: 'OBJ-06', competencyId: 'C-06', cognitiveLevel: 'Understanding (LOTS)',
    text: 'Using at least one reliable print or digital reference provided by the teacher (C), Grade 4 learners (A) will describe (B) the Sun’s composition, relative size, and the main type of energy it radiates, stating all three details accurately in a short paragraph (D).' },
  { id: 'OBJ-11', competencyId: 'C-06', cognitiveLevel: 'Remembering (LOTS)',
    text: 'Given short written statements about the Sun (C), Grade 4 learners (A) will identify (B) the kinds of energy it gives off and its helpful and harmful effects on living things, answering at least 4 of the 6 written items correctly (D). [Examination version of Objectives 6 and 8]' },
  { id: 'OBJ-07', competencyId: 'C-07', cognitiveLevel: 'Analyzing (HOTS)',
    text: 'Using shadow-length and shadow-direction measurements taken from a shadow stick at three points in the school day (C), Grade 4 learners (A) will infer (B) why the Sun appears to change position during the day, giving an explanation consistent with at least two of the three recorded measurements (D).' },
  { id: 'OBJ-10', competencyId: 'C-07', cognitiveLevel: 'Understanding (LOTS); item 17 is HOTS',
    text: 'Given short written descriptions of shadows at different times of the day (C), Grade 4 learners (A) will describe (B) how the length of a shadow changes during the day, answering at least 4 of the 6 written items correctly (D). [Examination version of Objective 7]' },
  { id: 'OBJ-08', competencyId: 'C-08', cognitiveLevel: 'Understanding (LOTS)',
    text: 'Following a small-group discussion and using at least one trustworthy secondary source (C), Grade 4 learners (A) will explain (B) the importance of the Sun to living things, citing at least two specific benefits supported by the source used (D).' },
  { id: 'OBJ-E1', competencyId: 'C-E1', cognitiveLevel: 'Understanding (LOTS)',
    text: 'Given five everyday situations in which energy causes a change (C), Grade 4 learners (A) will identify (B) the kind of energy involved and the change it causes, correctly in at least four of the five situations (D).' },
  { id: 'OBJ-E2', competencyId: 'C-E2', cognitiveLevel: 'Applying (LOTS)',
    text: 'After a guided observation of their surroundings (C), Grade 4 learners (A) will record (B) one source and one use for each of light, sound and heat energy, with at least five of the six entries correct (D).' },
  { id: 'OBJ-W1', competencyId: 'C-W1', cognitiveLevel: 'Understanding (LOTS)',
    text: 'Given situations of a plant and an animal without enough water (C), Grade 4 learners (A) will explain (B) why each needs water and suggest one safe way to meet that need, with all three responses correct (D).' },
];

const EX = ['TOS-01', 'ME-01'];
export const tapRows: TapRow[] = [
  { objectiveId: 'OBJ-01', week: '3', formativeEntryIds: ['ET-01'], route: 'PT', summativeEntryIds: ['PT-01'],
    rule: 'Rules 1 and 2 (TOS worksheet, Part 3)',
    rationale: 'The Condition needs real soil samples and water, materials an examination room cannot supply, and the Behavior (sorting the samples by feel and by how they hold water) can only be shown by actually doing it.' },
  { objectiveId: 'OBJ-09', week: '12', formativeEntryIds: ['ET-01', 'ET-02', 'Q-01', 'Q-02', 'EXR-01'], route: 'EX', summativeEntryIds: EX,
    rule: 'Rule 4 (TOS worksheet, Part 3)',
    rationale: 'This narrower version of Objectives 1 and 2 gives the soil descriptions on the page, so it can be answered in a fixed time, without materials, and scored against a key (and an essay rubric written in advance).' },
  { objectiveId: 'OBJ-02', week: '5–6', formativeEntryIds: ['ET-02'], route: 'PT', summativeEntryIds: ['PT-01', 'AS-01'],
    rule: 'Rule 2 (TOS worksheet, Part 3)',
    rationale: 'The Behavior can only be demonstrated by carrying out a real, week-long investigation with planted seedlings, not by answering questions about one.' },
  { objectiveId: 'OBJ-03', week: '6', formativeEntryIds: ['ET-03', 'Q-01', 'Q-02', 'EXR-01'], route: 'EX', summativeEntryIds: EX,
    rule: 'Rule 4 (TOS worksheet, Part 3)',
    rationale: 'The objective can be answered within a fixed time, without materials the learner brings in, and scored against a key (naming each weather characteristic and the instrument that measures it).' },
  { objectiveId: 'OBJ-04', week: '7–8', formativeEntryIds: ['ET-04'], route: 'PT', summativeEntryIds: ['PT-02'],
    rule: 'Rule 1 (TOS worksheet, Part 3)',
    rationale: 'The Condition names specific instruments (thermometer, rain gauge, wind vane) that an exam room does not supply, so the skill has to be shown while actually using them.' },
  { objectiveId: 'OBJ-05', week: '9', formativeEntryIds: ['ET-05', 'Q-01', 'Q-02', 'EXR-01'], route: 'EX', summativeEntryIds: EX,
    rule: 'Rule 4 (TOS worksheet, Part 3)',
    rationale: 'A short written weather record (daily readings and sky conditions) can be reproduced on the test paper itself, so the task can be completed within a fixed time and scored against a key.' },
  { objectiveId: 'OBJ-06', week: '10', formativeEntryIds: ['ET-06'], route: 'WW', summativeEntryIds: ['AS-02'],
    rule: 'Rule 3 (TOS worksheet, Part 3)',
    rationale: 'The objective calls for an extended description in the learner’s own words, built from a reference source, and the resulting write-up can be authenticated as the learner’s own work.' },
  { objectiveId: 'OBJ-11', week: '12', formativeEntryIds: ['ET-06', 'ET-08', 'Q-01', 'Q-02'], route: 'EX', summativeEntryIds: EX,
    rule: 'Rule 4 (TOS worksheet, Part 3)',
    rationale: 'This narrower version of Objectives 6 and 8 asks for facts about the Sun that can be answered without a reference and scored against a key.' },
  { objectiveId: 'OBJ-07', week: '10–11', formativeEntryIds: ['ET-07', 'Q-02'], route: 'PT', summativeEntryIds: ['PT-03'],
    rule: 'Rule 2 (TOS worksheet, Part 3)',
    rationale: 'The Condition requires taking real shadow measurements outdoors at three points in the day, so the Behavior can only be shown by doing it in that setting.' },
  { objectiveId: 'OBJ-10', week: '12', formativeEntryIds: ['ET-07', 'Q-01', 'Q-02', 'EXR-01'], route: 'EX', summativeEntryIds: EX,
    rule: 'Rule 4 (TOS worksheet, Part 3)',
    rationale: 'This narrower version of Objective 7 gives the shadow descriptions on the page, so it can be answered in a fixed time and scored against a key.' },
  { objectiveId: 'OBJ-08', week: '11', formativeEntryIds: ['ET-08'], route: 'WW', summativeEntryIds: ['AS-03'],
    rule: 'Rule 3 (TOS worksheet, Part 3)',
    rationale: 'The objective calls for an explanation in the learner’s own words after discussion and reading, and this reasoning can be captured and authenticated in a short written piece.' },
  { objectiveId: 'OBJ-E1', week: '1', formativeEntryIds: ['ET-10'], route: 'EX', summativeEntryIds: [],
    rule: 'Rule 4', exNote: 'Summative Test 1',
    rationale: 'The situations can be printed on a test paper and checked against a key.' },
  { objectiveId: 'OBJ-E2', week: '2', formativeEntryIds: ['ET-11'], route: 'WW', summativeEntryIds: ['AS-05'],
    rule: 'Rule 3',
    rationale: 'Learners record and explain their own observations in writing, and the record can be checked as theirs.' },
  { objectiveId: 'OBJ-W1', week: '4', formativeEntryIds: ['ET-09'], route: 'WW', summativeEntryIds: ['AS-04'],
    rule: 'Rule 3',
    rationale: "The evidence is a short explanation in the learner's own words." },
];

export const competencyById = (id: string) => competencies.find((c) => c.id === id);
export const objectiveById = (id: string) => objectives.find((o) => o.id === id);
export const rowsForObjective = (id: string) => tapRows.filter((r) => r.objectiveId === id);

/** Objectives grouped by competency, in teaching sequence. */
export function orderedTap() {
  return [...competencies]
    .sort((a, b) => a.sequence - b.sequence)
    .map((c) => ({
      competency: c,
      objectives: objectives
        .filter((o) => o.competencyId === c.id)
        .map((o) => ({ objective: o, row: tapRows.find((r) => r.objectiveId === o.id) })),
    }));
}

/** TAP anchor for an objective's row. */
export const tapAnchor = (objectiveId: string) => `row-${objectiveId.toLowerCase()}`;
