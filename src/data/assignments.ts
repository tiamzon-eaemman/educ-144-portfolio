import type { AppendixFile, Entry } from './types';

/** Assignments AS-01 to AS-03 (graded Written/Oral Works), from the author's Science 4 – Assignments document. */
export const assignments: Entry[] = [
  {
    id: 'AS-01', title: "How Soil Affects Plant Growth", type: 'assignment', format: "Written work · 15–20 minutes", totalPoints: 10,
    outcome: "I can compare plant growth in different types of soil and explain how soil may affect the way plants grow.",
    // Supplementary WW for Objective 2; its primary route stays PT (TOS Part 3, Rule 5).
    objectiveIds: ['OBJ-02'], cognitiveLevels: null, status: 'summative', route: 'WW', week: null,
    appendixIds: ['APP-AS-01', 'APP-AS-01-NOTES'],
  },
  {
    id: 'AS-02', title: "Describing the Sun", type: 'assignment', format: "Written work · 15–20 minutes", totalPoints: 10,
    outcome: "I can describe what the Sun is made of, compare its size with Earth, and explain the energy it gives us.",
    objectiveIds: ['OBJ-06'], cognitiveLevels: null, status: 'summative', route: 'WW', week: null,
    appendixIds: ['APP-AS-02', 'APP-AS-02-NOTES'],
  },
  {
    id: 'AS-03', title: "The Importance of the Sun to Living Things", type: 'assignment', format: "Written work · 15–20 minutes", totalPoints: 10,
    outcome: "I can use a trustworthy reference to explain at least two ways the Sun helps living things survive.",
    objectiveIds: ['OBJ-08'], cognitiveLevels: null, status: 'summative', route: 'WW', week: null,
    appendixIds: ['APP-AS-03', 'APP-AS-03-NOTES'],
  },
  {
    id: 'AS-04', title: "Water for Living Things", type: 'assignment', format: "Written work · 15 minutes", totalPoints: 10,
    outcome: "I can explain why water is important to plants and animals and how we can help meet their need for water.",
    objectiveIds: ['OBJ-W1'], cognitiveLevels: "Understanding (LOTS)", status: 'summative', route: 'WW', week: "4",
    appendixIds: ['APP-AS-04', 'APP-AS-04-NOTES'],
  },
  {
    id: 'AS-05', title: "Energy in My Surroundings", type: 'assignment', format: "Written work · 15–20 minutes", totalPoints: 10,
    outcome: "I can record sources of light, sound and heat energy that I observe and explain how people use them.",
    objectiveIds: ['OBJ-E2'], cognitiveLevels: "Applying (LOTS)", status: 'summative', route: 'WW', week: "2",
    appendixIds: ['APP-AS-05', 'APP-AS-05-NOTES'],
  },
];

export const assignmentFiles: AppendixFile[] = [
  { id: 'APP-AS-01', entryIds: ['AS-01'], title: "Assignment 1: How Soil Affects Plant Growth (pupil worksheet)", type: 'Assignment', path: 'documents/AS-01_handout.pdf', version: 'Final' },
  { id: 'APP-AS-01-NOTES', entryIds: ['AS-01'], title: "Assignment 1: teacher’s notes and scoring guide", type: 'Answer Key', path: 'documents/AS-01_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-AS-02', entryIds: ['AS-02'], title: "Assignment 2: Describing the Sun (pupil worksheet)", type: 'Assignment', path: 'documents/AS-02_handout.pdf', version: 'Final' },
  { id: 'APP-AS-02-NOTES', entryIds: ['AS-02'], title: "Assignment 2: teacher’s notes and scoring guide", type: 'Answer Key', path: 'documents/AS-02_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-AS-03', entryIds: ['AS-03'], title: "Assignment 3: The Importance of the Sun to Living Things (pupil worksheet)", type: 'Assignment', path: 'documents/AS-03_handout.pdf', version: 'Final' },
  { id: 'APP-AS-03-NOTES', entryIds: ['AS-03'], title: "Assignment 3: teacher’s notes and scoring guide", type: 'Answer Key', path: 'documents/AS-03_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-AS-04', entryIds: ['AS-04'], title: "Assignment 4: Water for Living Things (pupil worksheet)", type: 'Assignment', path: 'documents/AS-04_handout.pdf', version: 'Final' },
  { id: 'APP-AS-04-NOTES', entryIds: ['AS-04'], title: "Assignment 4: teacher’s notes and scoring guide", type: 'Answer Key', path: 'documents/AS-04_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-AS-05', entryIds: ['AS-05'], title: "Assignment 5: Energy in My Surroundings (pupil worksheet)", type: 'Assignment', path: 'documents/AS-05_handout.pdf', version: 'Final' },
  { id: 'APP-AS-05-NOTES', entryIds: ['AS-05'], title: "Assignment 5: teacher’s notes and scoring guide", type: 'Answer Key', path: 'documents/AS-05_teacher-notes.pdf', version: 'Final' },
];
