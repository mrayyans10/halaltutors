import { db, mail, clean, isEmail } from '../lib/shared.js';
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const b = req.body || {}, fail = (s, error) => res.status(s).json({ error });
  if (b.website) return res.json({ ok: true });
  const r = { tutor_id: clean(b.tutor_id), parent_name: clean(b.parent_name, 80), parent_email: clean(b.parent_email, 200),
    grade: Number.parseInt(b.grade, 10), message: clean(b.message, 1000) };
  if (!r.parent_name || !isEmail(r.parent_email) || !(r.grade >= 0 && r.grade <= 12) || !r.message || !b.adult)
    return fail(400, 'Please complete every field.');
  const s = db();
  const since = new Date(Date.now() - 864e5).toISOString();
  const { count } = await s.from('requests').select('id', { count: 'exact', head: true })
    .eq('parent_email', r.parent_email).gte('created_at', since);
  if (count >= 3) return fail(429, 'Daily request limit reached. Try again tomorrow.');
  const { data: t } = await s.from('tutors').select('name,email,element_link').eq('id', r.tutor_id).eq('approved', true).single();
  if (!t) return fail(404, 'Tutor not found.');
  const { error } = await s.from('requests').insert(r);
  if (error) return fail(500, 'Could not save your request.');
  await mail({ to: t.email, replyTo: r.parent_email, subject: 'New HalalTutors trial request',
    text: `Salam ${t.name},\n\n${r.parent_name} (parent/guardian) asks for a trial lesson.\nGrade: ${r.grade || 'K'}\n\n${r.message}\n\nTo accept, reply to the parent with your Element invite link:\n${t.element_link}\n\nOnly chat with the parent or guardian, or in a room they are in. Do not message the student privately.` });
  res.json({ ok: true });
}
