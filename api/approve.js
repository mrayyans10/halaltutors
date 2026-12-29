import { db, token } from '../lib/shared.js';
import crypto from 'node:crypto';
export default async function handler(req, res) {
  const { id = '', token: given = '' } = req.query;
  const want = Buffer.from(token(String(id))), got = Buffer.from(String(given));
  if (want.length !== got.length || !crypto.timingSafeEqual(want, got)) return res.status(403).send('Invalid link');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  // A button, so email scanners opening the link can't approve anyone.
  if (req.method !== 'POST') return res.send('<form method="post"><button>Approve this tutor</button></form>');
  const { error } = await db().from('tutors').update({ approved: true }).eq('id', id);
  res.send(error ? 'Something went wrong.' : 'Approved. The profile is now live.');
}
