import fs from 'node:fs';
import path from 'node:path';
import type { Author, Publication, ResearchArea } from '@/types/publication';
import { getConfig } from './config';
import { getContentDocument } from './content';

const AREAS: ResearchArea[] = ['humanoid-loco-manipulation', 'learning-from-human-video', 'robotic-foundation-model'];
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const normalizeName = (name: string) => name.toLowerCase().replace(/[\s.,'’`"()\-_/]/g, '');

function parseAuthors(value: string, owner: string): Author[] {
  const ownerNames = new Set([normalizeName(owner), normalizeName(owner.split(/\s+/).reverse().join(' '))]);
  return value.split(/\s+and\s+/).map((author) => {
    const marker = `${author.includes('*') ? '*' : ''}${author.includes('#') ? '#' : ''}`;
    let name = author.replace(/[*#]/g, '').trim();
    if (name.includes(',')) {
      const [last, first] = name.split(',').map((part) => part.trim());
      name = `${first} ${last}`;
    }
    return { name, marker, isHighlighted: ownerNames.has(normalizeName(name)) };
  }).filter((author) => author.name);
}

/** Read each paper directly from Markdown; file order breaks year/month ties. */
export function getPublications(directory = 'publications'): Publication[] {
  const owner = getConfig().author.name;
  const ids = new Set<string>();
  return fs.readdirSync(path.join(process.cwd(), 'content', directory))
    .filter((file) => file.endsWith('.md')).sort().map((file) => {
      const { data, content } = getContentDocument(`${directory}/${file}`);
      const required = (field: string): string => {
        if (typeof data[field] !== 'string' || !data[field].trim()) {
          throw new Error(`Publication ${file} needs a non-empty ${field}.`);
        }
        return data[field].trim();
      };
      const id = required('id');
      if (ids.has(id)) throw new Error(`Duplicate publication id: ${id}`);
      ids.add(id);
      const year = Number(data.year);
      if (!Number.isInteger(year) || year < 1) throw new Error(`Publication ${file} needs a valid year.`);
      const rawMonth = String(data.month ?? '').trim().toLowerCase();
      const month = rawMonth ? Number(rawMonth) || MONTHS.indexOf(rawMonth.slice(0, 3)) + 1 : undefined;
      if (month !== undefined && (!Number.isInteger(month) || month < 1 || month > 12)) {
        throw new Error(`Publication ${file} needs a month from 1 to 12.`);
      }
      const optional = (field: string): string | undefined => typeof data[field] === 'string' ? data[field] : undefined;
      const area = optional('research_area') as ResearchArea;
      return {
        id,
        title: required('title'),
        authors: parseAuthors(required('author'), owner),
        year,
        month,
        selected: data.selected === true,
        researchArea: AREAS.includes(area) ? area : 'other',
        venue: optional('venue'),
        journal: optional('journal'),
        conference: optional('booktitle'),
        doi: optional('doi'),
        url: optional('url'),
        code: optional('code'),
        website: optional('website'),
        abstract: optional('abstract'),
        description: content.trim() || optional('description'),
        preview: optional('preview'),
        previewVideo: optional('preview_video'),
        previewRatio: optional('preview_ratio'),
      };
    }).sort((a, b) => b.year - a.year || (b.month ?? 1) - (a.month ?? 1));
}
