import type { Competency, Objective, TapRow } from './types';

/**
 * Competencies, objectives and TAP rows.
 *
 * The records below are STRUCTURAL PLACEHOLDERS (placeholder: true) so the layout can be
 * reviewed. Replace them with the exact competencies, objectives and routing decisions
 * from Assignment 2, Part 3 — every competency of the selected term, in teaching order.
 * Remove all placeholder records before submission.
 *
 * Minimums (counted by unique objective ID): at least 2 objectives routed to WW and 2 to PT.
 */

export const competencies: Competency[] = [
  { id: 'C-01', code: null, text: null, week: null, sequence: 1, source: null, placeholder: true },
  { id: 'C-02', code: null, text: null, week: null, sequence: 2, source: null, placeholder: true },
];

export const objectives: Objective[] = [
  { id: 'OBJ-01', competencyId: 'C-01', text: null, cognitiveLevel: null, placeholder: true },
  { id: 'OBJ-02', competencyId: 'C-01', text: null, cognitiveLevel: null, placeholder: true },
  { id: 'OBJ-03', competencyId: 'C-02', text: null, cognitiveLevel: null, placeholder: true },
  { id: 'OBJ-04', competencyId: 'C-02', text: null, cognitiveLevel: null, placeholder: true },
];

export const tapRows: TapRow[] = [
  {
    objectiveId: 'OBJ-01',
    week: null,
    formativeEntryIds: ['ET-01'],
    route: null,
    summativeEntryIds: ['Q-01'],
    rule: null,
    rationale: null,
  },
  {
    objectiveId: 'OBJ-02',
    week: null,
    formativeEntryIds: ['EXR-01'],
    route: null,
    summativeEntryIds: ['AS-01'],
    rule: null,
    rationale: null,
  },
  {
    objectiveId: 'OBJ-03',
    week: null,
    formativeEntryIds: [],
    route: null,
    summativeEntryIds: ['PT-01'],
    rule: null,
    rationale: null,
  },
  {
    objectiveId: 'OBJ-04',
    week: null,
    formativeEntryIds: [],
    route: null,
    summativeEntryIds: ['TOS-01', 'ME-01'],
    rule: null,
    rationale: null,
  },
];

export const competencyById = (id: string) => competencies.find((c) => c.id === id);
export const objectiveById = (id: string) => objectives.find((o) => o.id === id);
export const rowsForObjective = (id: string) => tapRows.filter((r) => r.objectiveId === id);

/** Objectives grouped by competency, in teaching sequence. */
export function orderedTap() {
  return [...competencies]
    .sort((a, b) => a.sequence - b.sequence)
    .map((c) => ({
      competency: c,
      objectives: objectives
        .filter((o) => o.competencyId === c.id)
        .map((o) => ({ objective: o, row: tapRows.find((r) => r.objectiveId === o.id) })),
    }));
}

/** TAP anchor for an objective's row. */
export const tapAnchor = (objectiveId: string) => `row-${objectiveId.toLowerCase()}`;
