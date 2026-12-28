/**
 * North Carolina market content — Greensboro, Winston-Salem, Fayetteville,
 * Rocky Mount, and Goldsboro. Figures are labeled with source and as-of date.
 */

export const NC_MARKET_STATS = [
  {
    label: 'Guilford County typical home value',
    value: '$269,894',
    detail: 'Zillow Home Value Index, updated Nov. 30, 2026; down 0.5% year over year. Greensboro city: $256,273.',
  },
  {
    label: 'Forsyth County typical home value',
    value: '$276,555',
    detail: 'Zillow Home Value Index, updated Nov. 30, 2026; down 0.4% year over year. Winston-Salem city: $255,764.',
  },
  {
    label: 'Cumberland County typical home value',
    value: '$225,767',
    detail: 'Zillow Home Value Index, updated Nov. 30, 2026; down 0.4% year over year. Fayetteville city: $219,326.',
  },
  {
    label: 'Nash County typical home value',
    value: '$231,254',
    detail: 'Zillow Home Value Index, November 2026; up 0.7% year over year. Rocky Mount city: $182,779 as of Nov. 30, 2026.',
  },
  {
    label: 'Wayne County typical home value',
    value: '$177,000',
    detail: 'Zillow Home Value Index, November 2026; down 3.1% year over year. Goldsboro city: $185,111 as of Nov. 30, 2026.',
  },
  {
    label: 'Average NC assignment fee',
    value: '~$22,000',
    detail: 'GoForClose stats page, updated Oct. 24, 2026, citing a survey of 1,000+ wholesalers: NC and GA about $22K, versus about $13K nationally. Survey average, not a quote for any one deal.',
  },
];

export const NC_DEMAND_DRIVERS = [
  {
    title: 'Greensboro — Piedmont Triad logistics, Toyota, UNCG and NC A&T',
    body: 'Greensboro sits in the Piedmont Triad at the I-40 / I-85 crossroads, with FedEx’s Mid-Atlantic air hub at Piedmont Triad International Airport. Toyota Battery Manufacturing North Carolina opened in Liberty, Randolph County, in November 2025: a $13.9 billion plant expected to create more than 5,100 jobs, according to NC Commerce and Toyota. UNC Greensboro reported Fall 2026 enrollment of 19,078. NC A&T reported about 15,700 students and a record freshman class that fall. Those employers and campuses support rental and workforce housing demand across Guilford County.',
  },
  {
    title: 'Winston-Salem — Wake Forest and Atrium Health',
    body: 'A December 2026 study released by Wake Forest University found that Wake Forest and Atrium Health Wake Forest Baptist generate $11.4 billion in annual North Carolina economic impact and are the largest employer in Winston-Salem and Forsyth County, with $4.2 billion in local impact. Medical, university, and research employment supports both owner-occupant and rental demand.',
  },
  {
    title: 'Fayetteville — Fort Bragg military rental demand',
    body: 'The installation west of Fayetteville is officially Fort Bragg again. The Army redesignated Fort Liberty as Fort Bragg effective Feb. 10, 2025. Military OneSource lists 48,775 active-duty soldiers and 70,109 active-duty family members, and calls Fort Bragg the largest U.S. Army base by population. PCS turnover and off-post housing keep Cumberland County rental demand steady, including for houses that need work.',
  },
  {
    title: 'Rocky Mount and Goldsboro — I-95, Seymour Johnson, lower entry prices',
    body: 'Rocky Mount sits on the I-95 corridor in Nash County and also extends into Edgecombe County. Goldsboro is the Wayne County seat and home of Seymour Johnson Air Force Base. The base’s FY24 economic-impact summary reported $1.205 billion in total impact and 11,301 personnel including dependents. City typical values in both markets were under $186,000 on Zillow as of Nov. 30, 2026, well below the Triad county figures.',
  },
];

const NC_PATH = '/north-carolina';

export const ncCities = [
  {
    slug: 'greensboro-nc',
    name: 'Greensboro',
    county: 'Guilford County',
    state: 'North Carolina',
    stateAbbr: 'NC',
    marketPath: NC_PATH,
    zipSamples: ['27401', '27403', '27405', '27406', '27407', '27410'],
    heroAlt: 'We buy houses in Greensboro North Carolina for cash',
    metaDescription:
      'Sell your Greensboro, NC house for cash. Macro Real Estate Investing buys as-is homes in Guilford County, including inherited, probate, and distressed properties. Attorney-supervised closings.',
    marketContext:
      'Zillow’s Home Value Index put the typical Greensboro home at $256,273 as of Nov. 30, 2026, down 0.9% year over year, with homes going pending in around 33 days. Guilford County’s typical value was $269,894. Logistics, Toyota’s battery plant in nearby Liberty, UNCG, and NC A&T support demand, but older houses that need work or sit in probate still take longer than renovated listings.',
    sellerPainPoints: [
      'Older Greensboro homes that need roof, HVAC, or foundation work before a financed buyer will close.',
      'Landlord exits near the universities and the airport logistics corridor.',
      'Heirs living outside Guilford County managing probate and an attorney-supervised closing from a distance.',
    ],
    whyCash:
      'A direct cash sale in Greensboro skips showings, repair credits, and buyer-financing fall-through. North Carolina residential closings are supervised by a licensed NC attorney.',
  },
  {
    slug: 'winston-salem-nc',
    name: 'Winston-Salem',
    county: 'Forsyth County',
    state: 'North Carolina',
    stateAbbr: 'NC',
    marketPath: NC_PATH,
    zipSamples: ['27101', '27103', '27104', '27105', '27106', '27107'],
    heroAlt: 'We buy houses in Winston-Salem North Carolina for cash',
    metaDescription:
      'Cash home buyer in Winston-Salem, NC. Forsyth County as-is purchases, inherited homes, and landlord exits near the Wake Forest and Atrium Health corridor.',
    marketContext:
      'Zillow’s Home Value Index put the typical Winston-Salem home at $255,764 as of Nov. 30, 2026, down 0.6% year over year, with homes going pending in around 34 days. Forsyth County’s typical value was $276,555. Wake Forest and Atrium Health Wake Forest Baptist anchor local employment, but dated houses and estate properties still face longer timelines.',
    sellerPainPoints: [
      'Older Winston-Salem homes competing with updated listings near the medical corridor.',
      'Inherited houses with deferred maintenance and out-of-area heirs.',
      'Relocation sales that cannot wait out a financed-buyer timeline.',
    ],
    whyCash:
      'We buy Winston-Salem houses as-is and coordinate the North Carolina attorney closing.',
  },
  {
    slug: 'fayetteville-nc',
    name: 'Fayetteville',
    county: 'Cumberland County',
    state: 'North Carolina',
    stateAbbr: 'NC',
    marketPath: NC_PATH,
    zipSamples: ['28301', '28303', '28304', '28306', '28311', '28314'],
    heroAlt: 'We buy houses in Fayetteville North Carolina for cash',
    metaDescription:
      'Sell your Fayetteville, NC house for cash. Cumberland County as-is buyer near Fort Bragg. Inherited, probate, and military relocation sales.',
    marketContext:
      'Zillow’s Home Value Index put the typical Fayetteville home at $219,326 as of Nov. 30, 2026, down 0.6% year over year, with homes going pending in around 38 days. Cumberland County’s typical value was $225,767. Fort Bragg PCS cycles create steady rental demand, and they also leave vacant or tenant-occupied houses that owners no longer want to manage.',
    sellerPainPoints: [
      'Military relocation sales with a hard report date.',
      'Rental houses with deferred maintenance after repeated PCS turnover.',
      'Probate files where heirs live outside Cumberland County.',
    ],
    whyCash:
      'A cash close in Fayetteville can match a PCS or estate timeline without waiting on a financed buyer.',
  },
  {
    slug: 'rocky-mount-nc',
    name: 'Rocky Mount',
    county: 'Nash County',
    state: 'North Carolina',
    stateAbbr: 'NC',
    marketPath: NC_PATH,
    zipSamples: ['27801', '27803', '27804'],
    heroAlt: 'We buy houses in Rocky Mount North Carolina for cash',
    metaDescription:
      'Rocky Mount NC cash home buyer. Nash County as-is purchases on the I-95 corridor. Inherited and distressed sales.',
    marketContext:
      'Zillow’s Home Value Index put the typical Rocky Mount home at $182,779 as of Nov. 30, 2026, down 0.5% year over year, with homes going pending in around 57 days. Nash County’s typical value was $231,254 in November 2026. Rocky Mount also extends into Edgecombe County. Lower entry prices help investors, but houses that need work can sit longer than the Triad markets.',
    sellerPainPoints: [
      'I-95 corridor houses that need repairs before a retail listing.',
      'Split Nash / Edgecombe addresses that complicate an estate sale.',
      'Heirs who want a certain close rather than a long days-on-market cycle.',
    ],
    whyCash:
      'We buy Rocky Mount houses as-is and close through a licensed North Carolina attorney.',
  },
  {
    slug: 'goldsboro-nc',
    name: 'Goldsboro',
    county: 'Wayne County',
    state: 'North Carolina',
    stateAbbr: 'NC',
    marketPath: NC_PATH,
    zipSamples: ['27530', '27534'],
    heroAlt: 'We buy houses in Goldsboro North Carolina for cash',
    metaDescription:
      'Goldsboro cash home buyer. Wayne County as-is purchases near Seymour Johnson AFB. Inherited, probate, and military sales.',
    marketContext:
      'Zillow’s Home Value Index put the typical Goldsboro home at $185,111 as of Nov. 30, 2026, down 2.5% year over year. Wayne County’s typical value was about $177,000 in November 2026. Seymour Johnson AFB is the local economic anchor. Redfin reported a $190,000 Goldsboro median sale price for the three months ending November 2026 and 79 median days on market.',
    sellerPainPoints: [
      'Military relocation sales tied to Seymour Johnson orders.',
      'Lower-price-point houses that still need more rehab than a financed buyer will accept.',
      'Estate properties with belongings still inside.',
    ],
    whyCash:
      'Cash sales in Goldsboro let sellers skip clean-out and pre-list repairs, with a North Carolina attorney supervising title and recording.',
  },
];

export function getNcCityBySlug(slug) {
  return ncCities.find((c) => c.slug === slug);
}
