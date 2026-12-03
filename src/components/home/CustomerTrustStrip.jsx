import { useEffect, useRef, useState } from 'react';
import { approvedCustomerTrust } from '@/data/customerTrust.mjs';

function Brand({ brand, duplicate = false }) {
  const [failed, setFailed] = useState(false);
  return <li className="customer-brand">
    {failed || brand.textOnly ? <span>{brand.displayName}</span> : brand.iconWithName
      ? <span className="customer-brand-paired"><img src={brand.asset} alt="" width="28" height="28" onError={() => setFailed(true)} /><span>{brand.displayName}</span></span>
      : <img src={brand.asset} alt={duplicate ? '' : brand.displayName} width="120" height="36" onError={() => setFailed(true)} />}
  </li>;
}

/** Only verified adoption and approved customer-owned assets may appear. */
export default function CustomerTrustStrip({ adoption, outgoing, brands = [] }) {
  const strip = useRef(null);
  const originalTrack = useRef(null);
  const windowRef = useRef(null);
  const [animated, setAnimated] = useState(false);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [duration, setDuration] = useState(30);
  const [trackFillsWindow, setTrackFillsWindow] = useState(false);
  const trust = approvedCustomerTrust(adoption, brands);
  const verified = trust !== null;
  const approved = trust?.brands ?? [];
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = window.matchMedia('(max-width: 640px)');
    const update = () => setAnimated(!media.matches && !mobile.matches);
    update();
    media.addEventListener?.('change', update);
    mobile.addEventListener?.('change', update);
    const visibility = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', visibility);
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => setInView(entries.some(entry => entry.isIntersecting))) : null;
    if (observer && strip.current) observer.observe(strip.current); else setInView(true);
    return () => { media.removeEventListener?.('change', update); mobile.removeEventListener?.('change', update); document.removeEventListener('visibilitychange', visibility); observer?.disconnect(); };
  }, []);
  useEffect(() => {
    const track = originalTrack.current;
    if (!track) return undefined;
    const measure = () => {
      const width = track.getBoundingClientRect().width;
      setDuration(Math.max(1, width / 30));
      setTrackFillsWindow(width >= (windowRef.current?.getBoundingClientRect().width ?? Infinity));
    };
    measure();
    const observer = 'ResizeObserver' in window ? new ResizeObserver(measure) : null;
    observer?.observe(track);
    if (windowRef.current) observer?.observe(windowRef.current);
    return () => observer?.disconnect();
  }, [verified, approved.length, animated]);
  if (!verified) return null;
  const canMove = animated && approved.length > 1 && trackFillsWindow;
  const moving = canMove && inView && visible && !paused;
  const statement = adoption.metric === 'users' ? `Trusted by ${adoption.count.toLocaleString()}+ users` : `Powering ${adoption.count.toLocaleString()}+ email accounts`;
  const hasVerifiedOutgoing = outgoing?.metric === 'outgoing_submissions' && Number.isInteger(outgoing.count) && outgoing.count >= 4000000 && outgoing.verifiedAt;
  return <section ref={strip} aria-label="Customer trust" className="customer-trust border-t border-[#eadfd7] bg-white px-4 py-6 sm:px-6">
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-x-10 gap-y-3"><div><h2 className="text-base font-semibold text-[#241b18]">{statement}</h2></div>{hasVerifiedOutgoing && <div><p className="text-base font-semibold text-[#241b18]">Over 4 million emails sent</p></div>}</div>
        {canMove && <button type="button" className="min-h-11 text-sm font-semibold text-orange-800 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700" onClick={() => setPaused(value => !value)}>{paused ? 'Resume logos' : 'Pause logos'}</button>}
      </div>
      {approved.length > 0 && <div ref={windowRef} className={`customer-window ${canMove ? 'can-move' : ''} ${moving ? '' : 'is-paused'}`}>
        <div className="customer-track" style={{ '--duration': `${duration}s` }}>
          <ul ref={originalTrack} className="customer-list" aria-label="Customers">{approved.map(brand => <Brand key={brand.id} brand={brand} />)}</ul>
          {animated && approved.length > 1 && <ul className="customer-list customer-copy" aria-hidden="true">{approved.map(brand => <Brand key={brand.id} brand={brand} duplicate />)}</ul>}
        </div>
      </div>}
    </div>
    <style jsx>{`
      .customer-window { overflow-x: auto; margin-top: 16px; }
      .customer-track { display: flex; width: max-content; }
      .customer-list { display: flex; align-items: center; gap: 3rem; min-height: 80px; padding: 0 3rem 0 0; margin: 0; list-style: none; }
      .customer-copy { display: none; }
      .can-move { overflow: hidden; mask-image: linear-gradient(to right, transparent, black 3%, black 97%, transparent); }
      .can-move .customer-copy { display: flex; }
      .can-move .customer-track { animation: trust-scroll var(--duration) linear infinite; }
      .is-paused .customer-track { animation-play-state: paused; }
      .customer-window:hover .customer-track, .customer-trust:focus-within .customer-track { animation-play-state: paused; }
      @keyframes trust-scroll { to { transform: translateX(-50%); } }
      @media (prefers-reduced-motion: reduce) { .customer-track { animation: none !important; width: 100%; } .customer-copy { display: none !important; } .customer-window { overflow: visible; } .customer-list { flex-wrap: wrap; padding-right: 0; } }
      @media (max-width: 640px) { .customer-window { overflow: visible; } .customer-track { width: 100%; } .customer-list { flex-wrap: wrap; gap: 1rem 1.5rem; min-height: 72px; padding-right: 0; } }
    `}</style>
    <style jsx global>{`
      .customer-trust .customer-brand { display: flex; flex: none; align-items: center; justify-content: center; min-width: 100px; color: #35251e; font-weight: 600; }
      .customer-trust .customer-brand img { display: block; width: auto; max-width: 120px; height: auto; max-height: 36px; object-fit: contain; }
      .customer-trust .customer-brand-paired { display: inline-flex; align-items: center; gap: .5rem; white-space: nowrap; }
      .customer-trust .customer-brand-paired img { width: 28px; height: 28px; }
      @media (max-width: 640px) { .customer-trust .customer-brand { min-width: 85px; } .customer-trust .customer-brand img { max-width: 105px; max-height: 28px; } }
    `}</style>
  </section>;
}
