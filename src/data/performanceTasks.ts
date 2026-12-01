import type { AppendixFile, Entry } from './types';

/** Performance tasks PT-01 to PT-03 (Product/Performance Tasks), from the author's Science 4 – Performance-Based Assessments document. */
export const performanceTasks: Entry[] = [
  {
    id: 'PT-01', title: "Soil and Plant Growth Investigation", type: 'performance', format: 'Performance task', totalPoints: 20,
    outcome: ["Compare sandy, clay, silt, and loam soils by appearance, texture, and water retention.", "Use observations to explain how different soils may affect plant growth."],
    objectiveIds: ["OBJ-01", "OBJ-02"], cognitiveLevels: null, status: 'summative', route: 'PT', week: null,
    appendixIds: ['APP-PT-01', 'APP-PT-01-RUBRIC', 'APP-PT-01-NOTES'],
    rubric: {
      title: "PT-01 Soil and Plant Growth Investigation",
      levels: [{"label": "Excellent", "points": 4}, {"label": "Proficient", "points": 3}, {"label": "Developing", "points": 2}, {"label": "Beginning", "points": 1}],
      criteria: [
        { name: "Soil identification and description", descriptors: ["Correctly identifies all 4 samples and describes the appearance and texture of each using observations.", "Correctly identifies at least 3 of 4 samples and gives mostly accurate appearance and texture descriptions.", "Correctly identifies 2 samples; descriptions are incomplete or partly inaccurate.", "Correctly identifies 0–1 sample despite attempting the task, with limited or inaccurate descriptions."] },
        { name: "Water-retention testing", descriptors: ["Uses equal soil and water amounts and equal drainage times; measures and compares the retained water accurately for all 4 samples.", "Maintains the equal test conditions and obtains usable measurements for at least 3 samples, with minor reminders or recording errors.", "Completes the test for some samples, but needs repeated guidance or changes a test condition, limiting comparison.", "Attempts the test but measurements or conditions are too incomplete or inconsistent to support a meaningful comparison."] },
        { name: "Planting and fair investigation", descriptors: ["Correctly labels and prepares all 4 pots; keeps seedling type, containers, light and watering consistent and follows safe handling practices.", "Prepares the 4 pots and keeps the main conditions consistent, with minor teacher reminders.", "Participates in planting but several labels or controlled conditions are incomplete or inconsistent.", "Shows limited participation in the setup and does not maintain the main comparison conditions despite guidance."] },
        { name: "Plant observation and recording", descriptors: ["Records accurate heights and leaf conditions for all 4 pots on at least 4 days, including the first and final observations.", "Records all 4 pots on at least 4 days, including the first and final observations, with only minor missing details or recording errors.", "Provides observations on 2–3 days, or records fewer than 4 pots consistently.", "Provides evidence of only one observation day or a very incomplete attempted log."] },
        { name: "Interpretation and explanation", descriptors: ["Uses water-test evidence, height changes and leaf condition to explain differences in growth and gives a reasonable soil-water explanation.", "Uses actual growth evidence and a reasonable explanation linking soil and water; one supporting detail may be incomplete.", "Gives a conclusion supported by only one observation or a partly correct explanation of the soil-water relationship.", "Offers an attempted conclusion with little or no relevant evidence, or gives an inaccurate explanation."] },
      ],
      statedMaximum: 20,
      scoringNote: "5 criteria × 4 points = 20 points. A criterion with no assessable evidence is scored 0 (see the common scoring instructions).",
    },
  },
  {
    id: 'PT-02', title: "Little Weather Observer", type: 'performance', format: 'Performance task', totalPoints: 20,
    outcome: "I can use a thermometer, rain gauge, and wind vane to measure or observe the day's weather and record the results correctly.",
    objectiveIds: ["OBJ-04"], cognitiveLevels: null, status: 'summative', route: 'PT', week: null,
    appendixIds: ['APP-PT-02', 'APP-PT-02-RUBRIC', 'APP-PT-02-NOTES'],
    rubric: {
      title: "PT-02 Little Weather Observer",
      levels: [{"label": "Excellent", "points": 4}, {"label": "Proficient", "points": 3}, {"label": "Developing", "points": 2}, {"label": "Beginning", "points": 1}],
      criteria: [
        { name: "Preparation and safe handling", descriptors: ["Checks the placement and orientation of all 3 instruments, handles equipment safely, and follows observation procedures.", "Checks the main conditions for all 3 instruments and handles them safely with minor reminders.", "Checks only some conditions and needs repeated assistance to use the equipment safely and correctly.", "Attempts to prepare the equipment but requires continuous guidance for basic setup or safe handling."] },
        { name: "Thermometer use", descriptors: ["Waits for a settled reading, reads at eye level where applicable, and correctly identifies the air temperature.", "Uses the correct thermometer procedure with a minor reminder and obtains a usable reading.", "Obtains a reading only after repeated guidance about placement, settling or scale reading.", "Attempts to use the thermometer but cannot obtain a usable reading despite guidance."] },
        { name: "Rain gauge use", descriptors: ["Reads the calibrated scale at eye level where applicable, identifies the collection period, and correctly determines collected rainfall (including zero if applicable).", "Uses the rain gauge correctly with a minor reminder and obtains a usable reading for the collection period.", "Needs repeated guidance to read the scale or understand the collection period.", "Attempts to use the gauge but does not obtain a usable rainfall measurement despite guidance."] },
        { name: "Wind vane use", descriptors: ["Checks direction labels and correctly identifies the direction FROM which the wind blows, or recognizes calm conditions.", "Correctly determines the source direction or calm conditions with a minor reminder.", "Needs repeated guidance to interpret compass directions or the meaning of the vane arrow.", "Attempts the observation but cannot determine the source direction or recognize calm conditions despite guidance."] },
        { name: "Weather recording and report", descriptors: ["Records all 3 observations accurately with correct units/direction, date and time; the weather sentence matches the readings.", "Records the 3 characteristics with no more than 1 recording error; provides date/time and a generally consistent weather sentence.", "Records the observations with 2 errors or significant omissions, or gives an incomplete or inconsistent weather sentence.", "Attempts the log but all 3 measurement entries are invalid or missing, with little usable weather information."] },
      ],
      statedMaximum: 20,
      scoringNote: "5 criteria × 4 points = 20 points. A criterion with no assessable evidence is scored 0 (see the common scoring instructions).",
    },
  },
  {
    id: 'PT-03', title: "Tracking Shadows Throughout the Day", type: 'performance', format: 'Performance task', totalPoints: 20,
    outcome: "I can measure changes in the length and direction of a stick's shadow and use my observations to explain why the Sun appears to move across the sky.",
    objectiveIds: ["OBJ-07"], cognitiveLevels: null, status: 'summative', route: 'PT', week: null,
    appendixIds: ['APP-PT-03', 'APP-PT-03-RUBRIC', 'APP-PT-03-NOTES'],
    rubric: {
      title: "PT-03 Tracking Shadows Throughout the Day",
      levels: [{"label": "Excellent", "points": 4}, {"label": "Proficient", "points": 3}, {"label": "Developing", "points": 2}, {"label": "Beginning", "points": 1}],
      criteria: [
        { name: "Setup and consistency", descriptors: ["Keeps the stick upright, in the same place and at the same height for all 3 observations; uses compass labels and follows safety directions.", "Uses a consistent setup and compass labels for all 3 observations with minor reminders.", "Participates but needs repeated help to maintain a consistent setup or correctly orient the base.", "Attempts the setup but does not maintain consistency or basic observation procedures despite guidance."] },
        { name: "Measuring shadow length", descriptors: ["Correctly measures from the base to the shadow tip using the ruler/tape at all 3 observation times.", "Uses the correct measurement method at least 2 of 3 times, with minor assistance.", "Demonstrates the correct method at only 1 observation or requires repeated guidance.", "Attempts measurement but cannot correctly measure the shadow length despite guidance."] },
        { name: "Observing shadow direction", descriptors: ["Uses the compass marks to accurately determine the shadow direction at all 3 observation times.", "Correctly determines shadow direction at least 2 of 3 times, with minor assistance.", "Correctly determines the direction at only 1 observation or needs repeated help to interpret compass marks.", "Attempts direction observations but cannot correctly determine shadow direction despite guidance."] },
        { name: "Recording and illustrating observations", descriptors: ["Records all 3 times, lengths with units, and directions accurately; all 3 sketches match the observations and have labels.", "Completes the 3 observation records and sketches, with only minor omissions or inconsistencies.", "Records or illustrates only 1–2 observations completely, or several details are missing.", "Provides a very incomplete attempted record or sketches that do not represent the observations."] },
        { name: "Interpretation and scientific explanation", descriptors: ["Describes both length and direction changes using evidence from at least 2 of the 3 observations; explains that the shadow points away from the light and that Earth's rotation causes the Sun's apparent daily movement.", "Describes the main shadow changes using evidence consistent with at least 2 observations and explains the apparent movement, either as Earth's rotation or as the Sun appearing to move from east to west so that the shadow points the opposite way; a supporting detail may be incomplete.", "Describes part of the pattern or uses only one observation, or gives an incomplete explanation of the apparent motion.", "Attempts an explanation but gives little relevant evidence and misses the scientific reason for the Sun’s apparent motion."] },
      ],
      statedMaximum: 20,
      scoringNote: "5 criteria × 4 points = 20 points. A criterion with no assessable evidence is scored 0 (see the common scoring instructions).",
    },
  },
];

export const performanceTaskFiles: AppendixFile[] = [
  { id: 'APP-PT-01', entryIds: ['PT-01'], title: "Performance Task 1: Soil and Plant Growth Investigation (task instructions and observation sheets)", type: 'Performance Task', path: 'documents/PT-01_task.pdf', version: 'Final' },
  { id: 'APP-PT-01-RUBRIC', entryIds: ['PT-01'], title: "Performance Task 1: Soil and Plant Growth Investigation (analytic rubric)", type: 'Analytic Rubric', path: 'documents/PT-01_rubric.pdf', version: 'Final' },
  { id: 'APP-PT-01-NOTES', entryIds: ['PT-01'], title: "Performance Task 1: Soil and Plant Growth Investigation (teacher’s notes)", type: 'Answer Key', path: 'documents/PT-01_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-PT-02', entryIds: ['PT-02'], title: "Performance Task 2: Little Weather Observer (task instructions and observation sheets)", type: 'Performance Task', path: 'documents/PT-02_task.pdf', version: 'Final' },
  { id: 'APP-PT-02-RUBRIC', entryIds: ['PT-02'], title: "Performance Task 2: Little Weather Observer (analytic rubric)", type: 'Analytic Rubric', path: 'documents/PT-02_rubric.pdf', version: 'Final' },
  { id: 'APP-PT-02-NOTES', entryIds: ['PT-02'], title: "Performance Task 2: Little Weather Observer (teacher’s notes)", type: 'Answer Key', path: 'documents/PT-02_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-PT-03', entryIds: ['PT-03'], title: "Performance Task 3: Tracking Shadows Throughout the Day (task instructions and observation sheets)", type: 'Performance Task', path: 'documents/PT-03_task.pdf', version: 'Final' },
  { id: 'APP-PT-03-RUBRIC', entryIds: ['PT-03'], title: "Performance Task 3: Tracking Shadows Throughout the Day (analytic rubric)", type: 'Analytic Rubric', path: 'documents/PT-03_rubric.pdf', version: 'Final' },
  { id: 'APP-PT-03-NOTES', entryIds: ['PT-03'], title: "Performance Task 3: Tracking Shadows Throughout the Day (teacher’s notes)", type: 'Answer Key', path: 'documents/PT-03_teacher-notes.pdf', version: 'Final' },
];
