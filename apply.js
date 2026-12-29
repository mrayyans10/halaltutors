import { db, mail, token, clean, isEmail } from '../lib/shared.js';
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const b = req.body || {};
  if (b.website) return res.json({ ok: true }); // spam trap
  const t = {};
  for (const k of ['name','email','gender','subjects','city','languages','about','element_link']) t[k] = clean(b[k]);
  for (const k of ['grade_min','grade_max','price']) t[k] = Number.parseInt(b[k], 10);
  if (Object.values(t).some(v => v === '' || Number.isNaN(v)) || !isEmail(t.email) ||
      t.grade_min > t.grade_max || !t.element_link.startsWith('https://matrix.to/'))
    return res.status(400).json({ error: 'Check your details. The Element link must start with https://matrix.to/' });
  const { data, error } = await db().from('tutors').insert(t).select('id').single();
  if (error) return res.status(500).json({ error: 'Could not save your application.' });
  const link = `${process.env.SITE_URL}/api/approve?id=${data.id}&token=${token(data.id)}`;
  await mail({ to: process.env.ADMIN_EMAIL, replyTo: t.email, subject: `Tutor application: ${t.name}`,
    text: Object.entries(t).map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\nApprove after your checks:\n${link}` });
  res.json({ ok: true });
}
