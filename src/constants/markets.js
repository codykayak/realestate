/**
 * Public market URLs and shareable list links.
 * Swap COLUMBIA_SC_CASH_BUYER_LIST_URL for the live spreadsheet URL when it is ready.
 * Until then the market page cash-buyer section is the fallback destination.
 */
export const SOUTH_CAROLINA_MARKET_PATH = '/south-carolina';
export const COLUMBIA_SC_CASH_BUYER_LIST_ANCHOR = 'cash-buyers';
export const COLUMBIA_SC_CASH_BUYER_LIST_URL = `${SOUTH_CAROLINA_MARKET_PATH}#${COLUMBIA_SC_CASH_BUYER_LIST_ANCHOR}`;

export function isExternalMarketUrl(url) {
  return /^https?:\/\//i.test(url);
}
