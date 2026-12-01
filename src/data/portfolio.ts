import type { Portfolio } from './types';

/**
 * Portfolio metadata — single source of truth for the header, TAP header and footer.
 * Subject, grade, key stage and term are taken from the approved TOS and mock exam final drafts.
 * Every `null` renders as a visible "Pending" marker. Do not guess.
 */
export const portfolio: Portfolio = {
  title: 'Assessment Portfolio',
  studentName: null,
  showStudentName: false,
  // The project folder is named "EDUC-144"; confirm the official course code/title before filling this.
  course: null,
  instructor: null,
  subject: 'Science',
  gradeLevel: 'Grade 4',
  keyStage: 'KS2',
  // Exact group label from DO 015, s. 2026, Table 9 (Science is in this group).
  weightGroup:
    'English, Filipino, Mathematics, Science, Araling Panlipunan (AP), Good Manners and Right Conduct (GMRC) / Values Education (VE)',
  schoolYear: null,
  // As written in the approved TOS and mock exam. See CONTENT_GAPS.md: "quarter" vs the three-term calendar.
  term: 'Fourth Quarter – Earth and Space',
  termDates: null,
  curriculumSource: '2023 MATATAG Science Curriculum Guide, Grade 4, Fourth Quarter – Earth and Space (as cited in the final TOS)',
};
