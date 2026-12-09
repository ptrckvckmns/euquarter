import type { Category, EventItem, Listing, Neighborhood, Submission, Subscriber, SiteMeta } from '@shared/types';

/**
 * Base URL for the API.
 * - Web: same origin (the Worker serves the static build and the API).
 * - Native app shell (Capacitor/Cordova): VITE_API_BASE_URL points at the Worker.
 */
const API_BASE = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');

const TOKEN_KEY = 'euq.admin.token';

export const tokenStore = {
  get: () => (typeof localStorage === 'undefined' ? '' : localStorage.getItem(TOKEN_KEY) ?? ''),
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export class ApiError extends Error {
  status: number;
  details: unknown;
  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

async function request<T>(path: string, init: RequestInit = {}, auth = false): Promise<T> {
  const headers = new Headers(init.headers);
  if (!headers.has('Content-Type') && init.body) headers.set('Content-Type', 'application/json');
  if (auth) {
    const token = tokenStore.get();
    if (token) headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE}${path}`, { ...init, headers });
  const contentType = response.headers.get('Content-Type') ?? '';

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    let details: unknown;
    if (contentType.includes('application/json')) {
      const body = (await response.json().catch(() => null)) as { error?: string; details?: unknown } | null;
      if (body?.error) message = body.error;
      details = body?.details;
    }
    throw new ApiError(message, response.status, details);
  }

  if (contentType.includes('application/json')) return (await response.json()) as T;
  return (await response.text()) as unknown as T;
}

/* --------------------------------- public -------------------------------- */

export const api = {
  meta: () => request<SiteMeta & { site_name: string }>('/api/meta'),

  listings: (params: Record<string, string | number | undefined> = {}) => {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== '') search.set(key, String(value));
    }
    const qs = search.toString();
    return request<{ data: Listing[]; total: number; limit: number; offset: number }>(
      `/api/listings${qs ? `?${qs}` : ''}`,
    );
  },

  listing: (slug: string) =>
    request<{ data: Listing & { category_name: string | null; neighborhood_name: string | null }; related: Listing[] }>(
      `/api/listings/${encodeURIComponent(slug)}`,
    ),

  events: (params: Record<string, string | number | undefined> = {}) => {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== '') search.set(key, String(value));
    }
    const qs = search.toString();
    return request<{ data: (EventItem & { category_name: string | null })[] }>(
      `/api/events${qs ? `?${qs}` : ''}`,
    );
  },

  submit: (body: Record<string, unknown>) =>
    request<{ ok: boolean; id: number }>('/api/submissions', { method: 'POST', body: JSON.stringify(body) }),

  subscribe: (body: Record<string, unknown>) =>
    request<{ ok: boolean }>('/api/subscribe', { method: 'POST', body: JSON.stringify(body) }),
};

/* --------------------------------- admin --------------------------------- */

export const admin = {
  verify: () => request<{ listings: number }>('/api/admin/stats', {}, true),
  stats: () =>
    request<{ listings: number; published: number; events: number; submissions_new: number; subscribers: number }>(
      '/api/admin/stats', {}, true,
    ),

  listings: (params: Record<string, string | number | undefined> = {}) => {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== '') search.set(key, String(value));
    }
    const qs = search.toString();
    return request<{ data: (Listing & { category_name?: string; neighborhood_name?: string })[] }>(
      `/api/admin/listings${qs ? `?${qs}` : ''}`, {}, true,
    );
  },
  saveListing: (payload: Partial<Listing>, isNew: boolean) =>
    request<{ data: Listing }>(
      isNew ? '/api/admin/listings' : `/api/admin/listings/${encodeURIComponent(payload.slug ?? '')}`,
      { method: isNew ? 'POST' : 'PATCH', body: JSON.stringify(payload) },
      true,
    ),
  archiveListing: (slug: string) =>
    request<{ archived: string }>(`/api/admin/listings/${encodeURIComponent(slug)}`, { method: 'DELETE' }, true),

  events: () => request<{ data: (EventItem & { category_name?: string })[] }>('/api/admin/events', {}, true),
  saveEvent: (payload: Partial<EventItem>, isNew: boolean) =>
    request<{ data: EventItem }>(
      isNew ? '/api/admin/events' : `/api/admin/events/${encodeURIComponent(payload.slug ?? '')}`,
      { method: isNew ? 'POST' : 'PATCH', body: JSON.stringify(payload) },
      true,
    ),
  archiveEvent: (slug: string) =>
    request<{ archived: string }>(`/api/admin/events/${encodeURIComponent(slug)}`, { method: 'DELETE' }, true),

  submissions: (status?: string) =>
    request<{ data: Submission[] }>(`/api/admin/submissions${status ? `?status=${status}` : ''}`, {}, true),
  reviewSubmission: (id: number, status: string, notes?: string) =>
    request<{ updated: number }>(`/api/admin/submissions/${id}`, {
      method: 'PATCH', body: JSON.stringify({ status, notes }),
    }, true),

  settings: () => request<{ data: { key: string; value: string }[] }>('/api/admin/settings', {}, true),
  saveSettings: (values: Record<string, string>) =>
    request<{ updated: number }>('/api/admin/settings', { method: 'PUT', body: JSON.stringify(values) }, true),

  subscribers: () => request<{ data: Subscriber[] }>('/api/admin/export/subscribers?format=json', {}, true),

  importRows: (dataset: 'listings' | 'events', rows: Record<string, unknown>[], dryRun = false) =>
    request<{ total: number; imported?: number; skipped?: number; inserted?: number; updated?: number; errors?: unknown[]; report?: { row: number; slug: string; errors: string[] }[] }>(
      '/api/admin/import',
      { method: 'POST', body: JSON.stringify({ dataset, rows, dryRun }) },
      true,
    ),
};

/** Trigger a browser download for an admin export (uses the auth header via fetch). */
export async function downloadExport(dataset: string, format: 'csv' | 'xlsx' = 'csv'): Promise<void> {
  const token = tokenStore.get();
  const response = await fetch(`${API_BASE}/api/admin/export/${dataset}?format=csv`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new ApiError('Export failed', response.status);

  if (format === 'csv') {
    const blob = await response.blob();
    saveBlob(blob, `euquarter-${dataset}-${new Date().toISOString().slice(0, 10)}.csv`);
    return;
  }

  // XLSX is produced client-side from the CSV the API returns.
  const { rows } = csvToRows(await response.text());
  const XLSX = await import('xlsx');
  const sheet = XLSX.utils.json_to_sheet(rows);
  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, sheet, dataset);
  XLSX.writeFile(book, `euquarter-${dataset}-${new Date().toISOString().slice(0, 10)}.xlsx`);
}

function csvToRows(csv: string): { rows: Record<string, string>[] } {
  // Small local parser keeps the admin bundle free of the CSV helper's edge cases.
  const lines = csv.trim().split(/\r?\n/);
  const parseLine = (line: string): string[] => {
    const out: string[] = [];
    let field = '';
    let quoted = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (quoted) {
        if (ch === '"' && line[i + 1] === '"') { field += '"'; i++; }
        else if (ch === '"') quoted = false;
        else field += ch;
      } else if (ch === '"') quoted = true;
      else if (ch === ',') { out.push(field); field = ''; }
      else field += ch;
    }
    out.push(field);
    return out;
  };

  const header = parseLine(lines[0] ?? '');
  const rows = lines.slice(1).filter(Boolean).map((line) => {
    const cells = parseLine(line);
    return Object.fromEntries(header.map((key, i) => [key, cells[i] ?? '']));
  });
  return { rows };
}

export function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export type { Category, EventItem, Listing, Neighborhood, Submission, Subscriber, SiteMeta };
