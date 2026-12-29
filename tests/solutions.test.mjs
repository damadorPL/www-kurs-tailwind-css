import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseHTML } from 'linkedom';

const ROOT = path.resolve(import.meta.dirname, '..');
const CLI_BIN = path.join(
  ROOT,
  'node_modules',
  '@tailwindcss',
  'cli',
  'dist',
  'index.mjs',
);

test('complete chapter 17 landing page has valid HTML semantics', () => {
  const html = fs.readFileSync(
    path.join(ROOT, 'project', 'index.html'),
    'utf8',
  );
  const { document } = parseHTML(html);
  assert.equal(document.documentElement.getAttribute('lang'), 'pl');
  assert.ok(document.querySelector('header'));
  assert.ok(document.querySelector('main'));
  assert.ok(document.querySelector('footer'));
  assert.equal(document.querySelectorAll('h1').length, 1);
  assert.ok(document.querySelector('label[for="newsletter-email"]'));
  assert.ok(
    document.querySelector('input#newsletter-email[type="email"][required]'),
  );
});

test('all solution HTML files exist and compile with Tailwind CSS v4 CLI', () => {
  const solDir = path.join(ROOT, 'solutions');
  if (!fs.existsSync(solDir)) return;
  const entries = fs
    .readdirSync(solDir)
    .filter((d) => fs.statSync(path.join(solDir, d)).isDirectory())
    .sort();
  assert.equal(
    entries.length,
    10,
    `Expected 10 solution folders, found ${entries.length}`,
  );

  const outCss = path.join(ROOT, 'dist', 'solutions-test.css');
  fs.mkdirSync(path.dirname(outCss), { recursive: true });
  execFileSync(
    process.execPath,
    [CLI_BIN, '-i', 'src/app.css', '-o', outCss, '--minify'],
    {
      cwd: ROOT,
      stdio: 'pipe',
    },
  );
  const css = fs.readFileSync(outCss, 'utf8');
  assert.ok(css.length > 500, 'Expected non-empty compiled CSS');

  const sol09CssOut = path.join(ROOT, 'dist', 'solution-09-test.css');
  execFileSync(
    process.execPath,
    [
      CLI_BIN,
      '-i',
      'solutions/09-theme-tokens-dark-toggle/style.css',
      '-o',
      sol09CssOut,
      '--minify',
    ],
    {
      cwd: ROOT,
      stdio: 'pipe',
    },
  );
  const sol09Css = fs.readFileSync(sol09CssOut, 'utf8');
  assert.ok(
    sol09Css.includes(':where(.dark,.dark *)'),
    'Expected class-based dark variant in solutions/09 style.css',
  );
  assert.ok(
    sol09Css.includes('--color-paper'),
    'Expected --color-paper token in solutions/09 style.css',
  );

  for (const entry of entries) {
    const file = path.join(solDir, entry, 'index.html');
    assert.ok(fs.existsSync(file), `Missing ${file}`);
    const content = fs.readFileSync(file, 'utf8');
    assert.match(content, /<html lang="pl">/, `Missing lang="pl" in ${entry}`);
  }
});

test('all 8 UI recipe HTML files exist and are non-empty', () => {
  const recDir = path.join(ROOT, 'recipes');
  if (!fs.existsSync(recDir)) return;
  const files = fs
    .readdirSync(recDir)
    .filter((f) => f.endsWith('.html'))
    .sort();
  assert.equal(
    files.length,
    8,
    `Expected 8 recipe files, found ${files.length}`,
  );
  for (const f of files) {
    const content = fs.readFileSync(path.join(recDir, f), 'utf8');
    assert.ok(content.trim().length > 100, `Empty recipe ${f}`);
  }
});
