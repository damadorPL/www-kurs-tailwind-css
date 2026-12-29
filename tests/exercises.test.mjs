import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

test('all 10 starter exercise templates are intact', () => {
  const exDir = path.join(ROOT, 'exercises');
  assert.ok(fs.existsSync(exDir), 'Missing exercises/ directory');
  const entries = fs
    .readdirSync(exDir)
    .filter((d) => fs.statSync(path.join(exDir, d)).isDirectory())
    .sort();
  assert.equal(
    entries.length,
    10,
    `Expected 10 exercise folders, found ${entries.length}`,
  );
  for (const entry of entries) {
    const file = path.join(exDir, entry, 'index.html');
    assert.ok(fs.existsSync(file), `Missing index.html in exercises/${entry}`);
    const content = fs.readFileSync(file, 'utf8');
    assert.match(
      content,
      /<html lang="pl">/,
      `Missing lang="pl" in exercises/${entry}`,
    );
    assert.ok(
      content.includes('<!-- Wpisz swoje rozwiązanie tutaj -->'),
      `Missing starter TODO marker in exercises/${entry}`,
    );
  }
});
