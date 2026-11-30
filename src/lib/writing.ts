/**
 * Loads student-authored Markdown from src/writing/**.
 * A missing file, or one with `draft: true` in its frontmatter, is treated as pending.
 */
type MdModule = { Content: any; frontmatter: Record<string, any> };

const modules = import.meta.glob<MdModule>('../writing/**/*.md', { eager: true });

export function getWriting(key: string): MdModule | undefined {
  const mod = modules[`../writing/${key}.md`];
  if (!mod || mod.frontmatter?.draft === true) return undefined;
  return mod;
}

export function hasWriting(key: string): boolean {
  return getWriting(key) !== undefined;
}
