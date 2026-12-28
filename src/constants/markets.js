/**
 * Public market URLs and shareable list links.
 * Swap the *_URL constants for live spreadsheet URLs when they are ready.
 * Until then each market page list section is the fallback destination.
 */
export const SOUTH_CAROLINA_MARKET_PATH = '/south-carolina';
export const SPARTANBURG_SC_MARKET_PATH = '/south-carolina/spartanburg';
export const NORTH_CAROLINA_MARKET_PATH = '/north-carolina';

export const COLUMBIA_SC_CASH_BUYER_LIST_ANCHOR = 'cash-buyers';
export const COLUMBIA_SC_CASH_BUYER_LIST_URL = `${SOUTH_CAROLINA_MARKET_PATH}#${COLUMBIA_SC_CASH_BUYER_LIST_ANCHOR}`;

export const SPARTANBURG_SC_TOP50_LIST_ANCHOR = 'top-50';
export const SPARTANBURG_SC_TOP50_LIST_URL = `${SPARTANBURG_SC_MARKET_PATH}#${SPARTANBURG_SC_TOP50_LIST_ANCHOR}`;

export const NORTH_CAROLINA_TOP50_LIST_ANCHOR = 'top-50';
export const NORTH_CAROLINA_TOP50_LIST_URL = `${NORTH_CAROLINA_MARKET_PATH}#${NORTH_CAROLINA_TOP50_LIST_ANCHOR}`;

export function isExternalMarketUrl(url) {
  return /^https?:\/\//i.test(url);
}
