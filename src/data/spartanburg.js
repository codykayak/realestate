/**
 * Spartanburg County, SC market content.
 * Figures are labeled with source and as-of date. Do not treat as appraisals.
 */

export const SPARTANBURG_MARKET_STATS = [
  {
    label: 'Spartanburg County typical home value',
    value: '$272,646',
    detail: 'Zillow Home Value Index, updated Nov. 30, 2026; up 0.3% year over year. Homes go pending in around 49 days.',
  },
  {
    label: 'City of Spartanburg typical home value',
    value: '$227,031',
    detail: 'Zillow Home Value Index, updated Nov. 30, 2026; down 0.5% year over year. Homes go pending in around 46 days.',
  },
  {
    label: 'Spartanburg County median sale price',
    value: '$268,838',
    detail: 'Redfin, three months ending November 2026; down 5.7% year over year; 68 median days on market.',
  },
  {
    label: 'City of Spartanburg median sale price',
    value: '$226,476',
    detail: 'Redfin, three months ending November 2026; down 10.2% year over year; 61 median days on market.',
  },
];

export const SPARTANBURG_WHOLESALE_STATS = [
  {
    label: 'Foreclosure rate',
    value: '0.26%',
    detail: 'ATTOM Mid-Year 2026: South Carolina statewide share of housing units with a foreclosure filing in January–June 2026 (6,419 filings; 1 in 381). This is the state rate, not a Spartanburg County-only rate. ATTOM ranked South Carolina second-worst among states for that period.',
  },
  {
    label: 'Price-cut percentage',
    value: '~31.6%',
    detail: 'A 2026 wholesale ranking cited about 31.6% of Spartanburg listings with a price cut, attributed to Zillow. Later Zillow-based metro readings were 31.4% in September 2026 and 28.5% in November 2026. Redfin reported 25.9% of Spartanburg County homes with price drops for the three months ending November 2026.',
  },
  {
    label: 'Flip rate',
    value: '12.1%',
    detail: 'ATTOM Q1 2026 Home Flipping Report: Spartanburg metro flips were 12.1% of home sales, fifth among metros analyzed. ATTOM also reported 79.7% of those flipped homes were bought with cash, second among metros.',
  },
  {
    label: 'Days to pending',
    value: '66 days',
    detail: 'A 2026 wholesale ranking cited 66 days to pending for Spartanburg. Zillow’s Nov. 30, 2026 county page reports homes going pending in around 49 days, and a November 2026 Zillow metro snapshot also showed about 49 days. Use 66 as the earlier ranking figure, not the latest Zillow reading.',
  },
];

export const SPARTANBURG_INVESTOR_ZIPS = [
  {
    zip: '29301',
    companies: 141,
    purchases: 198,
    medianPrice: '$150,000',
    note: 'West / central Spartanburg. Highest company-purchase median of these four ZIPs.',
  },
  {
    zip: '29302',
    companies: 85,
    purchases: 111,
    medianPrice: '$155,000',
    note: 'North Spartanburg. Active iBuyer and local LLC mix.',
  },
  {
    zip: '29303',
    companies: 123,
    purchases: 156,
    medianPrice: '$115,000',
    note: 'North / east Spartanburg. Lower company-purchase median; rental and flip activity.',
  },
  {
    zip: '29306',
    companies: 98,
    purchases: 135,
    medianPrice: '$106,500',
    note: 'South / west Spartanburg. Lowest company-purchase median of these four ZIPs.',
  },
];

export const SPARTANBURG_DEMAND_DRIVERS = [
  {
    title: 'BMW Manufacturing and the I-85 corridor',
    body: 'BMW Plant Spartanburg is the anchor employer on the Upstate I-85 corridor. A March 2023 University of South Carolina Darla Moore School of Business study found the plant’s annual South Carolina economic impact was about $26.7 billion and that it supported 42,935 jobs statewide, with more than 500 in-state suppliers, nearly 90 percent of them in the Upstate. BMW later announced a $1.7 billion expansion to prepare for electric-vehicle production and a high-voltage battery plant in Woodruff. That employment base supports both owner-occupant and rental demand from Spartanburg through Greer, Duncan, and the surrounding county.',
  },
  {
    title: 'Inland Port Greer',
    body: 'S.C. Ports’ Inland Port Greer sits on the I-85 / I-26 side of the Upstate and moves containers by rail to and from the Port of Charleston. A $55 million expansion completed in 2025 added rail and yard capacity and raised planned throughput to as many as 300,000 rail lifts a year. Port customers have included BMW, Michelin, and other manufacturers. Logistics and supplier hiring around Greer adds housing demand in Spartanburg County communities along that corridor.',
  },
  {
    title: 'County investment and rental demand',
    body: 'OneSpartanburg reported that projects it helped recruit in 2025 totaled $3.5 billion in capital investment and 1,024 new jobs, including manufacturing, aerospace, and a large computing-center project. New and expanding employers pull renters and buyers into Spartanburg, Boiling Springs, Greer, Duncan, Lyman, and Inman. Typical metro rent was about $1,430 a month in November 2026 on a Zillow-based snapshot, so workforce rental demand remains part of the investor exit.',
  },
];

export const spartanburgCities = [
  {
    slug: 'spartanburg-sc',
    name: 'Spartanburg',
    county: 'Spartanburg County',
    state: 'South Carolina',
    stateAbbr: 'SC',
    marketPath: '/south-carolina/spartanburg',
    zipSamples: ['29301', '29302', '29303', '29306', '29307'],
    heroAlt: 'We buy houses in Spartanburg South Carolina for cash',
    metaDescription:
      'Sell your Spartanburg, SC house for cash. Macro Real Estate Investing buys as-is homes in Spartanburg County, including inherited, probate, and distressed properties. Attorney-supervised closings.',
    marketContext:
      'The City of Spartanburg prices below the county as a whole. Zillow’s Home Value Index put the typical city home at $227,031 as of Nov. 30, 2026, while the county typical value was $272,646. Redfin reported a $226,476 city median sale price for the three months ending November 2026, down 10.2% year over year, with 61 median days on market. Older in-town houses that need work, have tenants, or sit in probate often take longer than renovated suburban listings.',
    sellerPainPoints: [
      'Older homes in 29301, 29303, and 29306 often need roof, HVAC, or foundation work that financed buyers flag.',
      'Landlords serving BMW, supplier, and downtown rental demand can get stuck with vacancy or deferred maintenance.',
      'Heirs living outside the Upstate struggle to clear Spartanburg County probate and an attorney-supervised closing from a distance.',
    ],
    whyCash:
      'A direct cash sale in Spartanburg skips showings, repair credits, and buyer-financing fall-through. Closings are supervised by a licensed South Carolina real estate attorney.',
  },
  {
    slug: 'greer-sc',
    name: 'Greer',
    county: 'Spartanburg County',
    state: 'South Carolina',
    stateAbbr: 'SC',
    marketPath: '/south-carolina/spartanburg',
    zipSamples: ['29650', '29651'],
    heroAlt: 'We buy houses in Greer South Carolina for cash',
    metaDescription:
      'Cash home buyer in Greer, SC. Spartanburg and Greenville County as-is purchases near the inland port and I-85 corridor.',
    marketContext:
      'Greer straddles Spartanburg and Greenville counties and sits near Inland Port Greer and the I-85 corridor. County-level Spartanburg values were about $273,000 on Zillow as of Nov. 30, 2026. Job growth around the port and manufacturers supports demand, but houses that need work still wait longer than move-in-ready listings.',
    sellerPainPoints: [
      'Split-county Greer addresses that confuse out-of-area heirs and retail buyers.',
      'Landlord exits near the port and highway corridors.',
      'Relocation sales that cannot wait out a 60-day listing cycle.',
    ],
    whyCash:
      'We buy Greer houses as-is and coordinate the South Carolina attorney closing, including files that cross the Spartanburg–Greenville line.',
  },
  {
    slug: 'boiling-springs-sc',
    name: 'Boiling Springs',
    county: 'Spartanburg County',
    state: 'South Carolina',
    stateAbbr: 'SC',
    marketPath: '/south-carolina/spartanburg',
    zipSamples: ['29316'],
    heroAlt: 'We buy houses in Boiling Springs South Carolina for cash',
    metaDescription:
      'Sell your Boiling Springs, SC house for cash. Spartanburg County as-is buyer for inherited, probate, and distressed properties.',
    marketContext:
      'Boiling Springs is a north Spartanburg County community with suburban demand tied to the city and I-85 employers. County typical values sit near $273,000 (Zillow, Nov. 30, 2026). Dated houses and estate properties still face longer timelines than renovated listings.',
    sellerPainPoints: [
      'Homes that need updates competing with newer Boiling Springs inventory.',
      'Inherited houses with deferred maintenance and out-of-area heirs.',
      'Owners relocating for work who cannot carry two housing payments.',
    ],
    whyCash:
      'Macro Real Estate Investing provides a cash path in Boiling Springs — one agreement, one attorney-supervised closing, and no open-house cycle.',
  },
  {
    slug: 'duncan-sc',
    name: 'Duncan',
    county: 'Spartanburg County',
    state: 'South Carolina',
    stateAbbr: 'SC',
    marketPath: '/south-carolina/spartanburg',
    zipSamples: ['29334'],
    heroAlt: 'We buy houses in Duncan South Carolina for cash',
    metaDescription:
      'Duncan SC cash home buyer. Fast as-is purchases in Spartanburg County near the I-85 industrial corridor.',
    marketContext:
      'Duncan sits on the I-85 industrial side of Spartanburg County, with supplier and manufacturing employment nearby. Price points often track the county more than the city of Spartanburg. Older mill-area and rental houses can sit when condition or title is complicated.',
    sellerPainPoints: [
      'Older Duncan homes with roof, crawlspace, or electrical issues that fail financed inspections.',
      'Landlord exits on small rental houses near the plants.',
      'Probate sales where heirs want a certain close rather than a listing.',
    ],
    whyCash:
      'We purchase Duncan homes as-is and close through a licensed South Carolina attorney.',
  },
  {
    slug: 'lyman-sc',
    name: 'Lyman',
    county: 'Spartanburg County',
    state: 'South Carolina',
    stateAbbr: 'SC',
    marketPath: '/south-carolina/spartanburg',
    zipSamples: ['29365'],
    heroAlt: 'We buy houses in Lyman South Carolina for cash',
    metaDescription:
      'We buy houses in Lyman SC for cash. Spartanburg County as-is home buyer. Quick closings, no realtor commissions.',
    marketContext:
      'Lyman is a small Spartanburg County town between Spartanburg and Greer. The buyer pool is thinner than in the city, so houses that need work or have title issues can sit. A cash as-is sale is often simpler than listing a property that will not pass a financed inspection.',
    sellerPainPoints: [
      'Small-town Lyman listings with a limited financed-buyer pool.',
      'Inherited houses that need clean-out and repairs before a retail sale.',
      'Estate timelines that do not fit a long MLS cycle.',
    ],
    whyCash:
      'Cash sales in Lyman let you skip clean-out requirements and pre-list repairs, with a South Carolina attorney supervising title and recording.',
  },
  {
    slug: 'inman-sc',
    name: 'Inman',
    county: 'Spartanburg County',
    state: 'South Carolina',
    stateAbbr: 'SC',
    marketPath: '/south-carolina/spartanburg',
    zipSamples: ['29349'],
    heroAlt: 'We buy houses in Inman South Carolina for cash',
    metaDescription:
      'Inman cash home buyer. Spartanburg County we buy houses as-is. Inherited, probate, and distressed sales.',
    marketContext:
      'Inman is a north Spartanburg County town with a smaller buyer pool than Spartanburg or Greer. County values are higher than the city of Spartanburg, but individual houses still sell on condition, title, and timing. Sellers who need certainty often cannot wait for the one retail buyer willing to take on a project house.',
    sellerPainPoints: [
      'Inherited or vacant Inman houses that need work before a retail buyer will finance.',
      'Rural or larger-lot properties with a smaller financed-buyer pool.',
      'Out-of-area heirs managing Spartanburg County probate from a distance.',
    ],
    whyCash:
      'We buy Inman-area houses as-is and work with Spartanburg County closing attorneys familiar with estate and investor transfers.',
  },
];

export function getSpartanburgCityBySlug(slug) {
  return spartanburgCities.find((c) => c.slug === slug);
}
