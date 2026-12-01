import type { Entry, EntryType } from './types';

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
    title: 'Quiz 1',
    type: 'quiz',
    // Per the TOS worksheet (Part 3), quizzes are formative only. Link the objective(s) once supplied.
    objectiveIds: [],
    cognitiveLevels: null,
    status: 'formative',
    week: null,
    appendixIds: ['APP-Q-01'],
    placeholder: true,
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
    title: 'Exercise 1',
    type: 'exercise',
    objectiveIds: [],
    cognitiveLevels: null,
    status: 'formative',
    week: null,
    appendixIds: ['APP-EXR-01'],
    placeholder: true,
  },
  {
    id: 'ET-01',
    title: 'Exit Ticket 1',
    type: 'exit-ticket',
    objectiveIds: [],
    cognitiveLevels: null,
    status: 'formative',
    week: null,
    estimatedTime: null,
    appendixIds: ['APP-ET-01'],
    // Replace with the decision table tailored to this ticket's actual items.
    decisions: null,
    placeholder: true,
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
