import { portfolio } from '../data/portfolio';
import { weightsKS2KS3, weightsKS4 } from '../data/policy';
import { slug } from '../data/entries';

/** Prefix an internal path with the configured base path (needed for GitHub Pages subpaths). */
export function href(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return base + path.replace(/^\//, '');
}

/** URL of any portfolio ID: entries, TOS, exam, or appendix rows. */
export function idHref(id: string): string {
  if (id === 'TOS-01' || id.startsWith('TOS')) return href('tos/');
  if (id === 'ME-01' || id.startsWith('ME')) return href('mock-exam/');
  if (id.startsWith('APP-')) return href(`appendix/#${id.toLowerCase()}`);
  return href(`assessment/${slug(id)}/`);
}

export function fileHref(path: string): string {
  return href(path);
}

/** Resolve the DO 015 weight row for the verified key stage + group. */
export function resolveWeights() {
  const { keyStage, weightGroup } = portfolio;
  if (!keyStage || !weightGroup) return null;
  const table = keyStage === 'KS4' ? weightsKS4 : weightsKS2KS3;
  const row = table.find((r) => r.group === weightGroup);
  if (!row) return null;
  return {
    row,
    table: keyStage === 'KS4' ? 'Table 10, Encl. p. 12' : 'Table 9, Encl. p. 11',
    sourceId: keyStage === 'KS4' ? 'do015-p12' : 'do015-p11',
    total: (row.WW ?? 0) + (row.PT ?? 0) + (row.EX ?? 0),
  };
}

export const isDev = import.meta.env.DEV;
