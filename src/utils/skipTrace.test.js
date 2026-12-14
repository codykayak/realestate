import assert from 'node:assert/strict';
import test from 'node:test';
import {
  applyTraceResult,
  assertSkipTraceUrl,
  estimateCost,
  leadAgentIdFor,
  postSkipTrace,
  preferredSmsPhone,
  resetSkipTraceStatusCache,
  fetchSkipTraceStatus,
} from './skipTrace.js';

test('cost estimate matches instant and enhanced prices, misses free', () => {
  assert.deepEqual(estimateCost(3, 'instant'), { count: 3, perHitUsd: 0.1, maxUsd: 0.3, missesFree: true });
  assert.equal(estimateCost(2, 'enhanced').maxUsd, 0.6);
});

test('stable id and blocked phones stay off the SMS number list', () => {
  const lead = { id: 4, address: '1 Main St', city: 'Eugene', state: 'OR', zip: '97401', phones: [] };
  const id = leadAgentIdFor(lead);
  assert.equal(leadAgentIdFor(lead), id);
  const patch = applyTraceResult(lead, {
    id,
    hit: true,
    creditsDeducted: 5,
    phones: [
      { number: '5415550100', type: 'wireless', dnc: false, litigator: false, blocked: false, carrier: 'T-MOBILE', rank: 1 },
      { number: '5415550101', type: 'landline', dnc: true, blocked: true, blockReason: 'dnc', carrier: 'X', rank: 2 },
      { number: '5415550102', type: 'voip', litigator: true, blocked: true, blockReason: 'litigator', carrier: 'V', rank: 3 },
    ],
    emails: [{ email: 'jane@example.com', rank: 1 }],
    relatives: [{ phones: [{ number: '5415550200', blocked: true }] }],
  });
  assert.equal(patch.phones.length, 1);
  assert.equal(patch.phones[0].number, '(541) 555-0100');
  assert.equal(patch.skipTrace.phones.length, 3);
  assert.equal(patch.skipTrace.relatives.length, 1);
  const next = { ...lead, ...patch };
  assert.equal(preferredSmsPhone(next).includes('0100'), true);
  assert.equal(preferredSmsPhone({ ...next, phone: '(541) 555-0101' }).includes('0100'), true);
});

test('client calls aibhive only and refuses tracerfy hosts', async () => {
  assert.throws(() => assertSkipTraceUrl('https://api.tracerfy.com/v1/api/trace/lookup/'), /AiBhive/);
  assert.throws(() => assertSkipTraceUrl('https://tracerfy.com/v1/api/trace/lookup/'), /AiBhive/);
  resetSkipTraceStatusCache();
  let called = null;
  const fetchImpl = async (url, init) => {
    called = { url, init };
    if (String(url).includes('tracerfy')) throw new Error('live tracerfy');
    return { ok: true, async json() { return { ok: true, enabled: false, configured: false, reason: 'skip tracing not configured', estimates: { missesFree: true } }; } };
  };
  const status = await fetchSkipTraceStatus(async () => 'token', fetchImpl);
  assert.equal(status.configured, false);
  assert.equal(new URL(called.url).hostname, 'aibhive.com');
  assert.equal(called.init.headers.Authorization, 'Bearer token');

  const posted = await postSkipTrace({
    ids: ['map-1'],
    seeds: { 'map-1': { address: '1 Main', city: 'Eugene', state: 'OR' } },
    mode: 'instant',
    findOwner: true,
    force: false,
    getIdToken: async () => 'token',
    fetchImpl: async (url, init) => {
      called = { url, init };
      return { ok: true, async json() { return { ok: true, results: [] }; } };
    },
  });
  assert.equal(posted.ok, true);
  assert.equal(called.url, 'https://aibhive.com/api/lead-agent/businesses/macrorei/leads/map-1/skip-trace');
  assert.equal(JSON.parse(called.init.body).findOwner, true);
});
