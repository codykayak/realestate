import { useEffect, useState } from 'react';
import {
  applyTraceResult,
  estimateCost,
  fetchSkipTraceStatus,
  formatUsd,
  leadAgentIdFor,
  pollSkipTraceQueue,
  postSkipTrace,
  seedFor,
} from '../utils/skipTrace';
import styles from './SkipTraceControls.module.css';

export default function SkipTraceControls({ leads = [], onUpdateLead, getIdToken, label = 'Skip trace', compact = false, hideStatus = false }) {
  const list = (leads || []).filter(Boolean);
  const [status, setStatus] = useState(null);
  const [statusError, setStatusError] = useState('');
  const [open, setOpen] = useState(false);
  const [force, setForce] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let cancelled = false;
    if (!getIdToken) return undefined;
    fetchSkipTraceStatus(getIdToken)
      .then((body) => { if (!cancelled) setStatus(body); })
      .catch((err) => { if (!cancelled) setStatusError(err.message || 'Skip tracing is unavailable'); });
    return () => { cancelled = true; };
  }, [getIdToken]);

  if (!list.length || !getIdToken) return null;

  const ready = Boolean(status?.enabled);
  const reason = statusError
    || status?.reason
    || (!status ? 'Checking skip tracing…' : '');
  const cost = estimateCost(list);
  const anyTraced = list.some((lead) => lead.skipTrace?.tracedAt);
  const single = list.length === 1 ? list[0] : null;
  const shownPhones = single?.skipTrace?.phones || [];

  async function confirm() {
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const prepared = [];
      const missing = [];
      for (const lead of list) {
        const id = leadAgentIdFor(lead);
        if (!id) missing.push(lead);
        else prepared.push({ lead, id });
      }
      if (!prepared.length) {
        setError('Each lead needs a street, city, and state before it can be skip traced.');
        return;
      }
      const seeds = {};
      for (const row of prepared) seeds[row.id] = seedFor(row.lead);
      let body = await postSkipTrace({
        ids: prepared.map((row) => row.id),
        seeds,
        force,
        getIdToken,
      });
      const deadline = Date.now() + 180000;
      const queues = (body.queues || []).map((queue) => ({ ...queue }));
      while (body.pending && Date.now() < deadline) {
        await new Promise((resolve) => setTimeout(resolve, 3000));
        const finished = (body.results || []).filter((result) => !result.pending);
        const arrived = [];
        let still = false;
        for (const queue of queues) {
          if (!queue.pending) continue;
          const next = await pollSkipTraceQueue(queue.id, getIdToken);
          if (next.pending) still = true;
          else {
            queue.pending = false;
            arrived.push(...(next.results || []));
          }
        }
        body = { ...body, pending: still, queues, results: [...finished, ...arrived] };
      }
      const results = body.results || (body.result ? [body.result] : []);
      let applied = 0;
      const problems = [];
      for (const result of results) {
        const row = prepared.find((item) => item.id === result.id);
        if (!row || result.pending) continue;
        if (result.ok) {
          onUpdateLead(row.lead.id, applyTraceResult({ ...row.lead, leadAgentId: row.id }, result));
          applied += 1;
        } else if (result.error) problems.push(result.error);
      }
      if (body.pending) problems.push('Skip trace is still running. Leave this lead and try again in a minute.');
      if (missing.length) problems.push(`${missing.length} lead${missing.length === 1 ? '' : 's'} need a street, city, and state.`);
      if (body.error && !applied) problems.unshift(body.error);
      if (problems.length && !applied) setError(problems[0]);
      else {
        setNotice(applied ? `Skip trace finished for ${applied} lead${applied === 1 ? '' : 's'}.` : (problems[0] || 'Nothing was traced.'));
        if (problems.length && applied) setError(problems[0]);
        if (applied) setOpen(false);
      }
    } catch (err) {
      setError(err.message || 'Skip trace failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={compact ? styles.compact : styles.wrap}>
      <button
        type="button"
        className={styles.btn}
        disabled={!ready || busy}
        title={ready ? 'Look up phone numbers. You will confirm the cost first.' : reason}
        onClick={() => { setError(''); setOpen(true); }}
      >
        {label}{list.length > 1 ? ` (${list.length})` : ''}
      </button>
      {!hideStatus && !ready && reason ? <p className={styles.reason}>{reason}</p> : null}
      {!hideStatus && notice ? <p className={styles.notice}>{notice}</p> : null}
      {!hideStatus && error && !open ? <p className={styles.error}>{error}</p> : null}

      {!compact && shownPhones.length > 0 && (
        <ul className={styles.phones}>
          {single?.skipTrace?.deceased ? <li className={styles.deceased}>Owner flagged deceased</li> : null}
          {shownPhones.map((phone) => (
            <li key={`${phone.number}-${phone.rank}`}>
              <span>{phone.number}</span>
              {phone.type ? <span className={styles.type}>{phone.type}</span> : null}
              {phone.carrier ? <span className={styles.carrier}>{phone.carrier}</span> : null}
              {phone.dnc ? <span className={styles.badge}>DNC</span> : null}
              {phone.litigator ? <span className={styles.badge}>Litigator</span> : null}
              {phone.blocked ? <span className={styles.blocked}>Blocked</span> : null}
            </li>
          ))}
          {(single?.skipTrace?.relatives || []).map((rel) => (
            <li key={rel.fullName || rel.rank} className={styles.relative}>
              Relative: {rel.fullName || `${rel.firstName || ''} ${rel.lastName || ''}`.trim()}
              {(rel.phones || []).map((phone) => (
                <span key={phone.number} className={styles.relPhone}>
                  {phone.number}
                  {phone.dnc ? <span className={styles.badge}>DNC</span> : null}
                  {phone.litigator ? <span className={styles.badge}>Litigator</span> : null}
                </span>
              ))}
            </li>
          ))}
        </ul>
      )}

      {open && (
        <div className={styles.overlay} role="presentation" onClick={() => !busy && setOpen(false)}>
          <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="skip-trace-title" onClick={(e) => e.stopPropagation()}>
            <h2 id="skip-trace-title">Skip trace {list.length} lead{list.length === 1 ? '' : 's'}?</h2>
            <p>
              Estimated cost if every lookup hits: <strong>{formatUsd(cost.maxUsd)}</strong>. Misses are free.
            </p>
            <p className={styles.fine}>
              A lead with an owner name uses Normal skip trace at {formatUsd(cost.normalUsd)} per hit
              {cost.normal ? ` (${cost.normal} selected)` : ''}.
              A lead with only an address uses Advanced skip trace at {formatUsd(cost.advancedUsd)} per hit
              {cost.advanced ? ` (${cost.advanced} selected)` : ''}.
            </p>
            {anyTraced && (
              <label className={styles.choice}>
                <input type="checkbox" checked={force} onChange={(e) => setForce(e.target.checked)} />
                Trace again even if this lead was already traced
              </label>
            )}
            <p className={styles.fine}>Numbers flagged DNC or TCPA litigator are saved with a badge and are not added to the texting queue.</p>
            {error ? <p className={styles.error}>{error}</p> : null}
            <div className={styles.actions}>
              <button type="button" className={styles.cancel} disabled={busy} onClick={() => setOpen(false)}>Cancel</button>
              <button type="button" className={styles.confirm} disabled={busy} onClick={confirm}>
                {busy ? 'Tracing…' : `Confirm ${formatUsd(cost.maxUsd)} max`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
