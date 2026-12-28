import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

test('all 10 starter exercise folders exist', () => {
  const exDir = path.join(ROOT, 'exercises');
  assert.ok(fs.existsSync(exDir), 'Missing exercises/ directory');
  const entries = fs.readdirSync(exDir).filter((d) => fs.statSync(path.join(exDir, d)).isDirectory()).sort();
  assert.equal(entries.length, 10, `Expected 10 exercise folders, found ${entries.length}`);
  for (const entry of entries) {
    assert.ok(fs.existsSync(path.join(exDir, entry, 'index.html')), `Missing index.html in exercises/${entry}`);
  }
});
