import type { Context, Next } from 'hono';
import type { App } from '../env';
import { isAdmin } from './auth';

export const json = (c: Context<App>, data: unknown, status = 200) =>
  c.json(data as never, status as never);

export function badRequest(c: Context<App>, message: string, details?: unknown) {
  return c.json({ error: message, details } as never, 400 as never);
}

export function notFound(c: Context<App>, message = 'Not found') {
  return c.json({ error: message } as never, 404 as never);
}

/** Gate any /api/admin/* route behind the ADMIN_TOKEN bearer secret. */
export async function requireAdmin(c: Context<App>, next: Next) {
  if (!isAdmin(c.req.raw, c.env.ADMIN_TOKEN)) {
    return c.json({ error: 'Unauthorized' } as never, 401 as never);
  }
  await next();
}

export function intParam(value: string | undefined, fallback: number, min: number, max: number): number {
  const parsed = Number.parseInt(value ?? '', 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(Math.max(parsed, min), max);
}

export function str(value: unknown, max = 2000): string | null {
  if (value === null || value === undefined) return null;
  const s = String(value).trim();
  if (s === '') return null;
  return s.slice(0, max);
}

const ALLOWED_STATUS = new Set(['published', 'draft', 'archived']);

export function parseStatus(value: unknown, fallback: 'published' | 'draft' | 'archived' = 'draft') {
  const s = str(value, 20)?.toLowerCase();
  return s && ALLOWED_STATUS.has(s) ? (s as 'published' | 'draft' | 'archived') : fallback;
}

export function num(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

export function bool01(value: unknown): number {
  if (typeof value === 'boolean') return value ? 1 : 0;
  const s = String(value ?? '').trim().toLowerCase();
  return s === '1' || s === 'true' || s === 'yes' || s === 'y' ? 1 : 0;
}

/** Reject non-http(s) URLs so imported spreadsheets can't inject javascript: links. */
export function safeUrl(value: unknown): string | null {
  const s = str(value, 500);
  if (!s) return null;
  if (s.startsWith('/images/')) return s;
  try {
    const url = new URL(s);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
}

export function safeEmail(value: unknown): string | null {
  const s = str(value, 254)?.toLowerCase();
  if (!s) return null;
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(s) ? s : null;
}
