import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import ResponsiveImage from '../components/ResponsiveImage';
import OfferLink from '../components/OfferLink';
import { BRAND_NAME, CONTACT_EMAIL } from '../constants/brand';
import { IMG, PHONE_TEL, PHONE_DISPLAY, SITE_URL } from '../constants/images';
import {
  SPARTANBURG_SC_MARKET_PATH,
  SPARTANBURG_SC_TOP50_LIST_ANCHOR,
  SPARTANBURG_SC_TOP50_LIST_URL,
  isExternalMarketUrl,
} from '../constants/markets';
import {
  SPARTANBURG_DEMAND_DRIVERS,
  SPARTANBURG_INVESTOR_ZIPS,
  SPARTANBURG_MARKET_STATS,
  SPARTANBURG_WHOLESALE_STATS,
  spartanburgCities,
} from '../data/spartanburg';
import styles from './LandingPage.module.css';
import extra from './marketing-pages.module.css';

function Top50ListCta({ className, children }) {
  if (isExternalMarketUrl(SPARTANBURG_SC_TOP50_LIST_URL)) {
    return (
      <a
        href={SPARTANBURG_SC_TOP50_LIST_URL}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }
  return (
    <a href={`#${SPARTANBURG_SC_TOP50_LIST_ANCHOR}`} className={className}>
      {children}
    </a>
  );
}

export default function SpartanburgMarket() {
  const pageUrl = `${SITE_URL}${SPARTANBURG_SC_MARKET_PATH}`;

  return (
    <>
      <SeoHead
        title={`Spartanburg County SC Cash Home Buyer | ${BRAND_NAME}`}
        description="Macro Real Estate Investing buys houses for cash in Spartanburg County, SC. Median values, foreclosure and flip stats, BMW and Inland Port Greer demand, Act 204 wholesaling rules, attorney closings, and the Spartanburg top 50 buyer list."
        path={SPARTANBURG_SC_MARKET_PATH}
        keywords="we buy houses Spartanburg SC, cash home buyer Spartanburg County, Greer SC cash buyer, Spartanburg investors, South Carolina wholesaling Act 204"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: 'We Buy Houses in Spartanburg County, South Carolina',
              url: pageUrl,
              areaServed: [
                { '@type': 'City', name: 'Spartanburg, SC' },
                { '@type': 'AdministrativeArea', name: 'Spartanburg County, South Carolina' },
                { '@type': 'City', name: 'Greer, SC' },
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
          alt="We buy houses in Spartanburg County South Carolina for cash"
          className={extra.pageHeroImg}
        />
        <div className={extra.pageHeroOverlay} />
        <div className={`${styles.container} ${extra.pageHeroContent}`}>
          <p className={extra.breadcrumb}>
            <Link to="/">Home</Link>
            {' / '}
            <Link to="/south-carolina">South Carolina</Link>
            {' / '}
            Spartanburg County
          </p>
          <span className={styles.sectionLabel}>Spartanburg County · Upstate SC</span>
          <h1 className={styles.sectionTitle}>Spartanburg County, South Carolina Market</h1>
          <p className={styles.sectionSub}>
            Cash purchases across Spartanburg, Greer, Boiling Springs, Duncan, Lyman, and Inman.
            As-is homes, inherited properties, and landlord exits. Attorney-supervised closings.
          </p>
          <div className={extra.ctaRow}>
            <OfferLink className={styles.offerBtnMid}>Get My Cash Offer →</OfferLink>
            <Top50ListCta className={styles.callBtnMid}>Spartanburg Top 50 List →</Top50ListCta>
            <a href={`tel:${PHONE_TEL}`} className={styles.callBtnMid}>{PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>

      <div className={`${styles.container} ${extra.innerPage} ${extra.prose}`}>
        <h2>Market overview — Spartanburg County</h2>
        <p>
          Macro Real Estate Investing buys houses in Spartanburg County, including the City of
          Spartanburg and the surrounding towns on the I-85 corridor. The figures below are public
          market indexes, not appraisals of any one house. Typical-value indexes and median sale
          prices measure different things: Zillow’s Home Value Index estimates the middle of the
          housing stock, while Redfin’s median sale price reflects homes that actually closed.
        </p>

        <div className={extra.statGrid}>
          {SPARTANBURG_MARKET_STATS.map((stat) => (
            <div key={stat.label} className={extra.statCard}>
              <p className={extra.statLabel}>{stat.label}</p>
              <p className={extra.statValue}>{stat.value}</p>
              <p className={extra.statDetail}>{stat.detail}</p>
            </div>
          ))}
        </div>
        <p className={extra.disclaimer}>
          Sources: Zillow Home Value Index pages for Spartanburg County and the City of Spartanburg
          (updated Nov. 30, 2026); Redfin county and city market pages (three months ending November
          2026). Figures move monthly.
        </p>

        <h3>Wholesale market snapshot</h3>
        <p>
          These four figures are the wholesale-market snapshot for Spartanburg. Each one is labeled
          with the source and geography so a statewide rate is not read as a county rate, and an
          earlier ranking is not read as the latest monthly index.
        </p>
        <div className={extra.statGrid}>
          {SPARTANBURG_WHOLESALE_STATS.map((stat) => (
            <div key={stat.label} className={extra.statCard}>
              <p className={extra.statLabel}>{stat.label}</p>
              <p className={extra.statValue}>{stat.value}</p>
              <p className={extra.statDetail}>{stat.detail}</p>
            </div>
          ))}
        </div>

        <h3>Foreclosure, tax-sale, and probate context</h3>
        <p>
          ATTOM’s Mid-Year 2026 Foreclosure Market Report recorded South Carolina’s foreclosure-filing
          rate at 0.26% of housing units in the first half of 2026, second only to Florida. In August
          2026, ATTOM reporting cited by local coverage put the Spartanburg metro at one filing per
          1,262 housing units, third among large U.S. metros that month, according to ATTOM figures
          reported by FITSNews on Sept. 17, 2026. A filing is not the same as a completed foreclosure.
        </p>
        <p>
          South Carolina uses judicial foreclosure, so distressed timelines run through the courts.
          Delinquent property taxes can lead to a county tax sale under S.C. Code Title 12, Chapter 51,
          with a typical 12-month redemption window. Spartanburg County Register of Deeds records are
          the deed source of truth for later investor lists. Inherited houses add probate-court
          authority, heir agreement, and an attorney-supervised deed.
        </p>

        <h3>Local investor activity</h3>
        <p>
          Company buyers are active in Spartanburg ZIPs 29301, 29302, 29303, and 29306. SFR Analytics,
          which matches recorded deeds to company purchasers and does not list individual buyers,
          reported the following 24-month activity as of December 2026. ATTOM’s Q1 2026 flipping
          report put the Spartanburg metro flip rate at 12.1% of sales, with 79.7% of flipped homes
          bought for cash.
        </p>
        <div className={extra.statGrid}>
          {SPARTANBURG_INVESTOR_ZIPS.map((row) => (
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
          Source: SFR Analytics ZIP investor pages (recorded deeds, companies only, trailing 24 months,
          retrieved December 2026). Cross-check any buyer against Spartanburg County Register of Deeds
          records before relying on a list.
        </p>

        <h2>Upstate growth drivers</h2>
        {SPARTANBURG_DEMAND_DRIVERS.map((driver) => (
          <div key={driver.title}>
            <h3>{driver.title}</h3>
            <p>{driver.body}</p>
          </div>
        ))}

        <h2>South Carolina wholesaling and closing law</h2>
        <p>
          This section is a plain-English summary of public law for investors and sellers. It is
          informational only and is not legal advice. Confirm current requirements with a licensed
          South Carolina real estate attorney before marketing, assigning, or closing a deal.
        </p>

        <h3>Act 204 (2024) — wholesaling and the assignment carve-out</h3>
        <p>
          South Carolina Act No. 204 of 2024 (House Bill 4754), effective May 21, 2024, amended the
          Real Estate Practice Act in S.C. Code Title 40, Chapter 57. Section 40-57-30(44) now defines
          “wholesaling” as having a contractual interest in purchasing residential real estate from a
          property owner, then marketing the property for sale to a different buyer before taking legal
          ownership. The same definition states that advertising or marketing real estate owned by
          another person or entity with the expectation of compensation falls under the definition of
          “broker” and requires licensure.
        </p>
        <p>
          The statute also carves out assignments: “Wholesaling” does not refer to the assigning or
          offering to assign a contractual right to purchase residential real estate. Section
          40-57-135(E)(1) separately distinguishes marketing real property from marketing a contractual
          position. An advertisement that markets a contractual position to acquire real property, and
          that does not imply, suggest, or purport to sell, advertise, or market the underlying real
          property, is permissible under that subsection.
        </p>
        <p>
          Licensed brokerage firms and their subagents are prohibited from engaging in, representing
          others in, or assisting others in wholesaling, because of duties owed to clients and
          customers (S.C. Code § 40-57-350). Direct purchase and double-close structures — taking
          title, then reselling — are different from marketing a house you do not own. How a specific
          transaction is documented still needs attorney review.
        </p>

        <h3>Attorney-closing requirement</h3>
        <p>
          South Carolina is an attorney-closing state. The South Carolina Supreme Court has held that
          core closing steps — title search and examination, closing supervision, deed recording, and,
          in residential loan closings, disbursement — are the practice of law and must be performed
          or supervised by a licensed South Carolina attorney. See <em>State v. Buyers Service Co.</em>,
          292 S.C. 426 (1987); <em>Doe v. McMaster</em>, 355 S.C. 306 (2003); and <em>Doe Law Firm v.
          Richardson</em>, Op. No. 26214 (S.C. 2006). A title company alone cannot conduct the closing.
          The supervising attorney, or an attorney in that firm, must attend and preside. Buyers
          typically choose the closing attorney unless the contract says otherwise.
        </p>
        <p className={extra.disclaimer}>
          Informational only — not legal advice. Statutes, commission guidance, and court opinions can
          change. Consult a licensed South Carolina real estate attorney before you market an equitable
          interest, assign a contract, or close.
        </p>

        <div id={SPARTANBURG_SC_TOP50_LIST_ANCHOR} className={`${extra.card} ${extra.cashBuyerAnchor}`}>
          <span className={styles.sectionLabel}>Investor list</span>
          <h2 style={{ marginTop: 8 }}>Spartanburg County Top 50 Buyer List</h2>
          <p>
            Top cash and company buyers for Spartanburg County. The list is organized for entity name,
            last purchase date, purchase price, property address, ZIP, flip vs. hold strategy, and
            estimated buy box, with Spartanburg County Register of Deeds as the deed source of truth.
            Request the spreadsheet with the button below until the shareable file URL is posted.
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
                {SPARTANBURG_INVESTOR_ZIPS.map((row) => (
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
            {isExternalMarketUrl(SPARTANBURG_SC_TOP50_LIST_URL) ? (
              <Top50ListCta className={styles.offerBtnMid}>
                Open the Spartanburg top 50 list →
              </Top50ListCta>
            ) : (
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Spartanburg SC top 50 buyer list')}`}
                className={styles.offerBtnMid}
              >
                Request the Spartanburg top 50 list →
              </a>
            )}
            <Link to="/we-buy-houses/spartanburg-sc" className={styles.callBtnMid}>
              Spartanburg seller page →
            </Link>
          </div>
        </div>

        <h2>Cities we buy in around Spartanburg</h2>
        <div className={extra.cityLinkGrid}>
          {spartanburgCities.map((city) => (
            <Link key={city.slug} to={`/we-buy-houses/${city.slug}`} className={extra.cityLinkCard}>
              <strong>{city.name}</strong>
              <span>{city.county}</span>
            </Link>
          ))}
        </div>

        <div className={extra.ctaRow}>
          <OfferLink className={styles.offerBtnMid}>Get My Cash Offer in Spartanburg →</OfferLink>
          <Link to="/cash-buyers" className={styles.callBtnMid}>Cash buyer deal flow →</Link>
          <Link to="/south-carolina" className={styles.callBtnMid}>Columbia / Richland market →</Link>
        </div>
      </div>
    </>
  );
}
