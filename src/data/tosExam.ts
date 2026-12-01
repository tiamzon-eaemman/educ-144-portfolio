import type { Exam, Tos } from './types';

/**
 * Final TOS and final mock exam — transcribed word for word from the author's approved final drafts:
 *   TOS-FINALDRAFT-TIAMZON.pdf, MOCKEXAM-FINALDRAFT-TIAMZON.pdf, ANSWERKEY-FINALDRAFT-TIAMZON.pdf
 * (served as public/documents/*_final.pdf). Do not correct wording here; raise discrepancies instead.
 */

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

export const tos: Tos = {
  id: 'TOS-01',
  title: 'Table of Specifications (final draft)',
  version: 'Final draft',
  unit: 'Hours (one class period = 50 minutes)',
  rows: [
    {
      objectiveId: 'OBJ-03', topic: 'Weather characteristics and instruments', hours: '2', pct: '2/7 = 28.6%',
      computation: '40(0.2857) = 11.43', items: 11, level: 'Remembering, LOTS',
      parts: [
        { type: 'Multiple Choice (pseudo-matching)', items: 5, points: 5, band: 'LOTS', label: 'I. 4–8', itemNos: range(4, 8) },
        { type: 'Multiple Choice', items: 2, points: 2, band: 'LOTS', label: 'I. 9–10', itemNos: [9, 10] },
        { type: 'True or False', items: 3, points: 3, band: 'LOTS', label: 'II. 20–22', itemNos: range(20, 22) },
        { type: 'Identification', items: 1, points: 1, band: 'LOTS', label: 'IV. 31', itemNos: [31] },
      ],
    },
    {
      objectiveId: 'OBJ-05', topic: 'Weather chart, interpretation, and safety', hours: '1', pct: '1/7 = 14.3%',
      computation: '40(0.1429) = 5.71', items: 6, level: 'Analyzing, HOTS (recall items 12 and 32–34 are LOTS; see Part 2)',
      parts: [
        { type: 'Multiple Choice', items: 1, points: 1, band: 'HOTS', label: 'I. 11', itemNos: [11] },
        { type: 'Multiple Choice', items: 1, points: 1, band: 'LOTS', label: 'I. 12', itemNos: [12] },
        { type: 'Identification', items: 3, points: 3, band: 'LOTS', label: 'IV. 32–34', itemNos: range(32, 34) },
        { type: 'Essay', items: 1, points: 6, band: 'HOTS', label: 'V. 40', itemNos: [40] },
      ],
    },
    {
      objectiveId: 'OBJ-09', topic: 'Soils', hours: '2', pct: '2/7 = 28.6%',
      computation: '40(0.2857) = 11.43', items: 11, level: 'Applying, LOTS (essay 39 is HOTS; see Part 2)',
      parts: [
        { type: 'Multiple Choice', items: 3, points: 3, band: 'LOTS', label: 'I. 1–3', itemNos: [1, 2, 3] },
        { type: 'True or False', items: 2, points: 2, band: 'LOTS', label: 'II. 18–19', itemNos: [18, 19] },
        { type: 'Matching Type', items: 4, points: 4, band: 'LOTS', label: 'III. 26–29', itemNos: range(26, 29) },
        { type: 'Identification', items: 1, points: 1, band: 'LOTS', label: 'IV. 30', itemNos: [30] },
        { type: 'Essay', items: 1, points: 6, band: 'HOTS', label: 'V. 39', itemNos: [39] },
      ],
    },
    {
      objectiveId: 'OBJ-10', topic: 'Shadows and the Sun’s position', hours: '1', pct: '1/7 = 14.3%',
      computation: '40(0.1429) = 5.71', items: 6, level: 'Understanding, LOTS (item 17 is HOTS; see Part 2)',
      parts: [
        { type: 'Multiple Choice', items: 2, points: 2, band: 'LOTS', label: 'I. 13–14', itemNos: [13, 14] },
        { type: 'Multiple Choice', items: 1, points: 1, band: 'HOTS', label: 'I. 17', itemNos: [17] },
        { type: 'True or False', items: 1, points: 1, band: 'LOTS', label: 'II. 23', itemNos: [23] },
        { type: 'Identification', items: 2, points: 2, band: 'LOTS', label: 'IV. 35–36', itemNos: [35, 36] },
      ],
    },
    {
      objectiveId: 'OBJ-11', topic: 'The Sun: energy and effects on living things', hours: '1', pct: '1/7 = 14.3%',
      computation: '40(0.1429) = 5.71', items: 6, level: 'Remembering, LOTS',
      parts: [
        { type: 'Multiple Choice', items: 2, points: 2, band: 'LOTS', label: 'I. 15–16', itemNos: [15, 16] },
        { type: 'True or False', items: 2, points: 2, band: 'LOTS', label: 'II. 24–25', itemNos: [24, 25] },
        { type: 'Identification', items: 2, points: 2, band: 'LOTS', label: 'IV. 37–38', itemNos: [37, 38] },
      ],
    },
  ],
  totals: { hours: '7', pct: '100%', items: 40, types: '5 test types', points: 50, bands: '36 LOTS, 4 HOTS' },
  notes: [
    'Item total from Reference A (DepEd Order No. 015, s. 2026, Table 4): 40 items for KS2, counting the two essay questions. Rounding rule: round each product down, then give the leftover items one at a time to the topics with the largest remainders so the parts sum exactly to 40.',
    'Three leftover items went to the three largest remainders (0.71), which are Objectives 5, 10, and 11. The hours are the planned instructional hours per topic, taking one class period as 50 minutes: 2 hours for Objectives 3 and 9, and 1 hour each for Objectives 5, 10, and 11.',
    'Each objective item is worth 1 point and each essay is worth 6 points, so the Points column reconciles the 40 items with the 50-point exam (38 + 12 = 50).',
    'Objectives 1, 2, 4, 6, 7, and 8 are not included because Part 3 routed them to Performance Tasks or Written/Oral Works rather than to the Examination component. Objectives 9 to 11 are the examination versions of Objectives 1, 2, 6, 7, and 8.',
    'The pseudo-matching items (I. 4–8) share one box of instruments and count as multiple choice. Items 4–8 and 31 ask learners to link each characteristic to the instrument that measures it.',
    'This paper uses five types of test: multiple choice, true or false, matching type, identification, and essay. Multiple choice, true or false, matching type and identification serve the LOTS rows; multiple choice also carries the two non-routine HOTS items (11 and 17). The two essays serve the HOTS rows of Objectives 5 and 9.',
  ],
  appendixId: 'APP-TOS-01',
};

const mc = (a: string, b: string, c: string, d: string) => [a, b, c, d];

export const exam: Exam = {
  id: 'ME-01',
  title: 'Science 4 Mock Examination (final draft)',
  heading: ['University of the Philippines Los Baños', 'SCIENCE 4 MOCK EXAMINATION', 'Grade 4 · Fourth Quarter — Earth and Space'],
  version: 'Final draft',
  generalDirections:
    'Read each item carefully. Follow the specific instructions given for each test. Write your answers legibly on the blanks or spaces provided. Erasures of two (2) or more will invalidate your answer. This examination has 40 items worth a total of 50 points.',
  sections: [
    {
      id: 'test-i',
      title: 'Test I. Multiple Choice (17 points)',
      directions: 'Read each question carefully. Choose the letter of the correct answer and write it on the blank before each number. Each item is worth 1 point.',
      items: [
        { n: 1, stem: 'Which type of soil drains water the fastest?', choices: mc('Clay', 'Loam', 'Sandy', 'Silt'), answer: 'C' },
        { n: 2, stem: 'A farmer wants to plant rice, which needs soil that holds a lot of water. Which type of soil would be best for this?', choices: mc('Clay', 'Gravelly', 'Rocky', 'Sandy'), answer: 'A' },
        { n: 3, stem: 'Which type of soil is best for growing most garden plants because it has a good mixture of sand, silt, and clay?', choices: mc('Clay', 'Loam', 'Sandy', 'Silt'), answer: 'B' },
        {
          n: 4,
          before:
            '<p><strong>Items 4–8.</strong> Choose the weather instrument in the box that answers each question. Write the letter on the blank before each number. Each instrument may be used only once, and one instrument will not be used.</p><div class="choice-box"><span>A. Anemometer</span><span>B. Barometer</span><span>C. Compass</span><span>D. Rain gauge</span><span>E. Thermometer</span><span>F. Wind vane</span></div>',
          stem: 'Which instrument is used to measure the temperature of the air?',
          answer: 'E',
        },
        { n: 5, stem: 'Which instrument is used to measure the amount of rainfall?', answer: 'D' },
        { n: 6, stem: 'Which instrument shows the direction of the wind?', answer: 'F' },
        { n: 7, stem: 'Which instrument measures wind speed?', answer: 'A' },
        { n: 8, stem: 'Which instrument is used to measure air pressure?', answer: 'B' },
        { n: 9, stem: 'A wind vane points toward the direction from which the wind blows. The arrow of a wind vane points east. From which direction is the wind blowing?', choices: mc('North', 'East', 'South', 'West'), answer: 'B' },
        { n: 10, stem: 'Which weather characteristic describes how much of the sky is covered by clouds?', choices: mc('Air pressure', 'Humidity', 'Wind speed', 'Cloud cover'), answer: 'D' },
        { n: 11, stem: 'A student recorded the temperature every day for one week. Based on the trend, what can she conclude if the temperature dropped rapidly and the sky became cloudy?', choices: mc('Sunny weather is coming', 'There will be no change in weather', 'Rain may be coming soon', 'The temperature will continue rising'), answer: 'C' },
        { n: 12, stem: 'What should you do when playing active games during extreme heat?', choices: mc('Take breaks in a cool place.', 'Keep playing until the game ends.', 'Play faster to finish the game.', 'Rest only when you feel dizzy.'), answer: 'A' },
        { n: 13, stem: 'At what time of day is your shadow usually the shortest?', choices: mc('Mid-morning', 'Noon', 'Early afternoon', 'Mid-afternoon'), answer: 'B' },
        { n: 14, stem: 'As the Sun’s position changes from morning to noon, the length of shadows ________.', choices: mc('grows longer', 'disappears completely', 'stays the same', 'gets shorter'), answer: 'D' },
        { n: 15, stem: 'What kinds of energy do we receive from the Sun?', choices: mc('Sound and heat', 'Light and electricity', 'Light and heat', 'Wind and sound'), answer: 'C' },
        { n: 16, stem: 'Which of the following is a helpful effect of the Sun on living things?', choices: mc('Sunburn', 'Heat stroke', 'Dehydration', 'Plant growth'), answer: 'D' },
        { n: 17, stem: 'Lea measured the shadows of a tall pole and a short stick at the same time of day. The pole’s shadow was longer. What can she infer?', choices: mc('Taller objects cast longer shadows.', 'The Sun is closer to the pole.', 'The short stick blocks more sunlight.', 'The pole is darker than the stick.'), answer: 'A' },
      ],
    },
    {
      id: 'test-ii',
      title: 'Test II. True or False (8 points)',
      directions: 'Write TRUE if the statement is correct and FALSE if it is incorrect. Write your answer on the blank before each number. Each item is worth 1 point.',
      items: [
        { n: 18, stem: 'Rocks turn into soil overnight.', answer: 'FALSE' },
        { n: 19, stem: 'Plants get water and nutrients from the soil.', answer: 'TRUE' },
        { n: 20, stem: 'Temperature readings can differ from morning to afternoon.', answer: 'TRUE' },
        { n: 21, stem: 'Air pressure is the weight of the air pressing on the Earth’s surface.', answer: 'TRUE' },
        { n: 22, stem: 'Humidity describes how fast the wind is blowing.', answer: 'FALSE' },
        { n: 23, stem: 'Shadows form on the side of an object that faces the Sun.', answer: 'FALSE' },
        { n: 24, stem: 'Sunlight helps wet clothes dry faster.', answer: 'TRUE' },
        { n: 25, stem: 'Staying under the Sun for a long time is safe for the skin.', answer: 'FALSE' },
      ],
    },
    {
      id: 'test-iii',
      title: 'Test III. Matching Type (4 points)',
      directions: 'Match each description of a soil in Column A with the correct soil type in Column B. Write the letter of your answer on the blank before each number. Each choice may be used only once, and some choices will not be used. Each correct match is worth 1 point.',
      items: [
        { n: 26, before: '<p class="col-label">Column A</p>', stem: 'Feels sticky when wet; its particles are the smallest', answer: 'A (Clay soil)' },
        { n: 27, stem: 'Feels gritty; its particles are the largest', answer: 'E (Sandy soil)' },
        { n: 28, stem: 'Feels smooth and powdery when dry', answer: 'F (Silt soil)' },
        { n: 29, stem: 'Feels soft and crumbly and is dark in color', answer: 'C (Loam soil)' },
      ],
      after: '<p class="col-label">Column B (Choices)</p><div class="choice-box"><span>A. Clay soil</span><span>B. Gravelly soil</span><span>C. Loam soil</span><span>D. Rocky soil</span><span>E. Sandy soil</span><span>F. Silt soil</span></div>',
    },
    {
      id: 'test-iv',
      title: 'Test IV. Identification (9 points)',
      directions: 'Identify what is being asked or described in each item. Write your answer on the space provided. Each item is worth 1 point.',
      items: [
        { n: 30, stem: 'This tool is used to closely observe the texture and particles of different soil samples.', answer: 'Hand magnifying lens' },
        { n: 31, stem: 'This weather instrument is used to measure humidity or moisture in the air.', answer: 'Hygrometer (psychrometer is also acceptable)' },
        { n: 32, stem: 'What weather condition brings sudden heavy rain and loud rumbling sounds, making it unsafe to stay outdoors?', answer: 'Thunderstorm' },
        { n: 33, stem: 'What do we call the record that shows daily weather observations such as temperature and rainfall over a period of time?', answer: 'Weather chart' },
        { n: 34, stem: 'A week of daily weather records shows rising temperature and clear skies. What type of weather would you expect to continue?', answer: 'Sunny / dry weather (fair weather expected to continue)' },
        { n: 35, stem: 'What tool can you use to measure the length of a shadow?', answer: 'Ruler, meterstick, or tape measure' },
        { n: 36, stem: 'During what part of the day are shadows usually longest?', answer: 'Early morning and late afternoon (accept either)' },
        { n: 37, stem: 'What do we call the process by which green plants use sunlight to make their own food?', answer: 'Photosynthesis' },
        { n: 38, stem: 'Name one safety precaution people should practice to protect themselves from too much Sun exposure.', answer: 'Any reasonable answer, e.g., wear sunscreen, wear a hat, avoid direct Sun exposure at midday, stay hydrated' },
      ],
    },
    {
      id: 'test-v',
      title: 'Test V. Essay (12 points)',
      directions: 'Answer each question in 3 to 5 complete sentences. Your answer will be scored on the content of your answer and how clearly you present it. Each question is worth 6 points.',
      items: [
        {
          n: 39,
          stem: 'A school garden has two plots. One plot has sandy soil and the other has clay soil. Pupils will plant vegetable seedlings in both plots and water them in the same way. Compare how the two soils will behave when watered, then explain which plot will need watering more often. (6 points)',
          answer: 'Model answer: Water passes through sandy soil quickly because its particles are large and have big spaces between them, so it holds little water. Clay soil has very small particles that pack closely together, so it holds water longer. The sandy plot will need to be watered more often so the seedlings do not dry out. <em>Scored with the analytic rubric: comparison of the two soils (2), conclusion and reason (3), clarity (1).</em>',
        },
        {
          n: 40,
          stem: 'A typhoon warning is announced in your barangay. Your classmate says, “It is safe to play outside because it is not raining yet.” Do you agree or disagree? Support your answer with two reasons, and name two safety actions your family should take. (6 points)',
          answer: 'Model answer: I disagree. A typhoon can bring strong winds that blow objects around and can cause flooding even before heavy rain starts, and it can get stronger quickly, so it is dangerous to be outside. My family should stay indoors away from windows and prepare an emergency kit (flashlight, drinking water, food) while listening to weather updates. <em>Scored with the analytic rubric: position (1), reasons (2), safety actions (2), clarity (1).</em>',
        },
      ],
    },
  ],
  keyNotes: [
    'Items 4–8 (pseudo-matching): 4 Thermometer, 5 Rain gauge, 6 Wind vane, 7 Anemometer, 8 Barometer. Compass is the unused choice.',
    'Item 9: the stem states the convention that a wind vane points toward the direction from which the wind blows, so an arrow pointing east means the wind is blowing from the east (B).',
    'Every objective item is worth 1 point and each essay is worth 6 points (38 + 12 = 50). Higher-order items: 11, 17, 39, and 40 (4 items, 14 points, 28%).',
  ],
  appendixId: 'APP-ME-01',
  keyAppendixId: 'APP-ME-01-KEY',
};

export const examItems = () => exam.sections.flatMap((s) => s.items);
export const itemAnchor = (n: number) => `item-${n}`;
export const tosRowAnchor = (objectiveId: string) => `tos-${objectiveId.toLowerCase()}`;
/** All item numbers allocated to an objective in the TOS. */
export const tosItemsFor = (objectiveId: string) =>
  (tos.rows.find((r) => r.objectiveId === objectiveId)?.parts.flatMap((p) => p.itemNos) ?? []).sort((a, b) => a - b);
/** Which TOS row/part an exam item belongs to. */
export function tosInfoFor(n: number) {
  for (const r of tos.rows) for (const p of r.parts) if (p.itemNos.includes(n)) return { row: r, part: p };
  return undefined;
}
