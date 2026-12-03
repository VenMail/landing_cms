import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';

export default function BrandHeroArtwork() {
  const visual = useRef(null);
  const maskId = useId().replace(/:/g, '');
  const [motion, setMotion] = useState('idle');
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const el = visual.current;
    if (!el || media.matches) return undefined;
    let played = false;
    if (!('IntersectionObserver' in window)) { setVisible(true); setMotion('playing'); return undefined; }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting && !played) { played = true; setMotion('playing'); }
    }, { threshold: 0.2 });
    observer.observe(el);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', onVisibility); };
  }, []);

  const replay = () => {
    if (motion === 'playing') { setPaused(value => !value); return; }
    setMotion('idle');
    requestAnimationFrame(() => { setPaused(false); setMotion('playing'); });
  };

  return <figure ref={visual} className="brand-hero-art" data-motion={motion} data-paused={paused || !visible || !pageVisible} aria-label="Meza drafts a reply to a customer email and suggests a follow-up.">
    <div className="brand-hero-stage">
      <svg className="brand-hero-geometry" viewBox="0 0 600 460" aria-hidden="true">
        <path className="brand-hero-paper" d="M51 136 307 30 551 139 310 387Z" fill="#FFF1EB" />
        <g className="brand-hero-line" fill="none" stroke="#FFAE9C" strokeWidth="2">
          <path d="M51 136 307 30 551 139 310 387 51 136Z" />
          <path d="m51 136 258 120 242-117M51 136l259 251 241-248" />
        </g>
      </svg>
      <div className="brand-hero-image">
        <Image src="/professional-address-art.webp" width={1536} height={1024} alt="" priority sizes="(max-width: 1023px) 90vw, 570px" className="brand-hero-illustration" />
        <svg className="hero-letter-story" viewBox="0 0 1536 1024" aria-hidden="true">
          <defs><mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1536" height="1024"><path fill="white" d="M0 0h1536v1024H0z" /><path fill="black" d="M494 417 725 569 765 542 Q783 527 802 542 L848 568 1077 417 1077 764 494 764Z" /></mask></defs>
          <g mask={`url(#${maskId})`}>
            <path d="M557 270 Q557 255 574 252 L980 224 Q998 222 999 241 L1014 455 848 568 802 541 Q783 527 765 542 L727 569 569 462Z" fill="#fffaf2" />
            <g className="hero-letter-page" onAnimationEnd={event => { if (event.currentTarget === event.target) setMotion('done'); }}>
              <g transform="rotate(-6 785 390)">
                <rect x="558" y="236" width="454" height="374" rx="15" fill="#fffaf2" stroke="#343434" strokeWidth="4" />
                <path d="M590 298h390" stroke="#e7d7cd" strokeWidth="4" />
                <g className="hero-story-phase hero-story-incoming">
                  <circle cx="609" cy="277" r="13" fill="#ff5c39" /><path d="M602 277h14m-7-7v14" stroke="white" strokeWidth="3" />
                  <text x="636" y="286" className="hero-story-eyebrow">NEW MESSAGE</text>
                  <text x="590" y="358" className="hero-story-title">A partnership?</text>
                  <text x="590" y="408" className="hero-story-detail">Could we meet next week?</text>
                </g>
                <g className="hero-story-phase hero-story-draft">
                  <path d="M609 260 614 273 627 278 614 283 609 296 604 283 591 278 604 273Z" fill="#bf452b" />
                  <text x="636" y="286" className="hero-story-eyebrow">MEZA DRAFTS</text>
                  <text x="590" y="358" className="hero-story-title">Ready to review</text>
                  <text x="590" y="408" className="hero-story-detail">Tuesday works for me.</text>
                </g>
                <g className="hero-story-phase hero-story-followup">
                  <circle cx="609" cy="278" r="14" fill="none" stroke="#bf452b" strokeWidth="5" /><path d="M609 268v11l8 5" fill="none" stroke="#bf452b" strokeWidth="4" strokeLinecap="round" />
                  <text x="636" y="286" className="hero-story-eyebrow">FOLLOW-UP</text>
                  <text x="590" y="358" className="hero-story-title">Keep in touch</text>
                  <text x="590" y="408" className="hero-story-detail">Follow up on Friday.</text>
                </g>
              </g>
            </g>
          </g>
        </svg>
      </div>
    </div>
    <figcaption className="hero-story-caption">
      <span className="hero-story-static">Email · AI-assisted replies · Follow-ups</span>
      <span className="hero-story-live hero-story-incoming">New message · A partnership?</span>
      <span className="hero-story-live hero-story-draft">Meza drafts · Ready for review</span>
      <span className="hero-story-live hero-story-followup">Follow-up · Friday</span>
    </figcaption>
    {motion !== 'idle' && <button type="button" className="brand-hero-control" onClick={replay} aria-label={motion === 'playing' ? (paused ? 'Resume animation' : 'Pause animation') : 'Replay animation'}>{motion === 'playing' ? (paused ? 'Resume' : 'Pause') : 'Replay'}</button>}
    <style jsx>{`
      .brand-hero-art { position: relative; isolation: isolate; width: 100%; margin: 0; padding-bottom: 34px; }
      .brand-hero-stage { position: relative; display: grid; place-items: center; aspect-ratio: 1.3; }
      .brand-hero-geometry { position: absolute; inset: 0; width: 100%; height: 100%; z-index: -1; overflow: visible; }
      .brand-hero-image { position: relative; width: 94%; }
      .brand-hero-art :global(.brand-hero-illustration) { display: block; width: 100%; height: auto; }
      .hero-letter-story { display: none; position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: visible; }
      .hero-story-eyebrow { fill: #a43a22; font-size: 27px; font-weight: 700; letter-spacing: 2px; }
      .hero-story-title { fill: #212322; font-size: 39px; font-weight: 700; }
      .hero-story-detail { fill: #595a59; font-size: 28px; }
      .hero-story-caption { position: relative; min-height: 22px; margin: 0; text-align: center; color: #595a59; font-size: 13px; font-weight: 600; }
      .hero-story-live { display: none; position: absolute; inset: 0; }
      .brand-hero-control { position: absolute; right: 0; bottom: 0; min-height: 44px; padding: 8px; color: #595a59; font-size: 12px; background: transparent; border: 0; cursor: pointer; }
      .brand-hero-control:focus-visible { outline: 2px solid #bf452b; outline-offset: 2px; }
      .brand-hero-art[data-motion='playing'] .hero-letter-story { display: block; }
      .brand-hero-art[data-motion='playing'] .hero-story-static { visibility: hidden; }
      .brand-hero-art[data-motion='playing'] .hero-story-live { display: block; }
      .brand-hero-art[data-motion='playing'] .brand-hero-line { stroke-dasharray: 1800; animation: hero-draw 4.5s ease-out both; }
      .brand-hero-art[data-motion='playing'] .brand-hero-paper { animation: hero-settle 4.5s ease-out both; }
      .brand-hero-art[data-motion='playing'] .hero-letter-page { animation: letter-rise 12s ease-in-out both; }
      .brand-hero-art[data-motion='playing'] .hero-story-incoming { animation: story-incoming 12s linear both; }
      .brand-hero-art[data-motion='playing'] .hero-story-draft { animation: story-draft 12s linear both; }
      .brand-hero-art[data-motion='playing'] .hero-story-followup { animation: story-followup 12s linear both; }
      .brand-hero-art[data-paused='true'] .brand-hero-line, .brand-hero-art[data-paused='true'] .brand-hero-paper, .brand-hero-art[data-paused='true'] .hero-letter-page, .brand-hero-art[data-paused='true'] .hero-story-phase, .brand-hero-art[data-paused='true'] .hero-story-live { animation-play-state: paused; }
      @keyframes hero-draw { from { stroke-dashoffset: 700; opacity: .4; } to { stroke-dashoffset: 0; opacity: 1; } }
      @keyframes hero-settle { from { transform: translate(8px, 8px); opacity: .6; } to { transform: translate(0, 0); opacity: 1; } }
      @keyframes letter-rise { 0% { transform: translateY(35px); } 10%, 26% { transform: translateY(-42px); } 32% { transform: translateY(-12px); } 39%, 59% { transform: translateY(-48px); } 65% { transform: translateY(-12px); } 72%, 91% { transform: translateY(-48px); } 100% { transform: translateY(0); } }
      @keyframes story-incoming { 0%, 27% { opacity: 1; } 32%, 100% { opacity: 0; } }
      @keyframes story-draft { 0%, 31% { opacity: 0; } 36%, 60% { opacity: 1; } 65%, 100% { opacity: 0; } }
      @keyframes story-followup { 0%, 64% { opacity: 0; } 69%, 96% { opacity: 1; } 100% { opacity: 0; } }
      @media (max-width: 480px) { .hero-story-caption { font-size: 12px; } }
      @media (prefers-reduced-motion: reduce) { .hero-letter-story, .hero-story-live { display: none !important; } .brand-hero-art[data-motion='playing'] .hero-story-static { visibility: visible; } .brand-hero-line, .brand-hero-paper { animation: none !important; } .brand-hero-control { display: none; } }
    `}</style>
  </figure>;
}
