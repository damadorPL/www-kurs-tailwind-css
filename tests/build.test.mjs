import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { twMerge } from 'tailwind-merge';

const ROOT = path.resolve(import.meta.dirname, '..');
const CLI_BIN = path.join(
  ROOT,
  'node_modules',
  '@tailwindcss',
  'cli',
  'dist',
  'index.mjs',
);

function compileTailwind(inputCss, outputCss, cwd = ROOT, minify = true) {
  const args = [CLI_BIN, '-i', inputCss, '-o', outputCss];
  if (minify) args.push('--minify');
  const start = performance.now();
  execFileSync(process.execPath, args, { cwd, stdio: 'pipe' });
  const elapsedMs = Math.round(performance.now() - start);
  const css = fs.readFileSync(path.resolve(cwd, outputCss), 'utf8');
  const gzipBytes = zlib.gzipSync(css).length;
  return { css, bytes: Buffer.byteLength(css), gzipBytes, elapsedMs };
}

test('minimal example compiles with @theme tokens', () => {
  const dir = path.join(ROOT, 'examples', 'minimal');
  const res = compileTailwind('app.css', 'dist/app.css', dir, true);
  assert.match(res.css, /--color-brand:\s*#2563eb/);
  assert.match(res.css, /--color-paper:\s*#faf9f6/);
  assert.match(res.css, /--font-display:/);
  assert.match(res.css, /\.bg-brand\b/);
  assert.match(res.css, /\.font-display\b/);
  assert.ok(
    res.gzipBytes < 6000,
    `Expected compact CSS, got ${res.gzipBytes}B gzip`,
  );
});

test('all Tailwind CSS v4.3.5 features compile cleanly', () => {
  const dir = path.join(ROOT, 'examples', 'features');
  const res = compileTailwind('app.css', 'dist/app.css', dir, false);
  assert.match(res.css, /@layer theme,\s*base,\s*components,\s*utilities;/);
  assert.match(res.css, /@layer theme\s*\{/);
  assert.match(res.css, /@layer base\s*\{/);
  assert.match(res.css, /@layer utilities\s*\{/);
  assert.match(res.css, /@container|container-type:\s*inline-size/);
  assert.match(res.css, /@starting-style/);
  assert.match(res.css, /subgrid/);
  assert.match(res.css, /:has\(:is\(:checked\)\)|:has\(:checked\)/);
  assert.match(res.css, /content-visibility:\s*auto/);
  assert.match(res.css, /\.prose\b/);
  assert.match(res.css, /!important/);
  assert.match(res.css, /--surface/);
});

test('landing and pricing page builds compact production CSS', () => {
  const res = compileTailwind('src/app.css', 'dist/app.css', ROOT, true);
  assert.match(res.css, /--color-brand:\s*#2563eb/);
  assert.match(res.css, /\.dark\b/);
  assert.match(res.css, /tabular-nums/);
  assert.ok(
    res.gzipBytes < 10000,
    `Expected <10KB gzipped, got ${res.gzipBytes}B`,
  );
});

test('tailwind-merge 3.7.3 resolves Tailwind v4 utility conflicts', () => {
  assert.equal(twMerge('px-2 py-1 px-4'), 'py-1 px-4');
  assert.equal(twMerge('bg-red-500 bg-brand'), 'bg-brand');
  assert.equal(twMerge('ring-2 ring-3'), 'ring-3');
  assert.equal(twMerge('shadow-sm shadow-xs'), 'shadow-xs');
});
