import type { Text } from './types';

/**
 * AI Use Note (course AI Use Level 2).
 * Fields marked `null` must be written by the student. Only state what actually happened.
 */
export const aiUse: {
  courseRule: Text;
  rows: { field: string; value: Text }[];
} = {
  // Paste or summarize the course's actual AI Use Level 2 rule text and cite where it comes from.
  courseRule: null,
  rows: [
    {
      field: 'AI tool(s)',
      value:
        'Claude Code (Anthropic), using the Claude Opus 5.5 model, for building the website. Add any other tools you used for the portfolio content.',
    },
    {
      field: 'Actual purpose / task',
      value:
        'Building the portfolio website from my written implementation brief: project setup, page layout, navigation, styling, linking the data, and accessibility markup. Claude Code also read the scanned DO 015 and DO 009, s. 2026 PDFs so the weights, component names and page citations on the TAP page could be filled in.',
    },
    {
      field: 'Where AI influenced the work',
      value:
        'The site’s structure, code, visual design and navigation. The policy weights and citations it transcribed are listed with their page numbers so they can be checked. It did not write any assessment items, objectives, rubrics, reflections or the teaching philosophy.',
    },
    // The remaining fields describe the student's own work and checking. Do not pre-fill them.
    { field: 'What was my own work', value: null },
    { field: 'Verification and revisions I actually completed', value: null },
    { field: 'Limitations', value: null },
  ],
};
