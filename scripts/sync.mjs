#!/usr/bin/env node
/**
 * Export or import the directory with the same API the admin panel uses.
 *
 * Usage:
 *   node scripts/sync.mjs export listings --out listings.csv
 *   node scripts/sync.mjs export events --out events.xlsx
 *   node scripts/sync.mjs export subscribers --out subscribers.csv
 *   node scripts/sync.mjs import listings --file listings.xlsx
 *   node scripts/sync.mjs import listings --file listings.csv --dry-run
 *
 * Env:
 *   EUQ_URL    base URL (default http://localhost:8787)
 *   ADMIN_TOKEN  admin bearer token (or put it in .dev.vars for local runs)
 */
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname } from 'node:path';
import * as XLSX from 'xlsx';

const BASE = (process.env.EUQ_URL ?? 'http://localhost:8787').replace(/\/$/, '');

async function token() {
  if (process.env.ADMIN_TOKEN) return process.env.ADMIN_TOKEN;
  const devVars = new URL('../.dev.vars', import.meta.url);
  if (existsSync(devVars)) {
    const text = await readFile(devVars, 'utf8');
    const match = /^ADMIN_TOKEN=(.+)$/m.exec(text);
    if (match) return match[1].trim();
  }
  throw new Error('No ADMIN_TOKEN: set the env var or add it to .dev.vars');
}

async function authed(path, init = {}) {
  const response = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${await token()}`, ...(init.headers ?? {}) },
  });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${await response.text()}`);
  return response;
}

function parseArgs(argv) {
  const [command, dataset, ...rest] = argv;
  const flags = {};
  for (let i = 0; i < rest.length; i++) {
    const arg = rest[i];
    if (arg === '--dry-run') { flags.dryRun = true; continue; }
    if (arg.startsWith('--')) { flags[arg.slice(2)] = rest[++i]; }
  }
  return { command, dataset, flags };
}

async function doExport(dataset, out) {
  const response = await authed(`/api/admin/export/${dataset}?format=csv`);
  const csv = await response.text();
  const target = out ?? `euquarter-${dataset}.csv`;

  if (extname(target).toLowerCase() === '.xlsx') {
    const rows = XLSX.read(csv, { type: 'string' }).Sheets.Sheet1;
    const book = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, rows, dataset);
    XLSX.writeFile(book, target);
  } else {
    await writeFile(target, csv, 'utf8');
  }

  const lines = csv.trim().split(/\r?\n/).length - 1;
  console.log(`Exported ${lines} rows of ${dataset} → ${target}`);
}

async function doImport(dataset, file, dryRun) {
  if (!file) throw new Error('--file is required');

  let rows;
  if (/\.(xlsx|xls)$/i.test(file)) {
    const book = XLSX.read(await readFile(file), { type: 'buffer' });
    rows = XLSX.utils.sheet_to_json(book.Sheets[book.SheetNames[0]], { defval: '', raw: false });
  } else {
    const response = await authed('/api/admin/import', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dataset, csv: await readFile(file, 'utf8'), dryRun: Boolean(dryRun) }),
    });
    return report(await response.json());
  }

  const response = await authed('/api/admin/import', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ dataset, rows, dryRun: Boolean(dryRun) }),
  });
  return report(await response.json());
}

function report(result) {
  if (result.dryRun) {
    console.log(`Dry run: ${result.total} rows, ${result.errors?.length ?? 0} with problems`);
    for (const row of result.errors ?? []) console.log(`  row ${row.row} (${row.slug}): ${row.errors.join('; ')}`);
    if (!result.errors?.length) console.log('  All rows valid — re-run without --dry-run to write them.');
    return;
  }

  console.log(`Imported ${result.imported}/${result.total} (${result.inserted} new, ${result.updated} updated, ${result.skipped} skipped)`);
  for (const row of result.report ?? []) {
    if (row.errors.length) console.log(`  row ${row.row} (${row.slug}): ${row.errors.join('; ')}`);
  }
}

const { command, dataset, flags } = parseArgs(process.argv.slice(2));

if (!command || !dataset) {
  console.log(`Usage:
  node scripts/sync.mjs export <listings|events|submissions|subscribers> [--out file.csv|file.xlsx]
  node scripts/sync.mjs import <listings|events> --file file.csv|file.xlsx [--dry-run]

Base URL: ${BASE} (override with EUQ_URL=…)`);
  process.exit(0);
}

try {
  if (command === 'export') await doExport(dataset, flags.out);
  else if (command === 'import') await doImport(dataset, flags.file, flags.dryRun);
  else throw new Error(`Unknown command "${command}"`);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
