import { db } from '../lib/shared.js';
export default async function handler(req, res) {
  const { data, error } = await db().from('tutors')
    .select('id,name,gender,subjects,city,languages,grade_min,grade_max,price,about')
    .eq('approved', true).order('name');
  if (error) return res.status(500).json({ error: 'Could not load tutors.' });
  res.json(data);
}
