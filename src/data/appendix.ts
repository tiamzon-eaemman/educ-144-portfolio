import type { AppendixFile } from './types';

/**
 * Appendix index — every complete output.
 * Put approved, public-safe files (PII redacted) in public/documents/ and set `path`
 * to e.g. 'documents/Q-01_Quiz-1_final.pdf'. `path: null` renders as "File pending".
 */
export const appendix: AppendixFile[] = [
  { id: 'APP-Q-01', entryIds: ['Q-01'], title: 'Quiz 1 — complete quiz with answer key', type: 'Quiz', path: null, version: null, placeholder: true },
  { id: 'APP-AS-01', entryIds: ['AS-01'], title: 'Assignment 1 — task and scoring guide', type: 'Assignment', path: null, version: null, placeholder: true },
  { id: 'APP-EXR-01', entryIds: ['EXR-01'], title: 'Exercise 1 — task and answer key', type: 'Exercise', path: null, version: null, placeholder: true },
  { id: 'APP-ET-01', entryIds: ['ET-01'], title: 'Exit Ticket 1 — prompts and success indicators', type: 'Exit Ticket', path: null, version: null, placeholder: true },
  { id: 'APP-PT-01', entryIds: ['PT-01'], title: 'Performance Task 1 — learner instructions', type: 'Performance Task', path: null, version: null, placeholder: true },
  { id: 'APP-PT-01-RUBRIC', entryIds: ['PT-01'], title: 'Performance Task 1 — analytic rubric', type: 'Analytic Rubric', path: null, version: null, placeholder: true },
  { id: 'APP-TOS-01', entryIds: ['TOS-01'], title: 'Table of Specifications (with Parts 1–4 worksheet)', type: 'TOS', path: 'documents/TOS-01_table-of-specifications_final.pdf', version: 'Final draft' },
  { id: 'APP-ME-01', entryIds: ['ME-01'], title: 'Science 4 Mock Examination', type: 'Examination', path: 'documents/ME-01_mock-exam_final.pdf', version: 'Final draft' },
  { id: 'APP-ME-01-KEY', entryIds: ['ME-01'], title: 'Mock Exam answer key and scoring guide', type: 'Answer Key', path: 'documents/ME-01_answer-key_final.pdf', version: 'Final draft' },
  { id: 'APP-AI-01', entryIds: [], title: 'AI Use Note (course-prescribed format)', type: 'Disclosure', path: null, version: null },
];

export const appendixById = (id: string) => appendix.find((a) => a.id === id);
export const appendixAnchor = (id: string) => id.toLowerCase();
