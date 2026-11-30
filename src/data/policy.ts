import type { Source, WeightRow } from './types';

/**
 * VERIFIED policy values.
 * Transcribed from the official scanned PDFs downloaded from deped.gov.ph on 2026-11-30.
 * Page numbers refer to the printed page number of the Enclosure (not the PDF page index).
 */

export const DO015_URL =
  'https://www.deped.gov.ph/2026/06/04/june-4-2026-do-015-s-2026-revised-guidelines-on-classroom-assessment-grading-system-and-awards-and-recognition-for-the-k-to-12-basic-education-program/';
export const DO015_PDF = 'https://www.deped.gov.ph/wp-content/uploads/DO_s2026_015r.pdf';
export const DO009_URL =
  'https://www.deped.gov.ph/2026/04/16/april-16-2026-do-009-s-2026-guidelines-on-the-implementation-of-the-three-term-school-calendar-in-basic-education/';
export const DO009_PDF = 'https://www.deped.gov.ph/wp-content/uploads/DO_s2026_009r.pdf';

export const componentNames = {
  WW: 'Written/Oral Works',
  PT: 'Product/Performance Tasks',
  EX: 'Examinations (Summative Tests and Term Examination)',
} as const;

export const componentDescriptions = {
  WW: 'Tasks that require learners to demonstrate understanding through written and spoken responses (e.g., essays, journals, written reports, structured presentations); cover a range of cognitive processes and serve as foundational tasks that scaffold and contribute to PTs.',
  PT: 'Tasks that measure learners’ ability to apply knowledge and skills in authentic contexts (e.g., projects, portfolios, investigations, culminating presentations); emphasize integration of concepts and higher-order thinking.',
  EX: 'Assessments administered at key points within the term, namely Summative Tests (STs) and the Term Examination (TE), with coverage distributed progressively; not to be used as the sole basis for determining learner achievement.',
} as const;

/** DO 015, s. 2026, Table 9 (Encl. p. 11) — KS2 to KS3. */
export const weightsKS2KS3: WeightRow[] = [
  {
    group:
      'English, Filipino, Mathematics, Science, Araling Panlipunan (AP), Good Manners and Right Conduct (GMRC) / Values Education (VE)',
    WW: 20,
    PT: 50,
    EX: 30,
  },
  {
    group:
      'Edukasyong Pantahanan at Pangkabuhayan (EPP) / Technology and Livelihood Education (TLE), and Music, Arts, Physical Education, and Health (MAPEH)',
    WW: 20,
    PT: 60,
    EX: 20,
  },
];

/** DO 015, s. 2026, Table 10 (Encl. p. 12) — KS4. */
export const weightsKS4: WeightRow[] = [
  { group: 'SHS Core Subjects, Other SHS Academic Electives', WW: 20, PT: 50, EX: 30 },
  { group: 'SHS Field Exposure, Arts Apprenticeship, Creative Production and Innovation', WW: 15, PT: 70, EX: 15 },
  { group: 'SHS Arts, Sports, and Health and Wellness Electives', WW: 20, PT: 60, EX: 20 },
  { group: 'SHS Research Electives and Design and Innovation', WW: 40, PT: 60, EX: null },
  { group: 'SHS TechPro Electives', WW: 15, PT: 65, EX: 20 },
  { group: 'SHS Work Immersion', WW: 20, PT: 80, EX: null },
];

/** DO 015, s. 2026, Table 4 (Encl. p. 8) — number of Term Examination items. */
export const teItems: Record<string, string> = {
  KS2: '40 items (Grades 4–6)',
  KS3: '50 items (Grades 7–10)',
  KS4: '60 items (Grades 11–12)',
};

export const sources: Source[] = [
  {
    id: 'do015-p5',
    title: 'DO 015, s. 2026 — Revised Guidelines on Classroom Assessment, Grading System, and Awards and Recognition for the K to 12 Basic Education Program',
    url: DO015_PDF,
    section: 'Encl. ¶15, p. 5',
    note: '“Formative assessment shall be used to monitor learning progress but shall not be used for grade computation.”',
  },
  {
    id: 'do015-p6',
    title: 'DO 015, s. 2026',
    url: DO015_PDF,
    section: 'Encl. ¶19 and Table 2 (Types of Summative Assessment), p. 6',
    note: 'Defines WWs, PTs and EXs.',
  },
  {
    id: 'do015-p7',
    title: 'DO 015, s. 2026',
    url: DO015_PDF,
    section: 'Encl. ¶24–26 and Table 3 (Recommended Number of Summative Assessments), p. 7',
    note: 'Grades 4–12: 3–5 WWs, 2–3 PTs, 2 STs and 1 TE per learning area per term (flexible guidance). STs and TE are teacher-made, competency-aligned and based on lessons actually covered.',
  },
  {
    id: 'do015-p8',
    title: 'DO 015, s. 2026',
    url: DO015_PDF,
    section: 'Encl. ¶27 and Table 4 (Term Examination Provision per Key Stage), p. 8',
    note: 'TE guided by the teacher’s Table of Specifications (TOS).',
  },
  {
    id: 'do015-p9',
    title: 'DO 015, s. 2026',
    url: DO015_PDF,
    section: 'Encl. ¶31–38, Table 5 and Table 6 (AI use), pp. 8–10',
  },
  {
    id: 'do015-p11',
    title: 'DO 015, s. 2026',
    url: DO015_PDF,
    section: 'Encl. ¶44 and Table 9 (Weight of the Components for Each Learning Area in KS2 to KS3), p. 11',
  },
  {
    id: 'do015-p12',
    title: 'DO 015, s. 2026',
    url: DO015_PDF,
    section: 'Encl. ¶45–49 and Table 10 (Weight of the Components for Each Learning Area in KS4), p. 12',
    note: 'Within EXs: ST1 30%, ST2 30%, TE 40% (¶45). SHS Grade 12 in SY 2026–2027 follows DO 8, s. 2015 weights (¶49).',
  },
  {
    id: 'do009-p3',
    title: 'DO 009, s. 2026 — Guidelines on the Implementation of the Three-Term School Calendar in Basic Education',
    url: DO009_PDF,
    section: 'Encl. ¶10–13 and Figures 1–2, p. 3',
    note: 'Three terms, each with an Instructional Block of about 61–62 days plus an End-of-Term Block; Term 1 also has a 4–5 day Opening Block.',
  },
];

export const sourceById = (id: string) => sources.find((s) => s.id === id);
