/**
 * Shared data model for the portfolio.
 *
 * Convention: a value of `null` means "not yet supplied / not yet verified".
 * Every component renders `null` as a visible "Pending" marker, and the
 * development-only /checks/ page lists every pending value. Never replace a
 * `null` with a guess — only with supplied or verified information.
 */

export type Text = string | null;

/** Official DO 015, s. 2026 summative components (Table 2, Encl. p. 6). */
export type Route = 'WW' | 'PT' | 'EX';

export type EntryType = 'quiz' | 'assignment' | 'exercise' | 'exit-ticket' | 'performance';

export interface Source {
  id: string;
  title: string;
  url: string;
  /** Exact section / table / page used. */
  section: string;
  note?: string;
}

export interface WeightRow {
  group: string;
  WW: number | null;
  PT: number | null;
  EX: number | null;
}

export interface Portfolio {
  title: string;
  studentName: Text;
  /** Only show the name publicly if the student approved it. */
  showStudentName: boolean;
  course: Text;
  instructor: Text;
  subject: Text;
  gradeLevel: Text;
  /** 'KS2' | 'KS3' | 'KS4' — determines which DO 015 weights table applies. */
  keyStage: 'KS2' | 'KS3' | 'KS4' | null;
  /** Exact group label from DO 015 Table 9 or Table 10 (see src/data/policy.ts). */
  weightGroup: Text;
  schoolYear: Text;
  term: Text;
  termDates: Text;
  /** Source of the competency list (e.g. curriculum guide title + page). */
  curriculumSource: Text;
}

export interface Competency {
  id: string;
  /** Official competency code (e.g. from the curriculum guide). */
  code: Text;
  text: Text;
  week: Text;
  /** Teaching order within the term (1, 2, 3 ...). */
  sequence: number;
  source: Text;
  placeholder?: boolean;
}

export interface Objective {
  id: string;
  competencyId: string;
  text: Text;
  cognitiveLevel: Text;
  placeholder?: boolean;
}

export interface TapRow {
  objectiveId: string;
  week: Text;
  /** Entry IDs of ungraded formative tasks. */
  formativeEntryIds: string[];
  route: Route | null;
  /** Entry IDs (or 'TOS-01' / 'ME-01') of summative evidence. */
  summativeEntryIds: string[];
  /** Exact rule citation in the same style as Assignment 2, Part 3. */
  rule: Text;
  rationale: Text;
  /** Required when an objective is NOT assessed in EX — say where it is assessed instead. */
  exNote?: Text;
}

export interface DecisionRow {
  evidence: string;
  action: 'Reteach' | 'Regroup' | 'Move on' | string;
  next: string;
}

export interface RubricLevel {
  label: string;
  points: number;
}

export interface RubricCriterion {
  name: string;
  /** Optional weight multiplier (default 1). */
  weight?: number;
  /** One observable descriptor per level, in the same order as `levels`. */
  descriptors: string[];
}

export interface Rubric {
  title: string;
  levels: RubricLevel[];
  criteria: RubricCriterion[];
  /** Maximum total stated in the approved scoring guide (used for a consistency check). */
  statedMaximum: number | null;
  scoringNote?: string;
}

export interface Entry {
  id: string;
  title: string;
  type: EntryType;
  objectiveIds: string[];
  cognitiveLevels: Text;
  /** Formative tasks are always Ungraded (DO 015, s. 2026, ¶15). */
  status: 'formative' | 'summative';
  route?: Route | null;
  week: Text;
  estimatedTime?: Text;
  appendixIds: string[];
  /** Exit tickets only: tailored decision table. */
  decisions?: DecisionRow[] | null;
  /** The entry's own learning outcome, as worded on the material (shown first on the page). */
  outcome?: string | string[];
  /** Online quizzes: public link to the live form. */
  formUrl?: string;
  /** Short label for the format, e.g. "Online quiz (Google Form)". */
  format?: string;
  /** Total score as printed on the material. */
  totalPoints?: number;
  /** Performance task only: approved analytic rubric. */
  rubric?: Rubric | null;
  placeholder?: boolean;
}

export interface AppendixFile {
  id: string;
  entryIds: string[];
  title: string;
  type: string;
  /** Path under /public, e.g. 'documents/Q-01_quiz_v2.pdf'. null = not yet supplied. */
  path: string | null;
  version: Text;
  placeholder?: boolean;
}

/** One test-type line inside a TOS objective row, exactly as in the approved TOS. */
export interface TosPart {
  type: string;
  items: number;
  points: number;
  band: 'LOTS' | 'HOTS';
  /** Item-number label as printed, e.g. "I. 4–8". */
  label: string;
  /** The individual item numbers that label covers (used for links and checks). */
  itemNos: number[];
}

export interface TosRow {
  objectiveId: string;
  topic: string;
  hours: string;
  pct: string;
  /** Computation as printed, e.g. "40(0.2857) = 11.43". */
  computation: string;
  items: number;
  /** Cognitive level as printed in the TOS "Part 2 level" column. */
  level: string;
  parts: TosPart[];
}

export interface Tos {
  id: string;
  title: string;
  version: Text;
  unit: string;
  rows: TosRow[];
  /** Totals row as printed. */
  totals: { hours: string; pct: string; items: number; types: string; points: number; bands: string };
  notes: string[];
  appendixId: string;
}

export interface ExamItem {
  n: number;
  /** Exact final wording. HTML allowed. */
  stem: string;
  choices?: string[];
  /** Exact answer from the approved answer key. */
  answer: string;
  /** HTML shown before this item (e.g. a shared choice box). */
  before?: string;
}

export interface ExamSection {
  id: string;
  title: string;
  directions: string;
  items: ExamItem[];
  /** HTML shown after the items (e.g. Column B of a matching test). */
  after?: string;
}

export interface Exam {
  id: string;
  title: string;
  heading: string[];
  version: Text;
  generalDirections: Text;
  sections: ExamSection[];
  keyNotes: string[];
  appendixId: string;
  keyAppendixId: string;
}
