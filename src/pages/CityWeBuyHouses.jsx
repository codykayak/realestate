import { Link, useParams, Navigate } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import ResponsiveImage from '../components/ResponsiveImage';
import { BRAND_NAME } from '../constants/brand';
import { CITY_IMAGES, IMG, PHONE_TEL, PHONE_DISPLAY, SITE_URL } from '../constants/images';
import OfferLink from '../components/OfferLink';
import { getCityBySlug } from '../data/cities';
import { getScCityBySlug } from '../data/southCarolina';
import { getSpartanburgCityBySlug } from '../data/spartanburg';
import { getNcCityBySlug } from '../data/northCarolina';
import styles from './LandingPage.module.css';
import extra from './marketing-pages.module.css';

export default function CityWeBuyHouses() {
  const { citySlug } = useParams();
  const city = getCityBySlug(citySlug) || getScCityBySlug(citySlug) || getSpartanburgCityBySlug(citySlug) || getNcCityBySlug(citySlug);
  if (!city) return <Navigate to="/" replace />;

  const stateName = city.state || 'Oregon';
  const stateAbbr = city.stateAbbr || 'OR';
  const isSouthCarolina = stateAbbr === 'SC';
  const isNorthCarolina = stateAbbr === 'NC';
  const isOutOfStateMarket = isSouthCarolina || isNorthCarolina;
  const heroImg = CITY_IMAGES[city.name] || (isOutOfStateMarket ? IMG.hero : IMG.cityMap);
  const marketHub = city.marketPath || (isSouthCarolina ? '/south-carolina' : '/');
  const marketHubLabel = city.marketPath === '/south-carolina/spartanburg'
    ? 'Spartanburg County'
    : (isSouthCarolina ? 'South Carolina' : (isNorthCarolina ? 'North Carolina' : 'Oregon'));
  const stateHub = isNorthCarolina ? '/north-carolina' : '/south-carolina';
  const stateHubLabel = isNorthCarolina ? 'North Carolina' : 'South Carolina';

  return (
    <>
      <SeoHead
        title={`We Buy Houses in ${city.name}, ${stateAbbr} | ${BRAND_NAME}`}
        description={city.metaDescription}
        path={`/we-buy-houses/${city.slug}`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: `We Buy Houses in ${city.name}, ${stateName}`,
          url: `${SITE_URL}/we-buy-houses/${city.slug}`,
          areaServed: {
            '@type': 'City',
            name: `${city.name}, ${stateAbbr}`,
          },
        }}
      />
      <section className={extra.pageHero}>
        <ResponsiveImage candidates={[heroImg, isOutOfStateMarket ? IMG.hero : IMG.cityMap, IMG.hero]} alt={city.heroAlt} className={extra.pageHeroImg} />
        <div className={extra.pageHeroOverlay} />
        <div className={`${styles.container} ${extra.pageHeroContent}`}>
          <p className={extra.breadcrumb}>
            <Link to="/">Home</Link>
            {isOutOfStateMarket && (
              <>
                {' / '}
                <Link to={stateHub}>{stateHubLabel}</Link>
              </>
            )}
            {marketHub !== '/' && marketHub !== '/south-carolina' && marketHub !== '/north-carolina' && (
              <>
                {' / '}
                <Link to={marketHub}>{marketHubLabel}</Link>
              </>
            )}
            {!isOutOfStateMarket && (
              <>
                {' / '}
                <Link to={marketHub}>{marketHubLabel}</Link>
              </>
            )}
            {' / '}
            {city.name}
          </p>
          <span className={styles.sectionLabel}>{city.county}</span>
          <h1 className={styles.sectionTitle}>We Buy Houses in {city.name}, {stateName}</h1>
          <p className={styles.sectionSub}>Fast, fair, as-is cash purchases. No repairs or commissions.</p>
          <div className={extra.ctaRow}>
            <OfferLink className={styles.offerBtnMid}>Get My Cash Offer →</OfferLink>
            <Link to="/cash-offer-calculator" className={styles.callBtnMid}>Cash Calculator →</Link>
            <a href={`tel:${PHONE_TEL}`} className={styles.callBtnMid}>{PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>
      <div className={`${styles.container} ${extra.innerPage} ${extra.prose}`}>
        <h2>Local market reality for sellers who need out</h2>
        <p>{city.marketContext}</p>
        <h3>Common situations in {city.name}</h3>
        <ul>{city.sellerPainPoints.map((p) => <li key={p}>{p}</li>)}</ul>
        <h3>Why a cash sale can make sense</h3>
        <p>{city.whyCash}</p>
        <p>ZIP areas: {city.zipSamples.join(', ')}.</p>
        {isSouthCarolina && (
          <p>
            South Carolina closings are supervised by a licensed SC real estate attorney.
            See the <Link to={marketHub}>{marketHubLabel} market overview</Link> for Act 204 wholesaling rules,
            local stats, and the buyer list.
          </p>
        )}
        {isNorthCarolina && (
          <p>
            North Carolina residential closings are supervised by a licensed NC attorney.
            See the <Link to="/north-carolina">North Carolina market overview</Link> for HB 797 status,
            Form 2-T assignment rules, excise tax, local stats, and the buyer list.
          </p>
        )}
        <div className={extra.ctaRow}>
          <OfferLink className={styles.offerBtnMid}>Get My Cash Offer in {city.name} →</OfferLink>
          <Link to="/cash-buyers" className={styles.callBtnMid}>Cash buyer deal flow →</Link>
        </div>
      </div>
    </>
  );
}
