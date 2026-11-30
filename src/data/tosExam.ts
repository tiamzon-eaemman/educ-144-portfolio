import type { Exam, Tos } from './types';

/**
 * Final TOS and final mock exam.
 *
 * Transcribe the APPROVED final versions exactly. Do not correct wording here —
 * the /checks/ page (development only) reports count and item-number mismatches
 * so they can be raised for approval instead.
 *
 * TOS: `levels` = the exact column headings of your TOS (e.g. the cognitive levels you used).
 *      Each row lists the item numbers per level, e.g. items: { Remembering: [1, 2], Applying: [14] }.
 * Exam: sections in order; items keep their final numbering, wording and choices.
 */

export const tos: Tos = {
  id: 'TOS-01',
  title: 'Table of Specifications (final)',
  version: null,
  levels: [],
  rows: [],
  appendixId: 'APP-TOS-01',
};

export const exam: Exam = {
  id: 'ME-01',
  title: 'Mock Exam (final)',
  version: null,
  generalDirections: null,
  sections: [],
  appendixId: 'APP-ME-01',
  keyAppendixId: 'APP-ME-01-KEY',
};

export const examItems = () => exam.sections.flatMap((s) => s.items);
export const itemAnchor = (n: number) => `item-${n}`;
export const tosRowAnchor = (objectiveId: string) => `tos-${objectiveId.toLowerCase()}`;
