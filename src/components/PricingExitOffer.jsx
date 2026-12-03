import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { useEffect, useRef, useState } from 'react';
import { mobileExitDestination, shouldShowWork10Offer, work10SignupUrl } from '@/config/work10Offer.mjs';

const SESSION_KEY = 'venmail_work10_offer_seen';

export default function PricingExitOffer() {
  const [open, setOpen] = useState(false);
  const [destination, setDestination] = useState(null);
  const triggered = useRef(false);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_WORK10_OFFER_ENABLED !== 'true') return undefined;
    const show = nextDestination => {
      if (triggered.current) return false;
      let seen = false;
      try { seen = sessionStorage.getItem(SESSION_KEY) === '1'; } catch { /* Session storage may be unavailable. */ }
      if (!shouldShowWork10Offer(process.env.NEXT_PUBLIC_WORK10_OFFER_ENABLED, seen)) return false;
      triggered.current = true;
      try { sessionStorage.setItem(SESSION_KEY, '1'); } catch { /* The ref still prevents repeats on this page. */ }
      setDestination(nextDestination);
      setOpen(true);
      return true;
    };
    const onExit = event => {
      if (!event.relatedTarget && event.clientY <= 0 && window.matchMedia('(hover: hover) and (pointer: fine)').matches) show(null);
    };
    const onLinkClick = event => {
      if (!window.matchMedia('(hover: none), (pointer: coarse)').matches || !(event.target instanceof Element)) return;
      const anchor = event.target.closest('a[href]');
      if (!anchor || anchor.closest('[role=dialog]')) return;
      const next = mobileExitDestination(event, { href: anchor.href, target: anchor.getAttribute('target') || '', download: anchor.hasAttribute('download') }, window.location.href);
      if (next && show(next)) event.preventDefault();
    };
    document.addEventListener('mouseout', onExit);
    document.addEventListener('click', onLinkClick, true);
    return () => {
      document.removeEventListener('mouseout', onExit);
      document.removeEventListener('click', onLinkClick, true);
    };
  }, []);

  return <Dialog open={open} onClose={() => setOpen(false)} className="relative z-[100]">
    <div className="fixed inset-0 bg-black/60" aria-hidden="true" />
    <div className="fixed inset-0 flex items-center justify-center overflow-y-auto p-4">
      <DialogPanel className="relative my-auto w-full max-w-lg rounded-2xl bg-white p-6 text-gray-900 shadow-2xl sm:p-8">
        <button type="button" onClick={() => setOpen(false)} aria-label="Close offer" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full text-2xl text-gray-600 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">×</button>
        <p className="pr-12 text-sm font-semibold uppercase tracking-wider text-orange-800">Limited offer</p>
        <DialogTitle className="mt-3 pr-8 text-3xl font-semibold tracking-tight">20% off your first billing period</DialogTitle>
        <p className="mt-2 text-lg font-medium">Standard from $4 for the first month</p>
        <ul className="mt-5 space-y-2 text-sm leading-6 text-gray-700">
          <li>One .work domain registration included for the first year, subject to eligibility and availability.</li>
          <li>Unlimited email aliases, subject to organization settings.</li>
          <li>Standard renews at $5/month for up to five users. Domain renewal fees apply and may change.</li>
        </ul>
        <p className="mt-4 text-sm text-gray-600">Code DISRUPTIVE applies to the first billing period, including additional mailboxes purchased during that period. Offers cannot be combined. Final price confirmed at checkout.</p>
        <a href={work10SignupUrl()} className="mt-6 flex min-h-12 items-center justify-center rounded-lg bg-orange-700 px-5 text-center font-semibold text-white hover:bg-orange-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">Choose this offer</a>
        <button type="button" onClick={() => { setOpen(false); if (destination) window.location.assign(destination); }} className="mt-2 flex min-h-11 w-full items-center justify-center text-sm font-medium text-gray-700 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">No thanks</button>
      </DialogPanel>
    </div>
  </Dialog>;
}
