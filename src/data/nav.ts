/** Single definition of the site's sections — used by the navbar, mobile menu, footer and home cards. */
export interface NavItem {
  key: string;
  label: string;
  path: string;
  icon: string;
  tone: 'terracotta' | 'sage' | 'earth' | 'charcoal';
  blurb: string;
  cta: string;
}

export const sections: Record<string, NavItem> = {
  home: { key: 'home', label: 'Introduction', path: '', icon: 'user', tone: 'charcoal', blurb: 'My journey, teaching philosophy and the scope of this portfolio.', cta: 'Read introduction' },
  tap: { key: 'tap', label: 'Term Assessment Plan', path: 'tap/', icon: 'map', tone: 'terracotta', blurb: 'Every competency for the term in teaching order, each linked to its assessment.', cta: 'Open the plan' },
  quizzes: { key: 'quizzes', label: 'Quizzes', path: 'quizzes/', icon: 'quiz', tone: 'terracotta', blurb: 'Complete quizzes with keys, alignment rationale and revisions.', cta: 'View quizzes' },
  assignments: { key: 'assignments', label: 'Assignments & Exercises', path: 'assignments/', icon: 'pencil', tone: 'sage', blurb: 'Graded written tasks and ungraded practice, with criteria and keys.', cta: 'View tasks' },
  'exit-tickets': { key: 'exit-tickets', label: 'Exit Tickets', path: 'exit-tickets/', icon: 'ticket', tone: 'earth', blurb: 'Quick checks with a plan to reteach, regroup or move on.', cta: 'View tickets' },
  performance: { key: 'performance', label: 'Performance Task', path: 'performance/', icon: 'target', tone: 'sage', blurb: 'An authentic task scored with a complete analytic rubric.', cta: 'View task' },
  tos: { key: 'tos', label: 'Table of Specifications', path: 'tos/', icon: 'grid', tone: 'earth', blurb: 'The final exam blueprint: objectives, cognitive levels and item numbers.', cta: 'View TOS' },
  'mock-exam': { key: 'mock-exam', label: 'Mock Exam', path: 'mock-exam/', icon: 'exam', tone: 'charcoal', blurb: 'The final mock exam, each item mapped to the TOS.', cta: 'View exam' },
  appendix: { key: 'appendix', label: 'Appendix', path: 'appendix/', icon: 'folder', tone: 'terracotta', blurb: 'Every complete output, ready to view or download.', cta: 'Browse files' },
  'ai-use': { key: 'ai-use', label: 'AI Use Note', path: 'ai-use/', icon: 'sparkle', tone: 'sage', blurb: 'An honest disclosure of AI use, plus references.', cta: 'Read note' },
};

export const navGroups: { label: string; keys: string[] }[] = [
  { label: 'Assessments', keys: ['quizzes', 'assignments', 'exit-tickets', 'performance'] },
  { label: 'TOS & Exam', keys: ['tos', 'mock-exam'] },
];
