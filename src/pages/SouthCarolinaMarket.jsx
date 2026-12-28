import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import ResponsiveImage from '../components/ResponsiveImage';
import OfferLink from '../components/OfferLink';
import { BRAND_NAME, CONTACT_EMAIL } from '../constants/brand';
import { IMG, PHONE_TEL, PHONE_DISPLAY, SITE_URL } from '../constants/images';
import {
  COLUMBIA_SC_CASH_BUYER_LIST_ANCHOR,
  COLUMBIA_SC_CASH_BUYER_LIST_URL,
  isExternalMarketUrl,
} from '../constants/markets';
import {
  SC_DEMAND_DRIVERS,
  SC_HOT_ZIPS,
  SC_INVESTOR_ZIPS,
  SC_MARKET_STATS,
  SC_SALE_STATS,
  scCities,
} from '../data/southCarolina';
import styles from './LandingPage.module.css';
import extra from './marketing-pages.module.css';

function CashBuyerListCta({ className, children }) {
  if (isExternalMarketUrl(COLUMBIA_SC_CASH_BUYER_LIST_URL)) {
    return (
      <a
        href={COLUMBIA_SC_CASH_BUYER_LIST_URL}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }
  return (
    <a href={`#${COLUMBIA_SC_CASH_BUYER_LIST_ANCHOR}`} className={className}>
      {children}
    </a>
  );
}

export default function SouthCarolinaMarket() {
  const pageUrl = `${SITE_URL}/south-carolina`;

  return (
    <>
      <SeoHead
        title={`Columbia SC Cash Home Buyer | Richland & Lexington Counties | ${BRAND_NAME}`}
        description="Macro Real Estate Investing buys houses for cash in Columbia, SC — Richland and Lexington counties. Market stats, Fort Jackson, USC, Scout Motors, Act 204 wholesaling rules, attorney closings, and the Columbia cash buyer list for ZIPs 29203, 29210, 29223, and 29204."
        path="/south-carolina"
        keywords="we buy houses Columbia SC, cash home buyer Richland County, Lexington County cash buyer, Columbia SC investors, 29203 29204 29210 29223, South Carolina wholesaling Act 204"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: 'We Buy Houses in Columbia, South Carolina',
              url: pageUrl,
              areaServed: [
                { '@type': 'City', name: 'Columbia, SC' },
                { '@type': 'AdministrativeArea', name: 'Richland County, South Carolina' },
                { '@type': 'AdministrativeArea', name: 'Lexington County, South Carolina' },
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
                  name: 'Does South Carolina require an attorney at closing?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. South Carolina is an attorney-closing state. A licensed South Carolina real estate attorney must supervise the title search, closing, and deed recording.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'What did South Carolina Act 204 change for wholesaling?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Act 204 of 2024 defined wholesaling in S.C. Code § 40-57-30(44) as marketing residential property to a different buyer before taking legal ownership. Advertising another person’s real estate for compensation requires a license. Assigning or offering to assign a contractual right to purchase is carved out of that wholesaling definition. This is informational only, not legal advice.',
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
          alt="We buy houses in Columbia South Carolina for cash"
          className={extra.pageHeroImg}
        />
        <div className={extra.pageHeroOverlay} />
        <div className={`${styles.container} ${extra.pageHeroContent}`}>
          <p className={extra.breadcrumb}>
            <Link to="/">Home</Link> / South Carolina
          </p>
          <span className={styles.sectionLabel}>Richland &amp; Lexington Counties</span>
          <h1 className={styles.sectionTitle}>Columbia, South Carolina Market</h1>
          <p className={styles.sectionSub}>
            Cash purchases across the Columbia metro. As-is homes, inherited properties, and landlord exits.
            Attorney-supervised closings. No repairs or commissions.
          </p>
          <div className={extra.ctaRow}>
            <OfferLink className={styles.offerBtnMid}>Get My Cash Offer →</OfferLink>
            <CashBuyerListCta className={styles.callBtnMid}>Columbia Cash Buyer List →</CashBuyerListCta>
            <a href={`tel:${PHONE_TEL}`} className={styles.callBtnMid}>{PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>

      <div className={`${styles.container} ${extra.innerPage} ${extra.prose}`}>
        <h2>Market overview — Columbia, SC</h2>
        <p>
          Macro Real Estate Investing buys houses in the Columbia market, with a focus on Richland County
          and Lexington County. The figures below are public market indexes, not appraisals of any one house.
          Typical-value indexes and median sale prices measure different things: Zillow’s Home Value Index
          estimates the middle of the housing stock, while Redfin’s median sale price reflects homes that
          actually closed.
        </p>

        <div className={extra.statGrid}>
          {SC_MARKET_STATS.map((stat) => (
            <div key={stat.label} className={extra.statCard}>
              <p className={extra.statLabel}>{stat.label}</p>
              <p className={extra.statValue}>{stat.value}</p>
              <p className={extra.statDetail}>{stat.detail}</p>
            </div>
          ))}
        </div>

        <h3>Recent sale prices</h3>
        <div className={extra.statGrid}>
          {SC_SALE_STATS.map((stat) => (
            <div key={stat.label} className={extra.statCard}>
              <p className={extra.statLabel}>{stat.label}</p>
              <p className={extra.statValue}>{stat.value}</p>
              <p className={extra.statDetail}>{stat.detail}</p>
            </div>
          ))}
        </div>
        <p className={extra.disclaimer}>
          Sources: Zillow Home Value Index county pages for Richland and Lexington (updated Nov. 30, 2026);
          Zillow ZHVI for the Columbia metro (November 2026); Redfin county and city market pages (three months
          ending November 2026). Figures move monthly.
        </p>

        <h3>Foreclosure, tax-sale, and probate context</h3>
        <p>
          ATTOM’s Year-End 2025 Foreclosure Market Report ranked South Carolina third among states for
          foreclosure-filing rate (one filing per 242 housing units). Among 225 metros with at least 200,000
          people, Columbia ranked second-worst, with one filing per 165 housing units and 2,267 filings.
          Columbia was the only South Carolina metro with more than 2,000 filings that year. ATTOM counts
          default notices, scheduled auctions, and bank repossessions; a filing is not the same as a completed
          foreclosure.
        </p>
        <p>
          South Carolina uses judicial foreclosure, so distressed timelines run through the courts rather than
          a trustee-sale calendar. Separately, delinquent property taxes can lead to a county tax sale under
          S.C. Code Title 12, Chapter 51. The defaulting owner generally has a 12-month redemption window.
          Parcels that do not sell can be deeded to the county Forfeited Land Commission; Richland County
          publishes those leftover parcels for later offer. Tax-sale and forfeited-land deeds are quitclaim
          instruments and need attorney review.
        </p>
        <p>
          Inherited houses add a second timeline: estate authority through the county probate court, heir
          agreement, and then an attorney-supervised deed. Those files are a common reason Midlands sellers
          choose a cash close instead of listing.
        </p>

        <h3>Investor density in four Columbia ZIP codes</h3>
        <p>
          Company buyers are active in {SC_HOT_ZIPS.join(', ')}. SFR Analytics, which matches recorded deeds
          to company purchasers and does not list individual buyers, reported the following 24-month activity
          as of December 2026. These counts describe investor density; they are not a complete cash-buyer
          census.
        </p>
        <div className={extra.statGrid}>
          {SC_INVESTOR_ZIPS.map((row) => (
            <div key={row.zip} className={extra.statCard}>
              <p className={extra.statLabel}>ZIP {row.zip}</p>
              <p className={extra.statValue}>{row.companies} companies</p>
              <p className={extra.statDetail}>
                {row.purchases} company purchases · median {row.medianPrice}. {row.note}
              </p>
            </div>
          ))}
        </div>
        <p className={extra.disclaimer}>
          Source: SFR Analytics ZIP investor pages for 29203, 29204, 29210, and 29223 (recorded deeds,
          companies only, trailing 24 months, retrieved December 2026). Cross-check any buyer against
          Richland County Register of Deeds records before relying on a list.
        </p>

        <h2>Rental and economic demand drivers</h2>
        {SC_DEMAND_DRIVERS.map((driver) => (
          <div key={driver.title}>
            <h3>{driver.title}</h3>
            <p>{driver.body}</p>
          </div>
        ))}

        <h2>South Carolina wholesaling and closing law</h2>
        <p>
          This section is a plain-English summary of public law for investors and sellers. It is
          informational only and is not legal advice. Confirm current requirements with a licensed South
          Carolina real estate attorney before marketing, assigning, or closing a deal.
        </p>

        <h3>Act 204 (2024) — wholesaling and the assignment carve-out</h3>
        <p>
          South Carolina Act No. 204 of 2024 (House Bill 4754), effective May 21, 2024, amended the Real
          Estate Practice Act in S.C. Code Title 40, Chapter 57. Section 40-57-30(44) now defines
          “wholesaling” as having a contractual interest in purchasing residential real estate from a
          property owner, then marketing the property for sale to a different buyer before taking legal
          ownership. The same definition states that advertising or marketing real estate owned by another
          person or entity with the expectation of compensation falls under the definition of “broker” and
          requires licensure.
        </p>
        <p>
          The statute also carves out assignments: “Wholesaling” does not refer to the assigning or offering
          to assign a contractual right to purchase residential real estate. Section 40-57-135(E)(1)
          separately distinguishes marketing real property from marketing a contractual position. An
          advertisement that markets a contractual position to acquire real property, and that does not
          imply, suggest, or purport to sell, advertise, or market the underlying real property, is
          permissible under that subsection.
        </p>
        <p>
          Licensed brokerage firms and their subagents are prohibited from engaging in, representing others
          in, or assisting others in wholesaling, because of duties owed to clients and customers
          (S.C. Code § 40-57-350). Direct purchase and double-close structures — taking title, then
          reselling — are different from marketing a house you do not own. How a specific transaction is
          documented still needs attorney review.
        </p>

        <h3>Attorney-closing requirement</h3>
        <p>
          South Carolina is an attorney-closing state. The South Carolina Supreme Court has held that core
          closing steps — title search and examination, closing supervision, deed recording, and, in
          residential loan closings, disbursement — are the practice of law and must be performed or
          supervised by a licensed South Carolina attorney. See <em>State v. Buyers Service Co.</em>, 292
          S.C. 426 (1987); <em>Doe v. McMaster</em>, 355 S.C. 306 (2003); and <em>Doe Law Firm v.
          Richardson</em>, Op. No. 26214 (S.C. 2006). A title company alone cannot conduct the closing.
          The supervising attorney, or an attorney in that firm, must attend and preside. Buyers typically
          choose the closing attorney unless the contract says otherwise.
        </p>
        <p className={extra.disclaimer}>
          Informational only — not legal advice. Statutes, commission guidance, and court opinions can
          change. Consult a licensed South Carolina real estate attorney before you market an equitable
          interest, assign a contract, or close.
        </p>

        <div id={COLUMBIA_SC_CASH_BUYER_LIST_ANCHOR} className={`${extra.card} ${extra.cashBuyerAnchor}`}>
          <span className={styles.sectionLabel}>Investor list</span>
          <h2 style={{ marginTop: 8 }}>Columbia, SC Cash Buyer List</h2>
          <p>
            Cash and company buyers for the four hot investor ZIP codes: {SC_HOT_ZIPS.join(', ')}.
            The list is organized for entity name, last purchase date, purchase price, property address,
            ZIP, flip vs. hold strategy, and estimated buy box, with Richland County Register of Deeds
            as the deed source of truth. Request the spreadsheet below until the shareable file URL is posted.
          </p>
          <div className={extra.buyerTableWrap}>
            <table className={extra.buyerTable}>
              <thead>
                <tr>
                  <th>ZIP</th>
                  <th>Companies (24 mo.)</th>
                  <th>Purchases</th>
                  <th>Median company price</th>
                </tr>
              </thead>
              <tbody>
                {SC_INVESTOR_ZIPS.map((row) => (
                  <tr key={row.zip}>
                    <td>{row.zip}</td>
                    <td>{row.companies}</td>
                    <td>{row.purchases}</td>
                    <td>{row.medianPrice}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={extra.disclaimer}>
            ZIP totals from SFR Analytics recorded-deed company purchases, trailing 24 months as of
            December 2026. Individual buyers are not included in those counts.
          </p>
          <div className={extra.ctaRow}>
            {isExternalMarketUrl(COLUMBIA_SC_CASH_BUYER_LIST_URL) ? (
              <CashBuyerListCta className={styles.offerBtnMid}>
                Open the Columbia cash buyer list →
              </CashBuyerListCta>
            ) : (
              <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Columbia SC cash buyer list')}`} className={styles.offerBtnMid}>
                Request the Columbia cash buyer list →
              </a>
            )}
            <Link to="/we-buy-houses/columbia-sc" className={styles.callBtnMid}>
              Columbia seller page →
            </Link>
          </div>
        </div>

        <div className={extra.card}>
          <span className={styles.sectionLabel}>Upstate market</span>
          <h2 style={{ marginTop: 8 }}>Spartanburg County</h2>
          <p>
            We also buy in Spartanburg County — Spartanburg, Greer, Boiling Springs, Duncan, Lyman, and Inman.
            The Spartanburg hub covers county and city values, the 0.26% South Carolina foreclosure rate,
            flip activity, BMW and Inland Port Greer demand, and the same Act 204 rules.
          </p>
          <div className={extra.ctaRow}>
            <Link to="/south-carolina/spartanburg" className={styles.offerBtnMid}>
              Spartanburg County market →
            </Link>
            <Link to="/we-buy-houses/spartanburg-sc" className={styles.callBtnMid}>
              Spartanburg seller page →
            </Link>
          </div>
        </div>

        <h2>Cities we buy in around Columbia</h2>
        <div className={extra.cityLinkGrid}>
          {scCities.map((city) => (
            <Link key={city.slug} to={`/we-buy-houses/${city.slug}`} className={extra.cityLinkCard}>
              <strong>{city.name}</strong>
              <span>{city.county}</span>
            </Link>
          ))}
        </div>

        <div className={extra.ctaRow}>
          <OfferLink className={styles.offerBtnMid}>Get My Cash Offer in Columbia →</OfferLink>
          <Link to="/cash-buyers" className={styles.callBtnMid}>Cash buyer deal flow →</Link>
          <Link to="/" className={styles.callBtnMid}>Oregon markets →</Link>
        </div>
      </div>
    </>
  );
}
