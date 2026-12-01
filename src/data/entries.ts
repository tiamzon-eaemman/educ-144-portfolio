import type { Entry, EntryType } from './types';
import { exitTickets } from './exitTickets';

/**
 * Assessment entries (quizzes, assignments, exercises, exit tickets, performance tasks).
 *
 * Structured metadata lives here. The entry's own words live in Markdown files:
 *   src/writing/entries/<id-lowercase>/material.md    directions + all items / task (exact final wording)
 *   src/writing/entries/<id-lowercase>/key.md         answer key / scoring guide / expected response
 *   src/writing/entries/<id-lowercase>/rationale.md   why this method fits the outcome & cognitive level
 *   src/writing/entries/<id-lowercase>/reflection.md  strength, feedback received, revision (see template)
 *
 * The IDs below are STRUCTURAL PLACEHOLDERS — rename/replace with your actual entries.
 * IDs are examples, not mandated counts.
 */
export const entries: Entry[] = [
  {
    id: 'Q-01',
    title: 'Online Quiz (Google Form)',
    type: 'quiz',
    format: 'Online quiz · Google Form',
    totalPoints: 10,
    formUrl: 'https://forms.gle/RyojVGLFKYc18adY8',
    // Quizzes are formative only (TOS worksheet, Part 3). Items → objectives:
    // 3 & 7 → OBJ-03 · 4 & 6 → OBJ-05 · 1, 2 & 8 → OBJ-09 · 5 → OBJ-10 · 9 & 10 → OBJ-11
    objectiveIds: ['OBJ-03', 'OBJ-05', 'OBJ-09', 'OBJ-10', 'OBJ-11'],
    cognitiveLevels: null,
    status: 'formative',
    week: null,
    appendixIds: ['APP-Q-01', 'APP-Q-01-KEY'],
  },
  {
    id: 'Q-02',
    title: 'Quiz Sheet',
    type: 'quiz',
    format: 'Paper quiz sheet',
    totalPoints: 15,
    // Items → objectives: 4 & 5 → OBJ-03 · 6 & 7 → OBJ-05 · 11 (essay) → OBJ-07 · 1–3 → OBJ-09 · 9 → OBJ-10 · 8 & 10 → OBJ-11
    objectiveIds: ['OBJ-03', 'OBJ-05', 'OBJ-07', 'OBJ-09', 'OBJ-10', 'OBJ-11'],
    cognitiveLevels: null,
    status: 'formative',
    week: null,
    appendixIds: ['APP-Q-02', 'APP-Q-02-KEY'],
  },
  {
    id: 'AS-01',
    title: 'Assignment 1',
    type: 'assignment',
    // TOS worksheet Part 3 routes Objectives 6 and 8 to Written/Oral Works.
    objectiveIds: ['OBJ-06', 'OBJ-08'],
    cognitiveLevels: null,
    status: 'summative',
    route: 'WW',
    week: null,
    appendixIds: ['APP-AS-01'],
    placeholder: true,
  },
  {
    id: 'EXR-01',
    title: 'Exercise Worksheet',
    type: 'exercise',
    format: 'Paper exercise worksheet',
    totalPoints: 20,
    // Graded Written Work (confirmed by the author). Items → objectives:
    // Part I A (1–5) → OBJ-03 · Part I B (6–10) → OBJ-09 · Problems 1–2 (weather log) → OBJ-05 · Problem 3 (shadow lengths) → OBJ-10
    objectiveIds: ['OBJ-03', 'OBJ-05', 'OBJ-09', 'OBJ-10'],
    cognitiveLevels: null,
    status: 'summative',
    route: 'WW',
    week: null,
    appendixIds: ['APP-EXR-01', 'APP-EXR-01-KEY'],
  },
  {
    id: 'PT-01',
    title: 'Performance Task 1',
    type: 'performance',
    // TOS worksheet Part 3 routes Objectives 1, 2, 4 and 7 to Product/Performance Tasks.
    objectiveIds: ['OBJ-01', 'OBJ-02', 'OBJ-04', 'OBJ-07'],
    cognitiveLevels: null,
    status: 'summative',
    route: 'PT',
    week: null,
    appendixIds: ['APP-PT-01', 'APP-PT-01-RUBRIC'],
    // Replace with the approved analytic rubric (see README → "Adding the rubric").
    rubric: null,
    placeholder: true,
  },
];

entries.push(...exitTickets);

export const entryById = (id: string) => entries.find((e) => e.id === id);
export const entriesOfType = (...types: EntryType[]) => entries.filter((e) => types.includes(e.type));
export const slug = (id: string) => id.toLowerCase();

export const typeLabel: Record<EntryType, string> = {
  quiz: 'Quiz',
  assignment: 'Assignment',
  exercise: 'Exercise',
  'exit-ticket': 'Exit Ticket',
  performance: 'Performance Task',
};

export const typeSection: Record<EntryType, { label: string; path: string }> = {
  quiz: { label: 'Quizzes', path: 'quizzes/' },
  assignment: { label: 'Assignments & Exercises', path: 'assignments/' },
  exercise: { label: 'Assignments & Exercises', path: 'assignments/' },
  'exit-ticket': { label: 'Exit Tickets', path: 'exit-tickets/' },
  performance: { label: 'Performance Task', path: 'performance/' },
};
