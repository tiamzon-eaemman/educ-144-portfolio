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
];

export const assignmentFiles: AppendixFile[] = [
  { id: 'APP-AS-01', entryIds: ['AS-01'], title: "Assignment 1: How Soil Affects Plant Growth (pupil worksheet)", type: 'Assignment', path: 'documents/AS-01_handout.pdf', version: 'Final' },
  { id: 'APP-AS-01-NOTES', entryIds: ['AS-01'], title: "Assignment 1: teacher’s notes and scoring guide", type: 'Answer Key', path: 'documents/AS-01_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-AS-02', entryIds: ['AS-02'], title: "Assignment 2: Describing the Sun (pupil worksheet)", type: 'Assignment', path: 'documents/AS-02_handout.pdf', version: 'Final' },
  { id: 'APP-AS-02-NOTES', entryIds: ['AS-02'], title: "Assignment 2: teacher’s notes and scoring guide", type: 'Answer Key', path: 'documents/AS-02_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-AS-03', entryIds: ['AS-03'], title: "Assignment 3: The Importance of the Sun to Living Things (pupil worksheet)", type: 'Assignment', path: 'documents/AS-03_handout.pdf', version: 'Final' },
  { id: 'APP-AS-03-NOTES', entryIds: ['AS-03'], title: "Assignment 3: teacher’s notes and scoring guide", type: 'Answer Key', path: 'documents/AS-03_teacher-notes.pdf', version: 'Final' },
];
