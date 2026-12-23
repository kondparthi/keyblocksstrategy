// Vercel serverless function: receives every website form (contact, appointment,
// careers with CV, newsletter) and emails it through Gmail SMTP.
//
// Set these in Vercel → Project → Settings → Environment Variables:
//   SMTP_USER  your Gmail address           e.g. madhu.developeronline@gmail.com
//   SMTP_PASS  the 16-character Gmail App Password (not the normal Gmail password)
//   MAIL_TO    where enquiries go (optional, default info@keyblocksstrategy.com)
//   MAIL_CC    extra copy (optional, comma separated)
import nodemailer from 'nodemailer';
import Busboy from 'busboy';

export const config = { api: { bodyParser: false } };

const LABELS = {
  name: 'Name', email: 'Email', phone: 'Phone', company: 'Company', website: 'Website',
  industry: 'Industry', service: 'Service', meeting_type: 'Meeting type', date: 'Preferred date',
  time: 'Preferred time', position: 'Position', experience: 'Experience', portfolio: 'Portfolio',
  message: 'Message', consent: 'Consent',
};
const MAX_FILE = 5 * 1024 * 1024;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const oneLine = (s) => String(s ?? '').replace(/[\r\n]+/g, ' ').trim();

function parse(req) {
  return new Promise((resolve, reject) => {
    const fields = {};
    let file = null;
    let bb;
    try {
      bb = Busboy({ headers: req.headers, limits: { fileSize: MAX_FILE, files: 1, fields: 40 } });
    } catch (e) {
      return reject(e);
    }
    bb.on('field', (k, v) => (fields[k] = v));
    bb.on('file', (k, stream, info) => {
      const chunks = [];
      let tooBig = false;
      stream.on('data', (d) => chunks.push(d));
      stream.on('limit', () => (tooBig = true));
      stream.on('end', () => {
        const ok = /\.(pdf|docx?)$/i.test(info.filename || '');
        if (!tooBig && ok && chunks.length) file = { filename: info.filename, content: Buffer.concat(chunks) };
      });
    });
    bb.on('close', () => resolve({ fields, file }));
    bb.on('error', reject);
    req.pipe(bb);
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });

  const { SMTP_USER, SMTP_PASS, MAIL_TO = 'info@keyblocksstrategy.com', MAIL_CC } = process.env;
  if (!SMTP_USER || !SMTP_PASS) return res.status(500).json({ ok: false, error: 'SMTP not configured' });

  let data;
  try {
    data = await parse(req);
  } catch {
    return res.status(400).json({ ok: false, error: 'Bad request' });
  }
  const f = data.fields;

  if (f.website_url) return res.status(200).json({ ok: true }); // spam honeypot
  const email = oneLine(f.email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return res.status(422).json({ ok: false, error: 'Invalid email' });

  const type = oneLine(f.form_type) || 'Website Enquiry';
  const rows = Object.entries(LABELS)
    .filter(([k]) => f[k] && String(f[k]).trim())
    .map(([k, l]) => [l, String(f[k]).trim()]);
  const when = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const text =
    `New ${type} from keyblocksstrategy.com\n\n` +
    rows.map(([l, v]) => `${(l + ':').padEnd(16)}${v}`).join('\n') +
    `\n\nTime: ${when} IST`;
  const html =
    `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111">` +
    `<h2 style="margin:0 0 12px;color:#e31e24">New ${esc(type)}</h2>` +
    `<table cellpadding="8" style="border-collapse:collapse">` +
    rows
      .map(
        ([l, v]) =>
          `<tr><td style="background:#f6f6f6;font-weight:bold;border:1px solid #e5e5e5;white-space:nowrap">${esc(l)}</td>` +
          `<td style="border:1px solid #e5e5e5">${esc(v).replace(/\n/g, '<br>')}</td></tr>`,
      )
      .join('') +
    `</table><p style="color:#777;font-size:12px">Sent from keyblocksstrategy.com · ${esc(when)} IST</p></div>`;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS.replace(/\s+/g, '') },
  });

  try {
    await transporter.sendMail({
      from: `"Keyblocks Website" <${SMTP_USER}>`,
      to: MAIL_TO,
      cc: MAIL_CC || undefined,
      replyTo: email,
      subject: `[Keyblocks] ${type}${f.name ? ' - ' + oneLine(f.name) : ''}`,
      text,
      html,
      attachments: data.file ? [data.file] : [],
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('Mail error:', e && e.message);
    return res.status(500).json({ ok: false, error: 'Mail failed' });
  }
}
