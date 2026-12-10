/*
 * Content model for the "Living here" guide.
 *
 * The guide is plain data, not JSX, so the pages stay one generic renderer and
 * the content can be edited without touching components. Every block type maps
 * to one visual treatment in components/GuideBlocks.tsx.
 */

export type Block =
  /** Body paragraph. Plain text, no HTML. */
  | { type: 'p'; text: string }
  /** Section heading inside the chapter. */
  | { type: 'h2'; text: string }
  /** Plain bulleted list. */
  | { type: 'list'; items: string[] }
  /** Tick list — things to do. */
  | { type: 'dos'; title?: string; items: string[] }
  /** Cross list — things to avoid. */
  | { type: 'donts'; title?: string; items: string[] }
  /** Numbered sequence, for procedures that must happen in order. */
  | { type: 'steps'; items: string[] }
  /** Small comparison table. First row is the header. */
  | { type: 'table'; head: string[]; rows: string[][] }
  /** Outbound links, always rendered as a list with the domain visible. */
  | { type: 'links'; items: { label: string; href: string; note?: string }[] }
  /** Emphasised aside. */
  | { type: 'callout'; tone?: 'info' | 'warn'; title: string; text: string }
  /** Question/answer pairs. Also emitted as FAQ structured data. */
  | { type: 'faq'; items: { q: string; a: string }[] };

export interface Chapter {
  /** URL segment: /guide/<slug> */
  slug: string;
  /** Short label above the title. */
  kicker: string;
  title: string;
  /** One or two sentences. Used on cards, in meta description and in search. */
  summary: string;
  /** ISO date of the last factual review. Shown on the page. */
  reviewed: string;
  /** Icon name from components/CategoryIcon.tsx */
  icon: string;
  blocks: Block[];
}

/** Flatten all prose in a chapter so we can estimate reading time. */
export function chapterText(chapter: Chapter): string {
  const out: string[] = [chapter.title, chapter.summary];
  for (const block of chapter.blocks) {
    switch (block.type) {
      case 'p':
      case 'h2':
        out.push(block.text);
        break;
      case 'list':
      case 'dos':
      case 'donts':
      case 'steps':
        out.push(block.items.join(' '));
        break;
      case 'table':
        out.push(block.head.join(' '), block.rows.flat().join(' '));
        break;
      case 'links':
        out.push(block.items.map((item) => `${item.label} ${item.note ?? ''}`).join(' '));
        break;
      case 'callout':
        out.push(`${block.title} ${block.text}`);
        break;
      case 'faq':
        out.push(block.items.map((item) => `${item.q} ${item.a}`).join(' '));
        break;
    }
  }
  return out.join(' ');
}

/** Rough reading time in minutes, at ~200 words per minute. */
export function readingMinutes(chapter: Chapter): number {
  const words = chapterText(chapter).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
