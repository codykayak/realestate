import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { captureAttribution, setAttributionContext } from '../utils/attribution';

/** Persist UTM / click-id attribution for the browsing session. */
export default function AttributionCapture() {
  const { pathname } = useLocation();

  useEffect(() => {
    captureAttribution();
  }, [pathname]);

  useEffect(() => {
    const cityMatch = pathname.match(/^\/we-buy-houses\/([^/]+)/);
    if (cityMatch) {
      setAttributionContext({ citySlug: cityMatch[1] });
    }
    if (pathname === '/south-carolina/spartanburg' || pathname.startsWith('/south-carolina/spartanburg/')) {
      setAttributionContext({ citySlug: 'spartanburg-sc', market: 'spartanburg' });
    } else if (pathname === '/south-carolina' || pathname.startsWith('/south-carolina/')) {
      setAttributionContext({ citySlug: 'columbia-sc', market: 'south-carolina' });
    }
    if (pathname === '/north-carolina' || pathname.startsWith('/north-carolina/')) {
      setAttributionContext({ citySlug: 'greensboro-nc', market: 'north-carolina' });
    }
    if (pathname === '/cash-buyers' || pathname === '/investors') {
      setAttributionContext({ market: 'cash-buyers' });
    }
    const situationMatch = pathname.match(/^\/sell\/([^/]+)/);
    if (situationMatch) {
      setAttributionContext({ situationSlug: situationMatch[1] });
    }
  }, [pathname]);

  return null;
}
