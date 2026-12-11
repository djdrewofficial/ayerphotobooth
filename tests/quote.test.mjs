import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost, validate } from '../functions/api/quote.js';

const future = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);

function form(overrides = {}) {
  const f = new FormData();
  const base = {
    name: 'Maria Lopez',
    email: 'Maria@Example.com',
    phone: '(305) 555-0199',
    eventDate: future,
    eventType: 'Quinceañera',
    hours: '3 hours',
    venue: 'Coral Gables',
    guests: '150',
    message: 'Pink and gold theme',
    smsConsent: 'yes',
    ...overrides,
  };
  for (const [k, v] of Object.entries(base)) if (v !== undefined) f.append(k, v);
  if (!('booths' in overrides)) {
    f.append('booths', 'Open-Air Booth');
    f.append('booths', '360 Video Booth');
  }
  return f;
}

function req(body, json = true) {
  return new Request('https://ayerphotobooth.com/api/quote', {
    method: 'POST',
    body,
    headers: json ? { accept: 'application/json', referer: 'https://ayerphotobooth.com/get-a-quote/' } : {},
  });
}

let calls;
const realFetch = globalThis.fetch;
beforeEach(() => {
  calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    if (String(url).includes('turnstile')) return Response.json({ success: init.body.get('response') === 'good' });
    return new Response('ok', { status: 200 });
  };
});
afterEach(() => { globalThis.fetch = realFetch; });

const env = { GHL_WEBHOOK_URL: 'https://hooks.example.test/ghl' };

test('valid request is forwarded to the webhook', async () => {
  const res = await onRequestPost({ request: req(form()), env });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, env.GHL_WEBHOOK_URL);
  const p = JSON.parse(calls[0].init.body);
  assert.equal(p.first_name, 'Maria');
  assert.equal(p.last_name, 'Lopez');
  assert.equal(p.email, 'maria@example.com');
  assert.equal(p.booths, 'Open-Air Booth, 360 Video Booth');
  assert.equal(p.sms_consent, true);
  assert.match(p.sms_consent_text, /STOP/);
  assert.equal(p.brand, 'Ayer Photo Booth');
});

test('no-JS submit redirects to thank-you', async () => {
  const res = await onRequestPost({ request: req(form(), false), env });
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('location'), '/thank-you/');
});

test('invalid fields are reported and nothing is sent', async () => {
  const res = await onRequestPost({
    request: req(form({ email: 'nope', phone: '123', eventType: 'Rave', eventDate: '2001-01-01' })),
    env,
  });
  assert.equal(res.status, 400);
  const j = await res.json();
  assert.equal(j.error, 'invalid');
  assert.deepEqual(j.fields.sort(), ['email', 'eventDate', 'eventType', 'phone']);
  assert.equal(calls.length, 0);
});

test('no-JS invalid submit redirects back with an error code', async () => {
  const res = await onRequestPost({ request: req(form({ name: '' }), false), env });
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('location'), '/get-a-quote/?error=invalid');
});

test('honeypot submissions are silently dropped', async () => {
  const res = await onRequestPost({ request: req(form({ company: 'Spam Inc' })), env });
  assert.equal(res.status, 200);
  assert.equal(calls.length, 0);
});

test('missing webhook config fails loudly instead of losing the lead', async () => {
  const res = await onRequestPost({ request: req(form()), env: {} });
  assert.equal(res.status, 503);
  assert.equal((await res.json()).error, 'unavailable');
});

test('webhook failure is surfaced to the visitor', async () => {
  globalThis.fetch = async () => new Response('nope', { status: 500 });
  const res = await onRequestPost({ request: req(form()), env });
  assert.equal(res.status, 502);
  assert.equal((await res.json()).error, 'failed');
});

test('turnstile is enforced when a secret is configured', async () => {
  const tEnv = { ...env, TURNSTILE_SECRET_KEY: 'secret' };
  const bad = await onRequestPost({ request: req(form({ 'cf-turnstile-response': 'bad' })), env: tEnv });
  assert.equal(bad.status, 400);
  assert.equal((await bad.json()).error, 'antispam');
  calls = [];
  const good = await onRequestPost({ request: req(form({ 'cf-turnstile-response': 'good' })), env: tEnv });
  assert.equal(good.status, 200);
  assert.equal(calls.filter((c) => c.url === env.GHL_WEBHOOK_URL).length, 1);
});

test('optional fields may be blank; today is accepted', () => {
  const today = new Date().toISOString().slice(0, 10);
  const { bad } = validate(form({ hours: '', guests: '', message: '', smsConsent: undefined, eventDate: today, booths: undefined }));
  assert.deepEqual(bad, []);
});

test('booth hours must be a listed option; 2 hours is rejected', () => {
  assert.deepEqual(validate(form({ hours: '3 hours' })).bad, []);
  assert.deepEqual(validate(form({ hours: '4 hours' })).bad, []);
  assert.deepEqual(validate(form({ hours: '5+ hours' })).bad, []);
  assert.deepEqual(validate(form({ hours: '2 hours' })).bad, ['hours']);
});
