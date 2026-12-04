/* Vérifie le relais sans rien envoyer : ntfy et l'API Claude sont simulés.
   Lancer : npm run check */
import assert from 'node:assert/strict';
import worker from './src/worker.js';

const env = { NTFY_TOPIC: 'canal-secret', ANTHROPIC_API_KEY: 'sk-test', ALLOWED_ORIGINS: 'https://timal-75.github.io' };
const SITE = 'https://timal-75.github.io';
let calls, ntfyOk, ai;   // ai : texte renvoyé par le faux Claude, ou 'down', ou 'refusal'

globalThis.fetch = async (input, init = {}) => {
  const url = String(input.url || input), body = JSON.parse(init.body);
  calls.push({ url, body });
  if (url.startsWith('https://ntfy.sh')) return new Response('{}', { status: ntfyOk ? 200 : 500 });
  if (url.startsWith('https://api.anthropic.com/v1/messages')) {
    const h = { 'content-type': 'application/json' };
    if (ai === 'down') return new Response(JSON.stringify({ type: 'error', error: { type: 'api_error', message: 'panne' } }), { status: 500, headers: h });
    const refused = ai === 'refusal';
    return new Response(JSON.stringify({ id: 'msg_1', type: 'message', role: 'assistant', model: body.model, content: refused ? [] : [{ type: 'text', text: ai }],
      stop_reason: refused ? 'refusal' : 'end_turn', stop_sequence: null, usage: { input_tokens: 1, output_tokens: 1 } }), { headers: h });
  }
  throw new Error('appel inattendu : ' + url);
};

const call = async (payload, { origin = SITE, method = 'POST' } = {}) => {
  calls = [];
  const res = await worker.fetch(new Request('https://relais.test/', { method, headers: origin ? { Origin: origin } : {}, body: method === 'POST' ? JSON.stringify(payload) : undefined }), env);
  return { res, data: res.status === 204 ? null : await res.json(), ntfy: calls.find(c => c.url.includes('ntfy.sh')), claude: calls.find(c => c.url.includes('anthropic.com')) };
};
const own = { message: 'Elle t’écrit : « j’ai raté mon exam »', priority: 4, own: 'j’ai raté mon exam', lang: 'fr', nick: 'chérie' };

ntfyOk = true; ai = 'Il a ton message, chérie.';

let r = await call(null, { method: 'OPTIONS' });
assert.equal(r.res.status, 204); assert.equal(r.res.headers.get('Access-Control-Allow-Origin'), SITE);

r = await call(own, { origin: 'https://ailleurs.example' });
assert.equal(r.res.status, 403); assert.equal(calls.length, 0, 'un autre site ne déclenche rien');

r = await call({ message: 'Elle a besoin d’un câlin', priority: 5, lang: 'fr' });
assert.deepEqual(r.data, { ok: true, reply: null });
assert.equal(r.ntfy.body.topic, 'canal-secret'); assert.equal(r.ntfy.body.priority, 5);
assert.equal(r.claude, undefined, 'un message tout prêt n’appelle pas Claude');

r = await call(own);
assert.deepEqual(r.data, { ok: true, reply: 'Il a ton message, chérie.' });
assert.equal(r.ntfy.body.message, own.message);
assert.equal(r.claude.body.model, 'claude-opus-5-5'); assert.equal(r.claude.body.fallbacks, 'default'); assert.equal(r.claude.body.output_config.effort, 'low');
assert.match(r.claude.body.messages[0].content, /j’ai raté mon exam/); assert.match(r.claude.body.messages[0].content, /français/);

for (const mode of ['down', 'refusal']) { ai = mode; r = await call(own); assert.deepEqual(r.data, { ok: true, reply: null }, `Claude ${mode} : notification partie, phrase de secours`); }

ai = 'ok'; ntfyOk = false; r = await call(own); assert.equal(r.res.status, 502); assert.equal(r.data.ok, false);
ntfyOk = true;

r = await call({ ...own, own: 'x'.repeat(241) }); assert.equal(r.res.status, 400);
r = await call({ priority: 4 }); assert.equal(r.res.status, 400);

calls = []; const noKey = await worker.fetch(new Request('https://relais.test/', { method: 'POST', headers: { Origin: SITE }, body: JSON.stringify(own) }), { ...env, ANTHROPIC_API_KEY: undefined });
assert.deepEqual(await noKey.json(), { ok: true, reply: null }); assert.equal(calls.length, 1, 'sans clé : seulement la notification');

console.log('relais : tout est bon');
