import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { hoursForSize, weeksForSize } from '../lib/gsoc.js';
import { readParticipants } from '../server/participants.js';

test('hours for a small project', () => {
  assert.equal(hoursForSize('small'), 90);
});

test('weeks for a medium project', () => {
  assert.equal(weeksForSize('medium'), 12);
});

test('size is not case sensitive', () => {
  assert.equal(weeksForSize('SMALL'), 8);
});

test('unknown size throws', () => {
  assert.throws(() => hoursForSize('huge'));
});

test('participants: reads valid files, skips the template, reports bad files', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'wall-'));
  await writeFile(path.join(dir, '_TEMPLATE.json'), '{"name":"Template"}');
  await writeFile(path.join(dir, 'ada.json'), '{"name":"Ada","language":"Go"}');
  await writeFile(path.join(dir, 'broken.json'), '{ not json');
  await writeFile(path.join(dir, 'noname.json'), '{"country":"X"}');
  const { participants, errors } = await readParticipants(dir);
  assert.deepEqual(participants.map((p) => p.name), ['Ada']);
  assert.deepEqual(errors.map((e) => e.file).sort(), ['broken.json', 'noname.json']);
});
