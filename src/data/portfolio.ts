import type { Portfolio } from './types';

/**
 * Portfolio metadata — single source of truth for the header, TAP header and footer.
 * Every `null` renders as a visible "Pending" marker. Fill from Assignment 2 (Part 3)
 * and the final mock exam only. Do not guess.
 */
export const portfolio: Portfolio = {
  title: 'Assessment Portfolio',
  studentName: null,
  showStudentName: false,
  // The project folder is named "EDUC-144"; confirm the official course code/title before filling this.
  course: null,
  instructor: null,
  subject: null,
  gradeLevel: null,
  keyStage: null,
  // Copy the exact group label from src/data/policy.ts (Table 9 or Table 10) once subject/grade are verified.
  weightGroup: null,
  schoolYear: null,
  term: null,
  termDates: null,
  curriculumSource: null,
};
