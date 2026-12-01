import { portfolio } from '../data/portfolio';
import { competencies, objectives, tapRows, objectiveById } from '../data/tap';
import { entries, entryById, slug } from '../data/entries';
import { appendix, appendixById } from '../data/appendix';
import { tos, exam, examItems } from '../data/tosExam';
import { aiUse } from '../data/aiUse';
import { teItems } from '../data/policy';
import { hasWriting } from './writing';
import { resolveWeights } from './site';
import fs from 'node:fs';
import path from 'node:path';

export type Severity = 'gap' | 'error' | 'review';
export interface Issue {
  area: string;
  severity: Severity;
  message: string;
}

/**
 * Content and compliance checks against the acceptance criteria in the brief (§11).
 * Used by the development-only /checks/ page and the draft banner.
 */
export function runChecks(): Issue[] {
  const out: Issue[] = [];
  const add = (area: string, severity: Severity, message: string) => out.push({ area, severity, message });

  // Portfolio metadata
  const metaFields: [keyof typeof portfolio, string][] = [
    ['subject', 'Subject / learning area'],
    ['gradeLevel', 'Grade level'],
    ['keyStage', 'Key stage'],
    ['weightGroup', 'DO 015 weight group'],
    ['schoolYear', 'School year'],
    ['term', 'Selected term'],
    ['termDates', 'Term dates / week range'],
    ['course', 'Course'],
    ['curriculumSource', 'Curriculum guide source'],
  ];
  for (const [k, label] of metaFields) if (portfolio[k] == null) add('Metadata', 'gap', `${label} not yet supplied (src/data/portfolio.ts).`);

  if (portfolio.term && /quarter/i.test(portfolio.term))
    add('Metadata', 'review', `Term is “${portfolio.term}” (as written in the TOS and mock exam), but DO 009, s. 2026 uses a three-term calendar. Confirm with your instructor which label to use; the approved documents are not changed.`);

  const w = resolveWeights();
  if (!w) add('TAP: DO 015', 'gap', 'Component weights cannot be shown until key stage and the exact DO 015 group label are set.');
  else if (w.total !== 100) add('TAP: DO 015', 'error', `Component weights total ${w.total}%, not 100%.`);

  // Placeholders
  const ph = [
    ...competencies.filter((c) => c.placeholder).map((c) => c.id),
    ...objectives.filter((o) => o.placeholder).map((o) => o.id),
    ...entries.filter((e) => e.placeholder).map((e) => e.id),
    ...appendix.filter((a) => a.placeholder).map((a) => a.id),
  ];
  if (ph.length) add('Placeholders', 'gap', `Structural placeholder records still present: ${ph.join(', ')}. Replace or remove before submission.`);

  // Competencies / objectives
  for (const c of competencies) {
    if (!c.code || !c.text) add('TAP: coverage', 'gap', `${c.id}: competency code/wording missing.`);
    if (!c.week) add('TAP: coverage', 'gap', `${c.id}: teaching week missing.`);
    if (!objectives.some((o) => o.competencyId === c.id)) add('TAP: coverage', 'error', `${c.id} has no objectives.`);
  }
  for (const o of objectives) {
    if (!o.text) add('TAP: coverage', 'gap', `${o.id}: objective wording missing.`);
    if (!o.cognitiveLevel) add('TAP: coverage', 'gap', `${o.id}: cognitive level missing.`);
    if (!tapRows.some((r) => r.objectiveId === o.id)) add('TAP: coverage', 'error', `${o.id} has no TAP row.`);
  }

  // TAP rows
  for (const r of tapRows) {
    if (!objectiveById(r.objectiveId)) add('TAP: routing', 'error', `TAP row references unknown objective ${r.objectiveId}.`);
    if (!r.formativeEntryIds.length) add('TAP: routing', 'gap', `${r.objectiveId}: no Ungraded formative task linked.`);
    if (!r.route) add('TAP: routing', 'gap', `${r.objectiveId}: summative route (WW/PT/EX) not set.`);
    if (!r.rule) add('TAP: routing', 'gap', `${r.objectiveId}: row-level rule citation missing.`);
    if (!r.rationale) add('TAP: routing', 'gap', `${r.objectiveId}: routing rationale missing.`);
    if (r.route === 'EX' && tos.rows.length && !tos.rows.some((t) => t.objectiveId === r.objectiveId)) add('TAP: EX reconciliation', 'review', `${r.objectiveId} is routed to EX but has no row in the final TOS.`);
    for (const id of [...r.formativeEntryIds, ...r.summativeEntryIds]) {
      if (!['TOS-01', 'ME-01'].includes(id) && !entryById(id)) add('Links', 'error', `${r.objectiveId}: links to unknown entry ${id}.`);
    }
    for (const id of r.formativeEntryIds) {
      const e = entryById(id);
      if (e && e.status !== 'formative') add('TAP: routing', 'error', `${id} is listed as formative for ${r.objectiveId} but its status is summative.`);
    }
  }
  const ww = new Set(tapRows.filter((r) => r.route === 'WW').map((r) => r.objectiveId));
  const pt = new Set(tapRows.filter((r) => r.route === 'PT').map((r) => r.objectiveId));
  if (ww.size < 2) add('TAP: routing', 'error', `Only ${ww.size} distinct objective(s) routed to WW (minimum 2).`);
  if (pt.size < 2) add('TAP: routing', 'error', `Only ${pt.size} distinct objective(s) routed to PT (minimum 2).`);

  // Entries
  for (const e of entries) {
    const k = `entries/${slug(e.id)}`;
    const files = e.appendixIds.map((a) => appendixById(a));
    if (!files.some((a) => a && a.type !== 'Answer Key' && a.path)) add(`Entry ${e.id}`, 'gap', 'Complete output file not yet supplied.');
    if (!hasWriting(`${k}/reflection`)) add(`Entry ${e.id}`, 'gap', `Short reflection missing (src/writing/${k}/reflection.md).`);
    if (e.type !== 'exit-ticket' && !hasWriting(`${k}/key`) && !files.some((a) => a?.type === 'Answer Key' && a.path)) add(`Entry ${e.id}`, 'gap', 'Answer key / scoring guide missing.');
    if (!e.objectiveIds.length) add(`Entry ${e.id}`, 'error', 'No learning outcome linked.');
    for (const o of e.objectiveIds) if (!objectiveById(o)) add(`Entry ${e.id}`, 'error', `Unknown objective ${o}.`);
    if (e.status === 'summative' && !e.route) add(`Entry ${e.id}`, 'gap', 'Summative route not set.');
    if (e.type === 'exit-ticket' && !e.decisions?.length) add(`Entry ${e.id}`, 'review', 'Make sure the ticket file or reflection says what you would do with the results (reteach, regroup or move on).');
    if (e.type === 'performance') {
      if (!e.rubric && !files.some((a) => a?.type === 'Analytic Rubric' && a.path)) add(`Entry ${e.id}`, 'gap', 'Analytic rubric missing (add the rubric file).');
      else if (e.rubric) {
        const r = e.rubric;
        r.criteria.forEach((c) => {
          if (c.descriptors.length !== r.levels.length) add(`Entry ${e.id}`, 'error', `Rubric criterion “${c.name}” has ${c.descriptors.length} descriptors for ${r.levels.length} levels.`);
        });
        const max = Math.max(...r.levels.map((l) => l.points));
        const total = r.criteria.reduce((s, c) => s + max * (c.weight ?? 1), 0);
        if (r.statedMaximum != null && total !== r.statedMaximum) add(`Entry ${e.id}`, 'error', `Rubric computed maximum ${total} ≠ stated maximum ${r.statedMaximum}.`);
      }
    }
    for (const a of e.appendixIds) if (!appendixById(a)) add(`Entry ${e.id}`, 'error', `Unknown appendix file ${a}.`);
    if (!tapRows.some((r) => [...r.formativeEntryIds, ...r.summativeEntryIds].includes(e.id))) add(`Entry ${e.id}`, 'error', 'Not linked from any TAP row.');
  }

  // Appendix files
  for (const a of appendix) {
    if (!a.path) add('Appendix', 'gap', `${a.id}: file not yet supplied.`);
    else if (!fs.existsSync(path.join(process.cwd(), 'public', a.path))) add('Appendix', 'error', `${a.id}: file public/${a.path} does not exist.`);
  }

  // TOS ↔ exam
  const items = examItems();
  if (!tos.rows.length) add('TOS', 'gap', 'Final TOS not yet transcribed (src/data/tosExam.ts).');
  if (!items.length) add('Mock exam', 'gap', 'Final mock exam not yet transcribed (src/data/tosExam.ts).');
  if (tos.rows.length && items.length) {
    const tosNums = tos.rows.flatMap((r) => r.parts.flatMap((p) => p.itemNos));
    const examNums = items.map((i) => i.n);
    const dupes = tosNums.filter((n, i) => tosNums.indexOf(n) !== i);
    if (dupes.length) add('TOS ↔ exam', 'review', `Item numbers listed more than once in TOS: ${[...new Set(dupes)].join(', ')}.`);
    const missingInExam = tosNums.filter((n) => !examNums.includes(n));
    if (missingInExam.length) add('TOS ↔ exam', 'review', `TOS item numbers not found in exam: ${missingInExam.join(', ')}.`);
    const missingInTos = examNums.filter((n) => !tosNums.includes(n));
    if (missingInTos.length) add('TOS ↔ exam', 'review', `Exam items not allocated in TOS: ${missingInTos.join(', ')}.`);
    for (const r of tos.rows) {
      const row = tapRows.find((t) => t.objectiveId === r.objectiveId);
      if (!row) add('TOS ↔ TAP', 'review', `TOS objective ${r.objectiveId} has no TAP row.`);
      else if (row.route !== 'EX' && !row.summativeEntryIds.includes('ME-01')) add('TOS ↔ TAP', 'review', `TOS objective ${r.objectiveId} is routed ${row.route ?? '—'} in the TAP but appears in the exam; reconcile.`);
      const partItems = r.parts.reduce((s, p) => s + p.items, 0);
      if (partItems !== r.items) add('TOS', 'error', `Row ${r.objectiveId}: parts add up to ${partItems} items but the row says ${r.items}.`);
      for (const p of r.parts) if (p.itemNos.length !== p.items) add('TOS', 'error', `Row ${r.objectiveId}, ${p.type} (${p.label}): ${p.itemNos.length} item numbers for ${p.items} items.`);
    }
    const sumItems = tos.rows.reduce((s, r) => s + r.items, 0);
    const sumPoints = tos.rows.reduce((s, r) => s + r.parts.reduce((t, p) => t + p.points, 0), 0);
    if (sumItems !== tos.totals.items) add('TOS', 'error', `Rows add up to ${sumItems} items but the total says ${tos.totals.items}.`);
    if (sumPoints !== tos.totals.points) add('TOS', 'error', `Rows add up to ${sumPoints} points but the total says ${tos.totals.points}.`);
    for (const it of items) {
      if (!it.answer) add('Mock exam', 'review', `Item ${it.n} has no answer key entry.`);
    }
    const expected = portfolio.keyStage ? parseInt(teItems[portfolio.keyStage]) : NaN;
    if (!Number.isNaN(expected) && items.length !== expected) add('Mock exam', 'review', `Exam has ${items.length} items; DO 015 Table 4 guides a Term Examination at ${teItems[portfolio.keyStage!]}. Confirm with your instructor (the approved exam is not changed).`);
  }

  // Student writing
  for (const k of ['intro/journey', 'intro/philosophy', 'reflections/tap', 'reflections/tos-coverage', 'reflections/tos-exam'])
    if (!hasWriting(k)) add('Student writing', 'gap', `src/writing/${k}.md not yet supplied.`);

  // AI note
  if (!aiUse.courseRule) add('AI Use Note', 'gap', 'Course AI Use Level 2 rule text not yet supplied.');
  for (const r of aiUse.rows) if (!r.value) add('AI Use Note', 'gap', `“${r.field}” must be completed by the student.`);

  return out;
}
