/**
 * South Carolina market content — Columbia, Richland County, and Lexington County.
 * Figures are labeled with source and as-of date. Do not treat as appraisals.
 */

export const SC_HOT_ZIPS = ['29203', '29210', '29223', '29204'];

export const SC_MARKET_STATS = [
  {
    label: 'Richland County typical home value',
    value: '$239,752',
    detail: 'Zillow Home Value Index, updated Nov. 30, 2026; about flat year over year.',
  },
  {
    label: 'Lexington County typical home value',
    value: '$268,296',
    detail: 'Zillow Home Value Index, updated Nov. 30, 2026; up 1.1% year over year.',
  },
  {
    label: 'Columbia metro typical home value',
    value: '$250,601',
    detail: 'Zillow Home Value Index for the Columbia, SC metro, November 2026; up 0.9% year over year.',
  },
  {
    label: 'Columbia MSA foreclosure rate, 2025',
    value: '1 in 165',
    detail: 'ATTOM: second-highest rate among U.S. metros with 200,000+ people; 2,267 filings.',
  },
];

export const SC_SALE_STATS = [
  {
    label: 'Richland County median sale price',
    value: '$263,019',
    detail: 'Redfin, three months ending November 2026; 61 median days on market.',
  },
  {
    label: 'Lexington County median sale price',
    value: '$294,404',
    detail: 'Redfin, three months ending November 2026; 63 median days on market.',
  },
  {
    label: 'City of Columbia median sale price',
    value: '$274,701',
    detail: 'Redfin, three months ending November 2026; up 7.8% year over year; 50 median days on market.',
  },
];

export const SC_INVESTOR_ZIPS = [
  {
    zip: '29203',
    companies: 230,
    purchases: 351,
    medianPrice: '$81,500',
    note: 'North / Eau Claire corridor. Lowest company-purchase median of the four ZIPs.',
  },
  {
    zip: '29204',
    companies: 137,
    purchases: 178,
    medianPrice: '$101,056',
    note: 'North Columbia / Eau Claire east. Active local LLC and cash-buyer mix.',
  },
  {
    zip: '29210',
    companies: 163,
    purchases: 259,
    medianPrice: '$100,000',
    note: 'West Columbia edge / St. Andrews. Mix of SFR and condo/investor product.',
  },
  {
    zip: '29223',
    companies: 170,
    purchases: 271,
    medianPrice: '$128,000',
    note: 'Northeast Columbia / Dentsville. Highest company-purchase median of the four ZIPs.',
  },
];

export const SC_DEMAND_DRIVERS = [
  {
    title: 'Fort Jackson',
    body: 'Fort Jackson is the U.S. Army’s main Basic Combat Training installation. The Army reports it trains about half of Army Basic Combat Training each year — in excess of 48,000 basic trainees plus about 12,000 advanced-training soldiers — and that more than 3,500 active-duty soldiers and about 12,000 family members are assigned there. About one-third live on post, so a large share of permanent personnel rent or buy in the Columbia market. The Columbia Chamber of Commerce estimates Fort Jackson’s annual Midlands economic impact at about $4.2 billion.',
  },
  {
    title: 'University of South Carolina',
    body: 'USC’s Columbia campus reported a Fall 2026 preliminary headcount of 41,886 students (Office of Institutional Research, Oct. 13, 2026), up 3.83% from Fall 2025. That enrollment supports year-round rental demand near campus, Five Points, Olympia, and the surrounding Richland County neighborhoods, plus faculty and staff housing across the metro.',
  },
  {
    title: 'Scout Motors',
    body: 'Scout Motors is building a Production Center in Blythewood, Richland County. The company describes a more-than-$2 billion plant expected to create more than 4,000 permanent jobs, plus a $300 million Supplier Park expected to support about 1,000 supplier jobs. Validation vehicle builds began in November 2026, with customer deliveries targeted for 2028. On Dec. 17, 2026, Scout and the Governor’s office announced an additional $800 million Audi production expansion and 800 jobs, bringing announced investment to $2.8 billion and projected jobs to 4,800.',
  },
];

export const scCities = [
  {
    slug: 'columbia-sc',
    name: 'Columbia',
    county: 'Richland County',
    state: 'South Carolina',
    stateAbbr: 'SC',
    zipSamples: ['29201', '29203', '29204', '29205', '29206', '29209', '29210', '29223', '29229'],
    heroAlt: 'We buy houses in Columbia South Carolina for cash',
    metaDescription:
      'Sell your Columbia, SC house for cash. Macro Real Estate Investing buys as-is homes in Richland County, including inherited, probate, and distressed properties. Attorney-supervised closings. No repairs or commissions.',
    marketContext:
      'Columbia is the core of the Richland County market. Zillow’s Home Value Index put the typical Richland County home at $239,752 as of Nov. 30, 2026, while Redfin reported a $263,019 median sale price for the three months ending November 2026 and 61 median days on market. Move-in-ready listings still draw financed buyers. Houses that need work, have tenants, or sit in probate often take longer, while taxes, insurance, and vacancy costs continue. ATTOM ranked the Columbia metro second-worst in the nation for foreclosure-filing rate in 2025 (one filing per 165 housing units).',
    sellerPainPoints: [
      'Older homes in 29203, 29204, 29210, and 29223 often need roof, HVAC, or foundation work that retail buyers flag in inspection.',
      'Fort Jackson and USC turnover can leave landlords with vacant or tenant-occupied houses they no longer want to manage.',
      'Heirs living out of state struggle to clear Richland County probate, liens, and an attorney-supervised closing from a distance.',
    ],
    whyCash:
      'A direct cash sale in Columbia skips showings, repair credits, and buyer-financing fall-through. Closings in South Carolina are supervised by a licensed SC real estate attorney, and we can often close in 14–45 days once title and heirship are ready.',
  },
  {
    slug: 'west-columbia-sc',
    name: 'West Columbia',
    county: 'Lexington County',
    state: 'South Carolina',
    stateAbbr: 'SC',
    zipSamples: ['29169', '29170', '29172'],
    heroAlt: 'We buy houses in West Columbia South Carolina for cash',
    metaDescription:
      'Cash home buyer in West Columbia, SC. Lexington County as-is purchases, inherited homes, and landlord exits. Fast attorney-supervised closings.',
    marketContext:
      'West Columbia sits across the Congaree from downtown Columbia and trades as part of the Lexington County market. Zillow’s typical Lexington County home value was $268,296 as of Nov. 30, 2026. Redfin’s Lexington County median sale price was $294,404 for the three months ending November 2026, with 63 median days on market. River-adjacent and older West Columbia houses that need updates often wait longer than renovated suburban listings.',
    sellerPainPoints: [
      'Flood-adjacent or older mill-area homes can lose financed buyers after inspection.',
      'Landlords tired of turnover near the riverfront and I-26 corridor.',
      'Estate properties with belongings still inside and heirs out of the Midlands.',
    ],
    whyCash:
      'We buy West Columbia houses as-is and coordinate the Lexington County attorney closing so sellers are not waiting on repairs or a retail listing cycle.',
  },
  {
    slug: 'lexington-sc',
    name: 'Lexington',
    county: 'Lexington County',
    state: 'South Carolina',
    stateAbbr: 'SC',
    zipSamples: ['29072', '29073'],
    heroAlt: 'We buy houses in Lexington South Carolina for cash',
    metaDescription:
      'Sell your Lexington, SC house for cash. Lexington County as-is buyer for inherited, probate, and distressed properties.',
    marketContext:
      'Lexington is the county seat and a higher price-point suburb of Columbia. Typical home values (Zillow, Nov. 30, 2026) were $268,296 countywide, and Redfin’s median sale price for the three months ending November 2026 was $294,404. Suburban demand is real, but dated houses, HOA issues, or estate condition still stretch days on market.',
    sellerPainPoints: [
      'Homes that need updates compete poorly with newer Lexington subdivision inventory.',
      'Inherited Lexington County houses with deferred maintenance and out-of-area heirs.',
      'Relocation sales that cannot wait 60+ days for a financed buyer.',
    ],
    whyCash:
      'Macro Real Estate Investing provides a straightforward cash path in Lexington — one agreement, one attorney-supervised closing date, and no open-house cycle.',
  },
  {
    slug: 'cayce-sc',
    name: 'Cayce',
    county: 'Lexington County',
    state: 'South Carolina',
    stateAbbr: 'SC',
    zipSamples: ['29033'],
    heroAlt: 'We buy houses in Cayce South Carolina for cash',
    metaDescription:
      'Cayce SC cash home buyer. Fast as-is purchases in Lexington County. Inherited and high-maintenance properties welcome.',
    marketContext:
      'Cayce is a small Lexington County city on the Columbia side of the river. Price points are often below the Lexington suburban median, but retail buyers still expect condition. Older housing stock, rental conversions, and estate sales can sit while carrying costs continue.',
    sellerPainPoints: [
      'Older Cayce homes with roof, crawlspace, or electrical issues that fail financed inspections.',
      'Landlord exits on small rental portfolios near the river and I-77.',
      'Probate sales where heirs want a certain close rather than a listing.',
    ],
    whyCash:
      'We purchase Cayce homes as-is, pay customary seller-side costs as agreed, and close through a licensed South Carolina attorney.',
  },
  {
    slug: 'irmo-sc',
    name: 'Irmo',
    county: 'Lexington County',
    state: 'South Carolina',
    stateAbbr: 'SC',
    zipSamples: ['29063'],
    heroAlt: 'We buy houses in Irmo South Carolina for cash',
    metaDescription:
      'We buy houses in Irmo SC for cash. Lexington and Richland County as-is home buyer. Quick closings, no realtor commissions.',
    marketContext:
      'Irmo straddles the Lexington–Richland line northwest of Columbia and draws both owner-occupant and investor demand. County-level values sit in the mid-to-high $200,000s (Zillow, November 2026). Houses that show well still sell; deferred-maintenance and estate properties take longer.',
    sellerPainPoints: [
      'Split-county Irmo addresses that confuse out-of-area heirs and retail buyers.',
      'Lake Murray–adjacent or older Irmo homes needing updates before a financed sale.',
      'Relocation or inheritance timelines that do not fit a 60-day MLS cycle.',
    ],
    whyCash:
      'Cash sales in Irmo let you skip clean-out requirements and pre-list repairs, with a South Carolina attorney supervising title and recording.',
  },
  {
    slug: 'blythewood-sc',
    name: 'Blythewood',
    county: 'Richland County',
    state: 'South Carolina',
    stateAbbr: 'SC',
    zipSamples: ['29016'],
    heroAlt: 'We buy houses in Blythewood South Carolina for cash',
    metaDescription:
      'Blythewood cash home buyer. Richland County we buy houses as-is near the Scout Motors corridor. Inherited, probate, and distressed sales.',
    marketContext:
      'Blythewood is a growing Richland County town north of Columbia and the site of the Scout Motors Production Center. Job growth is a long-term demand driver, but individual sellers still face condition, title, and timing issues. A cash as-is sale is often simpler than listing a house that needs work while the surrounding market absorbs new employment.',
    sellerPainPoints: [
      'Inherited or vacant Blythewood houses that need work before a retail buyer will finance.',
      'Owners relocating for work who cannot carry two housing payments.',
      'Rural or larger-lot Richland County properties with a smaller financed-buyer pool.',
    ],
    whyCash:
      'We buy Blythewood-area houses as-is and work with Richland County closing attorneys familiar with estate and investor transfers.',
  },
];

export function getScCityBySlug(slug) {
  return scCities.find((c) => c.slug === slug);
}
