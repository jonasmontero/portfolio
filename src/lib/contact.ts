// Validation and delivery for the contact form, kept apart from the route so
// the rules can be read (and tested) without the HTTP plumbing around them.

import nodemailer from 'nodemailer';

export interface ContactMessage {
  name: string;
  email: string;
  company: string;
  message: string;
}

export type Parsed =
  | { ok: true; value: ContactMessage }
  | { ok: false; reason: 'spam' | 'invalid' };

const LIMITS = { name: 120, email: 254, company: 160, message: 5000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Header fields must be single-line. Nodemailer already refuses CR/LF in
// addresses, but the subject is built from the visitor's name, so strip here too.
function oneLine(value: string): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim();
}

function field(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === 'string' ? value : '';
}

export function parseContact(form: FormData): Parsed {
  // Honeypot: hidden from people, filled in by naive bots. Report success to
  // the bot (the route redirects to the same page) so it learns nothing.
  if (field(form, 'website') !== '') {
    return { ok: false, reason: 'spam' };
  }

  const name = oneLine(field(form, 'name'));
  const email = oneLine(field(form, 'email'));
  const company = oneLine(field(form, 'company'));
  const message = field(form, 'message').trim();

  const valid =
    name.length > 0 && name.length <= LIMITS.name &&
    email.length <= LIMITS.email && EMAIL.test(email) &&
    company.length <= LIMITS.company &&
    message.length >= 10 && message.length <= LIMITS.message;

  return valid ? { ok: true, value: { name, email, company, message } } : { ok: false, reason: 'invalid' };
}

interface SmtpConfig {
  host: string;
  port: number;
  user: string;
  pass: string;
  to: string;
}

// Read on every call, from process.env, on purpose: `import.meta.env` would be
// inlined at build time, and the SMTP password must never end up in the image.
function smtpConfig(): SmtpConfig {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  const missing = Object.entries({ SMTP_HOST, SMTP_USER, SMTP_PASS, CONTACT_TO })
    .filter(([, value]) => !value)
    .map(([key]) => key);
  if (missing.length > 0) {
    throw new Error(`Contact form is not configured, missing: ${missing.join(', ')}`);
  }
  return {
    host: SMTP_HOST!,
    port: Number(SMTP_PORT || 465),
    user: SMTP_USER!,
    pass: SMTP_PASS!,
    to: CONTACT_TO!,
  };
}

export async function sendContact(msg: ContactMessage, ip: string): Promise<void> {
  const config = smtpConfig();
  const transport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    // 465 is implicit TLS; 587 starts plain and upgrades, and requireTLS makes
    // sure it never falls back to sending the password in the clear.
    secure: config.port === 465,
    requireTLS: config.port !== 465,
    auth: { user: config.user, pass: config.pass },
  });

  const company = msg.company ? `Company: ${msg.company}\n` : '';
  await transport.sendMail({
    // ⚠️ Zoho rejects a From that is not the authenticated mailbox, so the
    // visitor goes in Reply-To. Hitting Reply answers them directly.
    from: { name: 'jonasmontero.com', address: config.user },
    to: config.to,
    replyTo: { name: msg.name, address: msg.email },
    subject: `Website contact: ${msg.name}`,
    text: `Name: ${msg.name}\nEmail: ${msg.email}\n${company}IP: ${ip}\n\n${msg.message}\n`,
  });
}

// Per-IP limit kept in memory. Good enough for one container: it resets on
// deploy, and that is acceptable for a contact form. Not shared across replicas.
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

export function rateLimited(ip: string, now = Date.now()): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 10_000) hits.clear();
  return false;
}
