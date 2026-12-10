import type { Chapter } from './types';
import { housing } from './housing';
import { insurance } from './insurance';
import { taxes } from './taxes';
import { transport } from './transport';
import { schools } from './schools';
import { cars } from './cars';
import { moving } from './moving';
import { administration } from './administration';
import { languages } from './languages';
import { money } from './money';
import { links } from './links';

/** Order here is the order on the guide index and in the sidebar. */
export const CHAPTERS: Chapter[] = [
  moving,
  administration,
  housing,
  insurance,
  taxes,
  money,
  transport,
  cars,
  schools,
  languages,
  links,
];

export function chapterBySlug(slug: string | undefined): Chapter | undefined {
  return CHAPTERS.find((chapter) => chapter.slug === slug);
}

export function neighboursOf(chapter: Chapter): { prev?: Chapter; next?: Chapter } {
  const index = CHAPTERS.findIndex((item) => item.slug === chapter.slug);
  return {
    prev: index > 0 ? CHAPTERS[index - 1] : undefined,
    next: index >= 0 && index < CHAPTERS.length - 1 ? CHAPTERS[index + 1] : undefined,
  };
}

export type { Chapter, Block } from './types';
export { readingMinutes } from './types';
