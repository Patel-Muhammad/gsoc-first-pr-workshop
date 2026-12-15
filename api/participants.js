// Vercel version of the same route that server.js serves locally.
import path from 'node:path';
import { readParticipants } from '../server/participants.js';

export default async function handler(req, res) {
  const data = await readParticipants(path.join(process.cwd(), 'participants'));
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json(data);
}
