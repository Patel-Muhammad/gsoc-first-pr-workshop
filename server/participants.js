import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

// Reads every participants/*.json file. Never throws for a bad file:
// the problem is returned in `errors`, so the page can show it.
export async function readParticipants(dir) {
  const participants = [];
  const errors = [];
  let files = [];
  try {
    files = (await readdir(dir)).filter((f) => f.endsWith('.json') && !f.startsWith('_')).sort();
  } catch {
    return { participants, errors: [{ file: dir, message: 'participants folder not found' }] };
  }
  for (const file of files) {
    try {
      const data = JSON.parse(await readFile(path.join(dir, file), 'utf8'));
      if (typeof data.name !== 'string' || !data.name.trim()) {
        throw new Error('"name" is required');
      }
      participants.push({
        file,
        name: data.name.trim(),
        country: String(data.country ?? '').trim(),
        language: String(data.language ?? '').trim(),
        project: String(data.project ?? '').trim(),
      });
    } catch (err) {
      errors.push({ file, message: err.message });
    }
  }
  return { participants, errors };
}
