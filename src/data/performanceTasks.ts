import type { AppendixFile, Entry } from './types';

/** Performance tasks PT-01 to PT-03, from the author's SCIENCE4_PERFORMANCE_TASKS_TIAMZON_v2.md. */
export const performanceTasks: Entry[] = [
  {
    id: 'PT-01', title: "Soil and Plant Growth Investigation", type: 'performance', format: 'Performance task', totalPoints: 20,
    outcome: "I can compare sandy, clay, silt and loam soils by their appearance, texture and how much water they hold. I can use my own observations to explain how the type of soil affects plant growth.",
    objectiveIds: ["OBJ-01", "OBJ-02"], cognitiveLevels: null, status: 'summative', route: 'PT', week: null,
    appendixIds: ['APP-PT-01', 'APP-PT-01-RUBRIC', 'APP-PT-01-NOTES'],
    rubric: {
      title: "PT-01 Soil and Plant Growth Investigation",
      levels: [{"label": "Excellent", "points": 4}, {"label": "Proficient", "points": 3}, {"label": "Developing", "points": 2}, {"label": "Beginning", "points": 1}],
      criteria: [
        { name: "Soil identification", weight: 1, descriptors: ["Correctly identifies all 4 samples, each supported by an observed property.", "Correctly identifies 3 of 4 samples.", "Correctly identifies 2 samples.", "Correctly identifies 0–1 sample."] },
        { name: "Fair testing", weight: 1, descriptors: ["Keeps soil amount, water amount, waiting time, light and watering the same for all samples and pots, without reminders.", "Keeps the conditions the same with one or two reminders.", "Changes one condition, which weakens the comparison.", "Changes several conditions, so the results cannot be compared."] },
        { name: "Data record", weight: 1, descriptors: ["Records water amounts for all 4 samples and heights and leaf conditions for all 4 pots on at least 4 days, all accurate.", "Complete for at least 4 days, with one or two small errors or gaps.", "Records only 2–3 days, or leaves out one sample or pot.", "Records only one day, or most entries are missing."] },
        { name: "Evidence-based recommendation", weight: 2, descriptors: ["Recommends a soil using evidence from <strong>both</strong> the water test and the plant log, and explains the result with how the soil holds or drains water.", "Recommends a soil using evidence from one source and gives a reasonable soil-and-water explanation.", "Recommends a soil with only one piece of evidence, or the explanation is partly wrong.", "Recommends a soil with no evidence, or the explanation is wrong."] },
      ],
      statedMaximum: 20,
      scoringNote: "Maximum: (4 × 1) + (4 × 1) + (4 × 1) + (4 × 2) = <strong>20 points</strong>",
    },
  },
  {
    id: 'PT-02', title: "Little Weather Observer", type: 'performance', format: 'Performance task', totalPoints: 20,
    outcome: "I can use a thermometer, rain gauge and wind vane to measure the day's weather and record my readings correctly.",
    objectiveIds: ["OBJ-04"], cognitiveLevels: null, status: 'summative', route: 'PT', week: null,
    appendixIds: ['APP-PT-02', 'APP-PT-02-RUBRIC', 'APP-PT-02-NOTES'],
    rubric: {
      title: "PT-02 Little Weather Observer",
      levels: [{"label": "Excellent", "points": 4}, {"label": "Proficient", "points": 3}, {"label": "Developing", "points": 2}, {"label": "Beginning", "points": 1}],
      criteria: [
        { name: "Thermometer reading", weight: 1, descriptors: ["Waits for the reading to settle, reads at eye level, and records a temperature within ±1 °C of the teacher's reading, without reminders.", "Records a reading within ±1 °C with one reminder.", "Gets a usable reading only after repeated help, or is off by more than 1 °C.", "Cannot get a usable reading, even with guidance."] },
        { name: "Rain gauge reading", weight: 1, descriptors: ["Reads at eye level and records rainfall within ±1 mm of the teacher's reading, including 0 mm when dry, without reminders.", "Records a reading within ±1 mm with one reminder.", "Gets a usable reading only after repeated help, or is off by more than 1 mm.", "Cannot get a usable reading, even with guidance."] },
        { name: "Wind direction reading", weight: 1, descriptors: ["Records the direction the wind blows <strong>from</strong> (matching the teacher's reading or one neighboring direction), or correctly records \"calm,\" without reminders.", "Records it correctly with one reminder.", "Records the direction the wind blows <strong>toward</strong>, or needs repeated help with the compass marks.", "Cannot determine the wind direction, even with guidance."] },
        { name: "Recording accuracy", weight: 2, descriptors: ["All three entries are correct, with the right units (°C, mm, a compass direction), plus the date, time and rain collection period.", "No more than one recording error across the three entries.", "Two recording errors.", "Three or more errors, or most entries missing."] },
      ],
      statedMaximum: 20,
      scoringNote: "Maximum: (4 × 1) + (4 × 1) + (4 × 1) + (4 × 2) = <strong>20 points</strong>",
    },
  },
  {
    id: 'PT-03', title: "Tracking Shadows Throughout the Day", type: 'performance', format: 'Performance task', totalPoints: 20,
    outcome: "I can measure how a stick's shadow changes in length and direction during the day and use my measurements to explain why the Sun seems to move across the sky.",
    objectiveIds: ["OBJ-07"], cognitiveLevels: null, status: 'summative', route: 'PT', week: null,
    appendixIds: ['APP-PT-03', 'APP-PT-03-RUBRIC', 'APP-PT-03-NOTES'],
    rubric: {
      title: "PT-03 Tracking Shadows Throughout the Day",
      levels: [{"label": "Excellent", "points": 4}, {"label": "Proficient", "points": 3}, {"label": "Developing", "points": 2}, {"label": "Beginning", "points": 1}],
      criteria: [
        { name: "Shadow length measurement", weight: 1, descriptors: ["Measures from the base to the tip correctly at all 3 times, without help.", "Measures correctly at 2 of 3 times, or needs one reminder.", "Measures correctly at only 1 time, or needs repeated help.", "Cannot measure the shadow correctly, even with guidance."] },
        { name: "Shadow direction observation", weight: 1, descriptors: ["Uses the compass marks to record the correct direction at all 3 times.", "Records the correct direction at 2 of 3 times.", "Records the correct direction at only 1 time, or needs repeated help.", "Cannot record the direction correctly, even with guidance."] },
        { name: "Observation record", weight: 1, descriptors: ["All 3 times, lengths with units and directions are recorded, and all 3 sketches match the data and are labelled.", "All 3 observations are recorded, with one or two small gaps or mismatches.", "Only 1–2 observations are recorded or sketched completely.", "The record is mostly missing, or the sketches do not match the data."] },
        { name: "Explanation of the Sun's apparent movement", weight: 2, descriptors: ["Uses at least 2 measurements to describe both length and direction changes, explains that a shadow points away from the Sun, and names Earth's spin (rotation) as the reason the Sun seems to move.", "Uses at least 2 measurements to describe the changes and explains that the Sun seems to move from east to west, so the shadow points the opposite way.", "Describes only part of the pattern, uses only one measurement, or the explanation is incomplete.", "Gives little evidence and no correct reason for the Sun's apparent movement."] },
      ],
      statedMaximum: 20,
      scoringNote: "Maximum: (4 × 1) + (4 × 1) + (4 × 1) + (4 × 2) = <strong>20 points</strong>",
    },
  },
];

export const performanceTaskFiles: AppendixFile[] = [
  { id: 'APP-PT-01', entryIds: ['PT-01'], title: "Performance Task 1: Soil and Plant Growth Investigation (task and record sheets)", type: 'Performance Task', path: 'documents/PT-01_task.pdf', version: 'Final' },
  { id: 'APP-PT-01-RUBRIC', entryIds: ['PT-01'], title: "Performance Task 1: Soil and Plant Growth Investigation (analytic rubric)", type: 'Analytic Rubric', path: 'documents/PT-01_rubric.pdf', version: 'Final' },
  { id: 'APP-PT-01-NOTES', entryIds: ['PT-01'], title: "Performance Task 1: Soil and Plant Growth Investigation (teacher’s notes)", type: 'Answer Key', path: 'documents/PT-01_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-PT-02', entryIds: ['PT-02'], title: "Performance Task 2: Little Weather Observer (task and record sheets)", type: 'Performance Task', path: 'documents/PT-02_task.pdf', version: 'Final' },
  { id: 'APP-PT-02-RUBRIC', entryIds: ['PT-02'], title: "Performance Task 2: Little Weather Observer (analytic rubric)", type: 'Analytic Rubric', path: 'documents/PT-02_rubric.pdf', version: 'Final' },
  { id: 'APP-PT-02-NOTES', entryIds: ['PT-02'], title: "Performance Task 2: Little Weather Observer (teacher’s notes)", type: 'Answer Key', path: 'documents/PT-02_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-PT-03', entryIds: ['PT-03'], title: "Performance Task 3: Tracking Shadows Throughout the Day (task and record sheets)", type: 'Performance Task', path: 'documents/PT-03_task.pdf', version: 'Final' },
  { id: 'APP-PT-03-RUBRIC', entryIds: ['PT-03'], title: "Performance Task 3: Tracking Shadows Throughout the Day (analytic rubric)", type: 'Analytic Rubric', path: 'documents/PT-03_rubric.pdf', version: 'Final' },
  { id: 'APP-PT-03-NOTES', entryIds: ['PT-03'], title: "Performance Task 3: Tracking Shadows Throughout the Day (teacher’s notes)", type: 'Answer Key', path: 'documents/PT-03_teacher-notes.pdf', version: 'Final' },
];
