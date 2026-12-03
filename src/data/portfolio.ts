import type { Portfolio } from './types';

/**
 * Portfolio metadata — single source of truth for the header, TAP header and footer.
 * Subject, grade, key stage and term are taken from the approved TOS and mock exam final drafts.
 * Every `null` renders as a visible "Pending" marker. Do not guess.
 */
export const portfolio: Portfolio = {
  title: 'Assessment Portfolio',
  studentName: 'Edgar Alan Emmanuel B. Tiamzon III',
  showStudentName: true,
  // Confirmed by the author.
  course: 'EDUC 144',
  instructor: null,
  subject: 'Science',
  gradeLevel: 'Grade 4',
  keyStage: 'KS2',
  // Exact group label from DO 015, s. 2026, Table 9 (Science is in this group).
  weightGroup:
    'English, Filipino, Mathematics, Science, Araling Panlipunan (AP), Good Manners and Right Conduct (GMRC) / Values Education (VE)',
  schoolYear: '2026–2027',
  // From the author's Term Assessment Plan (DO 009, s. 2026 three-term calendar).
  term: 'Third Term, SY 2026–2027',
  termDates: 'January 4 – April 8, 2027',
  curriculumSource: '2023 MATATAG Science Curriculum Guide, Grade 4; Grade 4 Science Three-Term Budget of Work (BOW), 2026',
};
