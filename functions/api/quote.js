// POST /api/quote - Cloudflare Pages Function for the "Get a Quote" form.
//
// Validates the request, checks Cloudflare Turnstile (when configured), and
// forwards the lead as JSON to a GoHighLevel inbound-webhook workflow.
//
// Environment (Cloudflare Pages → Settings → Variables and Secrets):
//   GHL_WEBHOOK_URL       (secret, required)  GoHighLevel inbound webhook URL
//   TURNSTILE_SECRET_KEY  (secret, optional)  enables the Turnstile check
//
// The form posts with `Accept: application/json` when JavaScript is on and
// gets JSON back ({ ok } or { ok:false, error, fields }). Without JavaScript
// it gets a 303 redirect to /thank-you/ or back to /get-a-quote/?error=<code>.

import { EVENT_TYPES, HOURS, SMS_CONSENT } from '../../src/lib/quote-options.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export function validate(form, now = new Date()) {
  const get = (k, max) => str(form.get(k), max);
  const data = {
    name: get('name', 120),
    email: get('email', 200).toLowerCase(),
    phone: get('phone', 40),
    eventDate: get('eventDate', 10),
    eventType: get('eventType', 60),
    hours: get('hours', 20),
    venue: get('venue', 200),
    guests: get('guests', 6),
    booths: form.getAll('booths').map((b) => str(b, 60)).filter(Boolean).slice(0, 10),
    message: get('message', 2000),
    smsConsent: form.get('smsConsent') === 'yes',
  };

  const bad = [];
  if (!data.name) bad.push('name');
  if (!EMAIL_RE.test(data.email)) bad.push('email');
  const digits = data.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) bad.push('phone');
  if (!DATE_RE.test(data.eventDate) || Number.isNaN(Date.parse(data.eventDate))) {
    bad.push('eventDate');
  } else {
    // Allow "today" in any US timezone: compare against yesterday (UTC).
    const yesterday = new Date(now.getTime() - 86400000).toISOString().slice(0, 10);
    if (data.eventDate < yesterday) bad.push('eventDate');
  }
  if (!EVENT_TYPES.includes(data.eventType)) bad.push('eventType');
  if (data.hours && !HOURS.includes(data.hours)) bad.push('hours');
  if (!data.venue) bad.push('venue');
  if (data.guests) {
    const n = Number(data.guests);
    if (!Number.isInteger(n) || n < 1 || n > 5000) bad.push('guests');
  }
  return { data, bad };
}

export function toPayload(data, request) {
  const [firstName, ...rest] = data.name.split(/\s+/);
  return {
    first_name: firstName,
    last_name: rest.join(' '),
    full_name: data.name,
    email: data.email,
    phone: data.phone,
    event_date: data.eventDate,
    event_type: data.eventType,
    booth_hours: data.hours,
    venue: data.venue,
    guest_count: data.guests,
    booths: data.booths.join(', '),
    message: data.message,
    sms_consent: data.smsConsent,
    sms_consent_text: data.smsConsent ? SMS_CONSENT : '',
    brand: 'Ayer Photo Booth',
    source: 'ayerphotobooth.com quote form',
    tags: ['Ayer Photo Booth', 'Website Quote'],
    page: request.headers.get('referer') || '',
    submitted_at: new Date().toISOString(),
  };
}

async function verifyTurnstile(secret, token, ip) {
  if (!token) return false;
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const j = await r.json();
    return j.success === true;
  } catch {
    return false;
  }
}

export async function onRequestPost({ request, env }) {
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  const reply = (status, body) => {
    if (wantsJson) {
      return new Response(JSON.stringify(body), {
        status,
        headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
      });
    }
    const to = body.ok ? '/thank-you/' : `/get-a-quote/?error=${encodeURIComponent(body.error)}`;
    return new Response(null, { status: 303, headers: { location: to } });
  };

  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(400, { ok: false, error: 'invalid', fields: [] });
  }

  // Honeypot: bots fill the hidden "company" field. Pretend it worked.
  if (str(form.get('company'), 200)) return reply(200, { ok: true });

  const { data, bad } = validate(form);
  if (bad.length) return reply(400, { ok: false, error: 'invalid', fields: bad });

  if (env.TURNSTILE_SECRET_KEY) {
    const ok = await verifyTurnstile(
      env.TURNSTILE_SECRET_KEY,
      str(form.get('cf-turnstile-response'), 4096),
      request.headers.get('cf-connecting-ip'),
    );
    if (!ok) return reply(400, { ok: false, error: 'antispam' });
  }

  if (!env.GHL_WEBHOOK_URL) {
    console.error('quote: GHL_WEBHOOK_URL is not configured');
    return reply(503, { ok: false, error: 'unavailable' });
  }

  try {
    const r = await fetch(env.GHL_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(toPayload(data, request)),
    });
    if (!r.ok) {
      console.error('quote: webhook responded', r.status);
      return reply(502, { ok: false, error: 'failed' });
    }
  } catch (err) {
    console.error('quote: webhook error', err);
    return reply(502, { ok: false, error: 'failed' });
  }

  return reply(200, { ok: true });
}

export function onRequestGet() {
  return new Response(null, { status: 303, headers: { location: '/get-a-quote/' } });
}
