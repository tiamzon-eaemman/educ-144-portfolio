import type { AppendixFile } from './types';
import { exitTicketFiles } from './exitTickets';

/**
 * Appendix index — every complete output.
 * Put approved, public-safe files (PII redacted) in public/documents/ and set `path`
 * to e.g. 'documents/Q-01_Quiz-1_final.pdf'. `path: null` renders as "File pending".
 */
export const appendix: AppendixFile[] = [
  { id: 'APP-Q-01', entryIds: ['Q-01'], title: 'Online Quiz: quiz page and Google Form screenshots', type: 'Online quiz', path: 'documents/Q-01_online-quiz_google-form.pdf', version: 'Final' },
  { id: 'APP-Q-02', entryIds: ['Q-02'], title: 'Quiz Sheet', type: 'Quiz', path: 'documents/Q-02_quiz-sheet.pdf', version: 'Final' },
  { id: 'APP-Q-01-KEY', entryIds: ['Q-01'], title: 'Online Quiz: answer key', type: 'Answer Key', path: 'documents/Q-01_online-quiz_answer-key.pdf', version: 'Final' },
  { id: 'APP-Q-02-KEY', entryIds: ['Q-02'], title: 'Quiz Sheet: answer key', type: 'Answer Key', path: 'documents/Q-02_quiz-sheet_answer-key.pdf', version: 'Final' },
  { id: 'APP-AS-01', entryIds: ['AS-01'], title: 'Assignment 1 — task and scoring guide', type: 'Assignment', path: null, version: null, placeholder: true },
  { id: 'APP-EXR-01', entryIds: ['EXR-01'], title: 'Exercise Worksheet', type: 'Exercise', path: 'documents/EXR-01_exercise-worksheet.pdf', version: 'Final' },
  { id: 'APP-EXR-01-KEY', entryIds: ['EXR-01'], title: 'Exercise Worksheet: answer key', type: 'Answer Key', path: 'documents/EXR-01_exercise-worksheet_answer-key.pdf', version: 'Final' },
  { id: 'APP-PT-01', entryIds: ['PT-01'], title: 'Performance Task 1 — learner instructions', type: 'Performance Task', path: null, version: null, placeholder: true },
  { id: 'APP-PT-01-RUBRIC', entryIds: ['PT-01'], title: 'Performance Task 1 — analytic rubric', type: 'Analytic Rubric', path: null, version: null, placeholder: true },
  { id: 'APP-TOS-01', entryIds: ['TOS-01'], title: 'Table of Specifications (with Parts 1–4 worksheet)', type: 'TOS', path: 'documents/TOS-01_table-of-specifications_final.pdf', version: 'Final draft' },
  { id: 'APP-ME-01', entryIds: ['ME-01'], title: 'Science 4 Mock Examination', type: 'Examination', path: 'documents/ME-01_mock-exam_final.pdf', version: 'Final draft' },
  { id: 'APP-ME-01-KEY', entryIds: ['ME-01'], title: 'Mock Exam answer key and scoring guide', type: 'Answer Key', path: 'documents/ME-01_answer-key_final.pdf', version: 'Final draft' },
  { id: 'APP-AI-01', entryIds: [], title: 'AI Use Note (course-prescribed format)', type: 'Disclosure', path: null, version: null },
];

appendix.push(...exitTicketFiles);

export const appendixById = (id: string) => appendix.find((a) => a.id === id);
export const appendixAnchor = (id: string) => id.toLowerCase();
