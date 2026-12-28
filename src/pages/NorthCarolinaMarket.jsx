import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import ResponsiveImage from '../components/ResponsiveImage';
import OfferLink from '../components/OfferLink';
import { BRAND_NAME, CONTACT_EMAIL } from '../constants/brand';
import { IMG, PHONE_TEL, PHONE_DISPLAY, SITE_URL } from '../constants/images';
import {
  NORTH_CAROLINA_MARKET_PATH,
  NORTH_CAROLINA_TOP50_LIST_ANCHOR,
  NORTH_CAROLINA_TOP50_LIST_URL,
  isExternalMarketUrl,
} from '../constants/markets';
import { NC_DEMAND_DRIVERS, NC_MARKET_STATS, ncCities } from '../data/northCarolina';
import styles from './LandingPage.module.css';
import extra from './marketing-pages.module.css';

function Top50ListCta({ className, children }) {
  if (isExternalMarketUrl(NORTH_CAROLINA_TOP50_LIST_URL)) {
    return (
      <a href={NORTH_CAROLINA_TOP50_LIST_URL} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <a href={`#${NORTH_CAROLINA_TOP50_LIST_ANCHOR}`} className={className}>
      {children}
    </a>
  );
}

export default function NorthCarolinaMarket() {
  const pageUrl = `${SITE_URL}${NORTH_CAROLINA_MARKET_PATH}`;

  return (
    <>
      <SeoHead
        title={`North Carolina Wholesale Market | Greensboro, Winston-Salem, Fayetteville | ${BRAND_NAME}`}
        description="Macro Real Estate Investing buys houses for cash in Greensboro, Winston-Salem, Fayetteville, Rocky Mount, and Goldsboro. NC market stats, HB 797 status, Form 2-T assignment rules, attorney closings, and excise tax."
        path={NORTH_CAROLINA_MARKET_PATH}
        keywords="we buy houses Greensboro NC, Winston-Salem cash buyer, Fayetteville NC, Rocky Mount, Goldsboro, North Carolina wholesaling, HB 797"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: 'We Buy Houses in North Carolina',
              url: pageUrl,
              areaServed: [
                { '@type': 'State', name: 'North Carolina' },
                { '@type': 'City', name: 'Greensboro, NC' },
                { '@type': 'City', name: 'Winston-Salem, NC' },
                { '@type': 'City', name: 'Fayetteville, NC' },
                { '@type': 'City', name: 'Rocky Mount, NC' },
                { '@type': 'City', name: 'Goldsboro, NC' },
              ],
              provider: {
                '@type': 'RealEstateAgent',
                name: BRAND_NAME,
                url: SITE_URL,
                telephone: PHONE_TEL,
              },
            },
            {
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'Has North Carolina enacted a wholesaling statute?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'No. House Bill 797 passed the NC House in April 2025 and has been in Senate Rules since May 1, 2025. It is not law. This is informational only, not legal advice.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Does North Carolina require an attorney at closing?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. A licensed North Carolina attorney must supervise a residential real estate closing. N.C. Gen. Stat. § 10B-134.25 cites NC State Bar Authorized Practice Advisory Opinion 2002-1.',
                  },
                },
              ],
            },
          ],
        }}
      />

      <section className={extra.pageHero}>
        <ResponsiveImage
          candidates={[IMG.hero, IMG.seller]}
          alt="We buy houses in North Carolina for cash"
          className={extra.pageHeroImg}
        />
        <div className={extra.pageHeroOverlay} />
        <div className={`${styles.container} ${extra.pageHeroContent}`}>
          <p className={extra.breadcrumb}>
            <Link to="/">Home</Link> / North Carolina
          </p>
          <span className={styles.sectionLabel}>Secondary markets outside Charlotte and Raleigh</span>
          <h1 className={styles.sectionTitle}>North Carolina Wholesale Market</h1>
          <p className={styles.sectionSub}>
            Greensboro, Winston-Salem, Fayetteville, Rocky Mount, and Goldsboro. These secondary
            markets are the focus here, outside the more crowded Charlotte and Raleigh cores.
          </p>
          <div className={extra.ctaRow}>
            <OfferLink className={styles.offerBtnMid}>Get My Cash Offer →</OfferLink>
            <Top50ListCta className={styles.callBtnMid}>NC Top 50 List →</Top50ListCta>
            <Link to="/cash-buyers" className={styles.callBtnMid}>Cash Buyer Signup →</Link>
            <a href={`tel:${PHONE_TEL}`} className={styles.callBtnMid}>{PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>

      <div className={`${styles.container} ${extra.innerPage} ${extra.prose}`}>
        <h2>Market overview — North Carolina secondary markets</h2>
        <p>
          Macro Real Estate Investing is adding North Carolina through Guilford, Forsyth, Cumberland,
          Nash, and Wayne counties. Charlotte and Raleigh draw more investor competition. These
          secondary markets still have distressed and as-is inventory, with lower entry prices in
          Fayetteville, Rocky Mount, and Goldsboro. The figures below are public market indexes, not
          appraisals.
        </p>

        <div className={extra.statGrid}>
          {NC_MARKET_STATS.map((stat) => (
            <div key={stat.label} className={extra.statCard}>
              <p className={extra.statLabel}>{stat.label}</p>
              <p className={extra.statValue}>{stat.value}</p>
              <p className={extra.statDetail}>{stat.detail}</p>
            </div>
          ))}
        </div>
        <p className={extra.disclaimer}>
          Sources: Zillow Home Value Index county and city pages, updated Nov. 30, 2026, except Nash
          and Wayne county figures, which are November 2026 Zillow ZHVI readings reported from that
          release. Assignment-fee figure: GoForClose, Oct. 24, 2026, citing a wholesaler survey.
        </p>

        <h2>Local demand drivers</h2>
        {NC_DEMAND_DRIVERS.map((driver) => (
          <div key={driver.title}>
            <h3>{driver.title}</h3>
            <p>{driver.body}</p>
          </div>
        ))}

        <h2>North Carolina wholesaling and closing rules</h2>
        <p>
          This section is a plain-English summary of public law and standard contract forms. It is
          informational only and is not legal advice. Confirm current requirements with a licensed
          North Carolina real estate attorney before marketing, assigning, or closing a deal.
        </p>

        <h3>No enacted wholesaling statute — HB 797</h3>
        <p>
          North Carolina has not enacted a wholesaling statute. House Bill 797, Residential Property
          Wholesaling Protection, passed the NC House on April 30, 2025. The Senate received it on
          May 1, 2025, passed first reading, and referred it to the Committee on Rules and Operations
          of the Senate. The General Assembly bill lookup still lists that May 1, 2025 referral as
          the last action. HB 797 is not law.
        </p>

        <h3>Contract assignment and Form 2-T Paragraph 15</h3>
        <p>
          A buyer can assign a North Carolina purchase contract when the contract allows the
          assignment. The standard NC Offer to Purchase and Contract, Form 2-T, Paragraph 15, says
          the contract may not be assigned without the written consent of all parties, except in
          connection with a tax-deferred exchange. If the parties agree to an assignment, the
          contract binds the assignee. A bona fide assignment therefore depends on the contract in
          hand, including any written modification or consent. Marketing another person’s property,
          or an equitable interest, for compensation can still raise real estate license issues under
          N.C. Gen. Stat. Chapter 93A.
        </p>

        <h3>Attorney-closing state</h3>
        <p>
          North Carolina is an attorney-closing state. NC State Bar Authorized Practice Advisory
          Opinion 2002-1 states that a nonlawyer may not handle a residential real estate closing,
          and that a licensed North Carolina attorney must provide the legal services in the closing,
          including title work, document preparation, and related legal functions. N.C. Gen. Stat.
          § 10B-134.25 expressly preserves the requirement that a licensed North Carolina attorney
          supervise a residential real estate closing.
        </p>

        <h3>Excise tax on conveyances</h3>
        <p>
          North Carolina levies an excise tax of $1 per $500, or fractional part of $500, of the
          consideration or value of the interest conveyed. That is the same as $2 per $1,000. The
          transferor pays the tax to the county register of deeds before the deed is recorded.
          See N.C. Gen. Stat. § 105-228.30. Physical revenue stamps were discontinued; the register
          of deeds marks the instrument to show the tax was paid.
        </p>
        <p className={extra.disclaimer}>
          Informational only — not legal advice. Bills, forms, and State Bar opinions can change.
          Consult a licensed North Carolina real estate attorney before you market an equitable
          interest, assign a contract, or close.
        </p>

        <div id={NORTH_CAROLINA_TOP50_LIST_ANCHOR} className={`${extra.card} ${extra.cashBuyerAnchor}`}>
          <span className={styles.sectionLabel}>Investor list</span>
          <h2 style={{ marginTop: 8 }}>North Carolina Top 50 Buyer List</h2>
          <p>
            Cash and company buyers for Greensboro, Winston-Salem, Fayetteville, Rocky Mount, and
            Goldsboro. The list is organized for entity name, last purchase date, purchase price,
            property address, county, flip vs. hold strategy, and estimated buy box. Request the
            spreadsheet with the button below until the shareable file URL is posted, or join the
            cash buyer list to get matched deals.
          </p>
          <div className={extra.ctaRow}>
            {isExternalMarketUrl(NORTH_CAROLINA_TOP50_LIST_URL) ? (
              <Top50ListCta className={styles.offerBtnMid}>Open the NC top 50 list →</Top50ListCta>
            ) : (
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('North Carolina top 50 buyer list')}`}
                className={styles.offerBtnMid}
              >
                Request the NC top 50 list →
              </a>
            )}
            <Link to="/cash-buyers" className={styles.callBtnMid}>Join the cash buyer list →</Link>
          </div>
        </div>

        <h2>Cities we buy in across North Carolina</h2>
        <div className={extra.cityLinkGrid}>
          {ncCities.map((city) => (
            <Link key={city.slug} to={`/we-buy-houses/${city.slug}`} className={extra.cityLinkCard}>
              <strong>{city.name}</strong>
              <span>{city.county}</span>
            </Link>
          ))}
        </div>

        <div className={extra.ctaRow}>
          <OfferLink className={styles.offerBtnMid}>Get My Cash Offer in North Carolina →</OfferLink>
          <Link to="/cash-buyers" className={styles.callBtnMid}>Cash buyer deal flow →</Link>
          <Link to="/south-carolina" className={styles.callBtnMid}>South Carolina markets →</Link>
        </div>
      </div>
    </>
  );
}
