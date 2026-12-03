import { SIGNUP_ORIGIN } from './pricing.mjs';

export function shouldShowWork10Offer(enabled, alreadyShown) {
  return enabled === 'true' && !alreadyShown;
}

export function work10SignupUrl() {
  const url = new URL(`${SIGNUP_ORIGIN}/get-started`);
  url.searchParams.set('promo', 'DISRUPTIVE');
  url.searchParams.set('plan', 'standard');
  url.searchParams.set('billing', 'monthly');
  return url.href;
}


export function mobileExitDestination(event, link, currentHref) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.download || (link.target && link.target.toLowerCase() !== '_self')) return null;
  try {
    const destination = new URL(link.href, currentHref);
    const current = new URL(currentHref);
    if (!['http:', 'https:'].includes(destination.protocol) || destination.hostname.toLowerCase() === 'm.venmail.io') return null;
    if (destination.origin === current.origin && destination.pathname === current.pathname && destination.search === current.search) return null;
    return destination.href;
  } catch {
    return null;
  }
}
