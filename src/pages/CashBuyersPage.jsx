import { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import ResponsiveImage from '../components/ResponsiveImage';
import { BRAND_NAME, CONTACT_EMAIL } from '../constants/brand';
import { IMG, PHONE_DISPLAY, PHONE_TEL, SITE_URL } from '../constants/images';
import { sendFormToContact } from '../utils/sendToContact';
import styles from './LandingPage.module.css';
import extra from './marketing-pages.module.css';

const MARKETS = [
  { id: 'columbia-sc', label: 'Columbia SC' },
  { id: 'spartanburg-sc', label: 'Spartanburg SC' },
  { id: 'eugene-lane-or', label: 'Eugene / Lane County OR' },
  { id: 'greensboro-nc', label: 'Greensboro / Guilford NC' },
  { id: 'winston-salem-nc', label: 'Winston-Salem / Forsyth NC' },
  { id: 'fayetteville-nc', label: 'Fayetteville / Cumberland NC' },
  { id: 'rocky-mount-nc', label: 'Rocky Mount / Nash NC' },
  { id: 'goldsboro-nc', label: 'Goldsboro / Wayne NC' },
];

const ARV_RANGES = [
  'Under $150,000',
  '$150,000 – $250,000',
  '$250,000 – $350,000',
  '$350,000 – $500,000',
  '$500,000+',
];

const REHAB_BUDGETS = [
  'Under $25,000',
  '$25,000 – $50,000',
  '$50,000 – $75,000',
  '$75,000 – $100,000',
  '$100,000+',
];

const STRATEGIES = ['Fix & Flip', 'Buy & Hold', 'Both'];

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  markets: [],
  arvRange: '',
  rehabBudget: '',
  strategy: '',
};

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Enter your full name.';
  if (!form.email.trim()) errors.email = 'Enter your email.';
  else if (!isValidEmail(form.email.trim())) errors.email = 'Enter a valid email address.';
  if (!form.phone.trim()) errors.phone = 'Enter your phone number.';
  else if (!isValidPhone(form.phone)) errors.phone = 'Enter a phone number with at least 10 digits.';
  if (!form.markets.length) errors.markets = 'Select at least one market.';
  if (!form.arvRange) errors.arvRange = 'Select an ARV range.';
  if (!form.rehabBudget) errors.rehabBudget = 'Select a rehab budget.';
  if (!form.strategy) errors.strategy = 'Select a strategy.';
  return errors;
}

export default function CashBuyersPage() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function toggleMarket(id) {
    setForm((prev) => ({
      ...prev,
      markets: prev.markets.includes(id)
        ? prev.markets.filter((market) => market !== id)
        : [...prev.markets, id],
    }));
    setErrors((prev) => ({ ...prev, markets: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setSubmitError('');
    if (Object.keys(nextErrors).length) return;

    const marketLabels = MARKETS
      .filter((market) => form.markets.includes(market.id))
      .map((market) => market.label)
      .join(', ');

    setSubmitting(true);
    try {
      await sendFormToContact({
        subject: 'Cash buyer signup — MacroREI',
        fields: {
          Name: form.name.trim(),
          Email: form.email.trim(),
          Phone: form.phone.trim(),
          'Markets of interest': marketLabels,
          'ARV range': form.arvRange,
          'Rehab budget': form.rehabBudget,
          Strategy: form.strategy,
        },
      });
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setSubmitError(err?.message || 'Could not submit the form. Please try again or call us.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <SeoHead
        title={`Cash Buyer Deal Flow | SC, NC & Oregon | ${BRAND_NAME}`}
        description="Join the MacroREI cash buyer list for off-market deal flow, distressed inventory alerts, and pre-foreclosure and tax-delinquent leads in Columbia SC, Spartanburg SC, Eugene / Lane County OR, and North Carolina secondary markets."
        path="/cash-buyers"
        keywords="cash buyers Columbia SC, Spartanburg cash buyers, Eugene Oregon investors, off-market real estate deals, pre-foreclosure leads, tax delinquent leads"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'MacroREI Cash Buyer Deal Flow',
          url: `${SITE_URL}/cash-buyers`,
          description: 'Cash buyer signup for off-market deal flow in Columbia SC, Spartanburg SC, Eugene / Lane County OR, and North Carolina.',
          about: [
            { '@type': 'City', name: 'Columbia, SC' },
            { '@type': 'City', name: 'Spartanburg, SC' },
            { '@type': 'City', name: 'Eugene, OR' },
            { '@type': 'City', name: 'Greensboro, NC' },
            { '@type': 'City', name: 'Winston-Salem, NC' },
            { '@type': 'City', name: 'Fayetteville, NC' },
            { '@type': 'City', name: 'Rocky Mount, NC' },
            { '@type': 'City', name: 'Goldsboro, NC' },
          ],
        }}
      />

      <section className={extra.pageHero}>
        <ResponsiveImage
          candidates={[IMG.hero, IMG.mapInv]}
          alt="MacroREI cash buyer off-market deal flow"
          className={extra.pageHeroImg}
        />
        <div className={extra.pageHeroOverlay} />
        <div className={`${styles.container} ${extra.pageHeroContent}`}>
          <p className={extra.breadcrumb}>
            <Link to="/">Home</Link> / Cash Buyers
          </p>
          <span className={styles.sectionLabel}>Investor deal flow</span>
          <h1 className={styles.sectionTitle}>Get MacroREI Off-Market Deals</h1>
          <p className={styles.sectionSub}>
            Distressed inventory alerts, pre-foreclosure leads, and tax-delinquent opportunities
            across Columbia SC, Spartanburg SC, Eugene / Lane County OR, and North Carolina.
          </p>
          <div className={extra.ctaRow}>
            <a href="#signup" className={styles.offerBtnMid}>Join the Cash Buyer List →</a>
            <a href={`tel:${PHONE_TEL}`} className={styles.callBtnMid}>{PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>

      <div className={`${styles.container} ${extra.innerPage} ${extra.prose}`}>
        <h2>Why cash buyers work with {BRAND_NAME}</h2>
        <p>
          We buy houses from motivated sellers, then match the deals that fit an investor buy box.
          Tell us the markets and criteria you actually buy, and we will send off-market inventory
          instead of a generic blast list.
        </p>
        <div className={extra.statGrid}>
          <div className={extra.statCard}>
            <p className={extra.statLabel}>Off-market deal flow</p>
            <p className={extra.statValue}>Direct</p>
            <p className={extra.statDetail}>Seller conversations that never hit the MLS, packaged for cash buyers who can close.</p>
          </div>
          <div className={extra.statCard}>
            <p className={extra.statLabel}>Distressed inventory</p>
            <p className={extra.statValue}>Alerts</p>
            <p className={extra.statDetail}>Pre-foreclosure and tax-delinquent leads in the markets you select, not a national dump.</p>
          </div>
          <div className={extra.statCard}>
            <p className={extra.statLabel}>Buy box match</p>
            <p className={extra.statValue}>ARV</p>
            <p className={extra.statDetail}>We use your ARV range, rehab budget, and flip or hold strategy to filter what we send.</p>
          </div>
        </div>

        <h3>Markets covered</h3>
        <div className={extra.cityLinkGrid}>
          <Link to="/south-carolina" className={extra.cityLinkCard}>
            <strong>Columbia, SC</strong>
            <span>Richland &amp; Lexington counties</span>
          </Link>
          <Link to="/south-carolina/spartanburg" className={extra.cityLinkCard}>
            <strong>Spartanburg, SC</strong>
            <span>Spartanburg County / Upstate</span>
          </Link>
          <Link to="/we-buy-houses/eugene-or" className={extra.cityLinkCard}>
            <strong>Eugene / Lane County, OR</strong>
            <span>Eugene, Springfield, and Lane County</span>
          </Link>
          <Link to="/north-carolina" className={extra.cityLinkCard}>
            <strong>North Carolina</strong>
            <span>Greensboro, Winston-Salem, Fayetteville, Rocky Mount, Goldsboro</span>
          </Link>
        </div>

        <div id="signup" className={`${extra.formCard} ${extra.cashBuyerAnchor}`}>
          <span className={styles.sectionLabel}>Buyer signup</span>
          <h2 style={{ marginTop: 8, color: 'var(--nw-text)' }}>Tell us your buy box</h2>
          <p>We use this to match off-market, pre-foreclosure, and tax-delinquent leads to the markets you buy.</p>

          {submitted ? (
            <div className={extra.confirmBox} role="status">
              <strong>You are on the cash buyer list.</strong>
              <p>
                We received your markets and buy box. We will follow up at {form.email || 'your email'} or{' '}
                {form.phone || 'your phone'} when a matching deal is ready. Questions? Email {CONTACT_EMAIL}.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className={extra.formGrid}>
                <div className={extra.formFull}>
                  <label className={extra.formLabel} htmlFor="cb-name">Full Name</label>
                  <input
                    id="cb-name"
                    className={extra.formInput}
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    autoComplete="name"
                    required
                  />
                  {errors.name && <p className={extra.fieldError}>{errors.name}</p>}
                </div>
                <div>
                  <label className={extra.formLabel} htmlFor="cb-email">Email</label>
                  <input
                    id="cb-email"
                    className={extra.formInput}
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    autoComplete="email"
                    required
                  />
                  {errors.email && <p className={extra.fieldError}>{errors.email}</p>}
                </div>
                <div>
                  <label className={extra.formLabel} htmlFor="cb-phone">Phone</label>
                  <input
                    id="cb-phone"
                    className={extra.formInput}
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    autoComplete="tel"
                    required
                  />
                  {errors.phone && <p className={extra.fieldError}>{errors.phone}</p>}
                </div>
                <div className={extra.formFull}>
                  <p className={extra.formLabel}>Markets of Interest</p>
                  <div className={extra.checkGrid}>
                    {MARKETS.map((market) => (
                      <label key={market.id} className={extra.checkItem}>
                        <input
                          type="checkbox"
                          checked={form.markets.includes(market.id)}
                          onChange={() => toggleMarket(market.id)}
                        />
                        {market.label}
                      </label>
                    ))}
                  </div>
                  {errors.markets && <p className={extra.fieldError}>{errors.markets}</p>}
                </div>
                <div>
                  <label className={extra.formLabel} htmlFor="cb-arv">ARV Range</label>
                  <select
                    id="cb-arv"
                    className={extra.formSelect}
                    value={form.arvRange}
                    onChange={(e) => updateField('arvRange', e.target.value)}
                    required
                  >
                    <option value="">Select ARV range</option>
                    {ARV_RANGES.map((range) => <option key={range} value={range}>{range}</option>)}
                  </select>
                  {errors.arvRange && <p className={extra.fieldError}>{errors.arvRange}</p>}
                </div>
                <div>
                  <label className={extra.formLabel} htmlFor="cb-rehab">Rehab Budget</label>
                  <select
                    id="cb-rehab"
                    className={extra.formSelect}
                    value={form.rehabBudget}
                    onChange={(e) => updateField('rehabBudget', e.target.value)}
                    required
                  >
                    <option value="">Select rehab budget</option>
                    {REHAB_BUDGETS.map((budget) => <option key={budget} value={budget}>{budget}</option>)}
                  </select>
                  {errors.rehabBudget && <p className={extra.fieldError}>{errors.rehabBudget}</p>}
                </div>
                <div className={extra.formFull}>
                  <label className={extra.formLabel} htmlFor="cb-strategy">Strategy</label>
                  <select
                    id="cb-strategy"
                    className={extra.formSelect}
                    value={form.strategy}
                    onChange={(e) => updateField('strategy', e.target.value)}
                    required
                  >
                    <option value="">Select strategy</option>
                    {STRATEGIES.map((strategy) => <option key={strategy} value={strategy}>{strategy}</option>)}
                  </select>
                  {errors.strategy && <p className={extra.fieldError}>{errors.strategy}</p>}
                </div>
              </div>
              {submitError && <p className={extra.fieldError}>{submitError}</p>}
              <div className={extra.ctaRow}>
                <button type="submit" className={styles.offerBtnMid} disabled={submitting}>
                  {submitting ? 'Sending…' : 'Join the Cash Buyer List →'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
