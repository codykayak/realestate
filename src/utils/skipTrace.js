/** Pure helpers for MacroREI skip trace. No network. */

const API_BASE = import.meta.env?.VITE_AIBHIVE_API || 'https://aibhive.com';
export const INSTANT_USD = 0.1;
export const ENHANCED_USD = 0.3;

export function apiBase() {
  return String(API_BASE).replace(/\/$/, '');
}

export function assertSkipTraceUrl(url) {
  const host = new URL(url).hostname.toLowerCase();
  if (host === 'tracerfy.com' || host === 'api.tracerfy.com' || host.endsWith('.tracerfy.com')) {
    throw new Error('skip tracing must stay on the AiBhive server');
  }
}

export function digits(value) {
  const d = String(value || '').replace(/\D/g, '');
  if (d.length === 11 && d.startsWith('1')) return d.slice(1);
  return d.length === 10 ? d : '';
}

export function leadAgentIdFor(lead) {
  const existing = String(lead?.leadAgentId || '');
  if (/^[A-Za-z0-9_.:-]{1,80}$/.test(existing)) return existing;
  const street = String(lead?.address || '').trim().toLowerCase();
  const city = String(lead?.city || '').trim().toLowerCase();
  const state = String(lead?.state || '').trim().toLowerCase();
  const zip = String(lead?.zip || '').trim();
  if (!street || !city || !state) return '';
  const key = `${street}|${city}|${state}|${zip}`;
  let h = 2166136261;
  for (let i = 0; i < key.length; i += 1) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `map-${(h >>> 0).toString(16)}`;
}

export function estimateCost(count, mode) {
  const n = Math.max(0, Number(count) || 0);
  const perHitUsd = mode === 'enhanced' ? ENHANCED_USD : INSTANT_USD;
  return {
    count: n,
    perHitUsd,
    maxUsd: Math.round(n * perHitUsd * 100) / 100,
    missesFree: true,
  };
}

export function formatUsd(n) {
  return `$${Number(n || 0).toFixed(2)}`;
}

function formatDisplay(number) {
  const d = digits(number);
  if (d.length !== 10) return String(number || '');
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export function applyTraceResult(lead, result) {
  const phones = Array.isArray(result?.phones) ? result.phones : [];
  const existing = Array.isArray(lead?.phones) ? lead.phones : [];
  const seen = new Set(existing.map((p) => digits(p.number || p.phone || p)));
  const added = [];
  for (const p of phones) {
    if (p.blocked || p.dnc || p.litigator) continue;
    const key = digits(p.number || p.phone);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    const type = p.type || '';
    added.push({
      label: type === 'wireless' ? 'Cell' : type === 'voip' ? 'VoIP' : type === 'landline' ? 'Landline' : 'Phone',
      number: formatDisplay(p.number || p.phone),
      type,
      carrier: p.carrier || '',
      rank: p.rank ?? null,
      blocked: false,
    });
  }
  const email = lead?.email || result?.emails?.[0]?.email || '';
  return {
    leadAgentId: result?.id || lead?.leadAgentId || leadAgentIdFor(lead),
    skipTrace: {
      tracedAt: result?.tracedAt || null,
      mode: result?.mode || null,
      hit: Boolean(result?.hit),
      creditsDeducted: Number(result?.creditsDeducted || 0),
      deceased: Boolean(result?.deceased),
      emails: result?.emails || [],
      relatives: result?.relatives || [],
      phones,
      skipped: result?.skipped || null,
    },
    phones: [...existing, ...added],
    ...(lead?.phone || !added[0] ? {} : { phone: added[0].number }),
    ...(lead?.email || !email ? {} : { email }),
  };
}

export function preferredSmsPhone(lead) {
  const blocked = new Set(
    (lead?.skipTrace?.phones || []).filter((p) => p.blocked || p.dnc || p.litigator).map((p) => digits(p.number || p.phone)),
  );
  const candidates = [];
  if (lead?.phone) candidates.push(lead.phone);
  for (const p of lead?.phones || []) candidates.push(p.number || p);
  return candidates.find((n) => n && !blocked.has(digits(n))) || '';
}

export function seedFor(lead) {
  return {
    name: lead?.name || '',
    address: lead?.address || '',
    city: lead?.city || '',
    state: lead?.state || '',
    zip: lead?.zip || '',
    propertyAddress: [lead?.address, lead?.city, lead?.state, lead?.zip].filter(Boolean).join(', '),
    firstName: lead?.firstName || '',
    lastName: lead?.lastName || '',
  };
}

let statusPromise = null;

export function resetSkipTraceStatusCache() {
  statusPromise = null;
}

export async function fetchSkipTraceStatus(getIdToken, fetchImpl = globalThis.fetch) {
  if (!statusPromise) {
    statusPromise = requestStatus(getIdToken, fetchImpl).catch((err) => {
      statusPromise = null;
      throw err;
    });
  }
  return statusPromise;
}

async function requestStatus(getIdToken, fetchImpl) {
  const token = await getIdToken();
  const url = `${apiBase()}/api/lead-agent/businesses/macrorei/skip-trace/status`;
  assertSkipTraceUrl(url);
  const res = await fetchImpl(url, { headers: { Authorization: `Bearer ${token}` } });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(json.error || 'Could not check skip tracing');
    err.status = res.status;
    throw err;
  }
  return json;
}

export async function postSkipTrace({
  ids,
  seeds,
  mode,
  findOwner,
  force,
  getIdToken,
  fetchImpl = globalThis.fetch,
}) {
  const token = await getIdToken();
  const list = [...ids];
  const url = list.length === 1
    ? `${apiBase()}/api/lead-agent/businesses/macrorei/leads/${encodeURIComponent(list[0])}/skip-trace`
    : `${apiBase()}/api/lead-agent/businesses/macrorei/leads/skip-trace`;
  assertSkipTraceUrl(url);
  const body = list.length === 1
    ? { mode, findOwner, force, lead: seeds[list[0]] }
    : { leadIds: list, leads: seeds, mode, findOwner, force };
  const res = await fetchImpl(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok && !json.results) {
    const err = new Error(json.error || 'Skip trace failed');
    err.status = res.status;
    throw err;
  }
  return json;
}
