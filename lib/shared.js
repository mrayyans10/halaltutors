import { createClient } from '@supabase/supabase-js';
import nodemailer from 'nodemailer';
import crypto from 'node:crypto';
export const db = () => createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY);
export const mail = m => nodemailer.createTransport({ service: 'gmail',
  auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD } })
  .sendMail({ from: `HalalTutors <${process.env.GMAIL_USER}>`, ...m });
export const token = id => crypto.createHmac('sha256', process.env.APPROVE_SECRET).update(id).digest('hex');
export const clean = (v, max = 500) => String(v ?? '').trim().slice(0, max);
export const isEmail = v => /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(v);
