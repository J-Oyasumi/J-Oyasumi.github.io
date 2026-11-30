import { parse } from 'yaml';

/** Standard YAML frontmatter followed by editable Markdown prose. */
export function parseMarkdownDocument(source: string): { data: Record<string, unknown>; content: string } {
  const match = source.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return { data: {}, content: source };
  const data: unknown = parse(match[1]);
  if (data !== null && (typeof data !== 'object' || Array.isArray(data))) {
    throw new Error('Markdown frontmatter must contain named fields.');
  }
  return { data: (data || {}) as Record<string, unknown>, content: source.slice(match[0].length) };
}
