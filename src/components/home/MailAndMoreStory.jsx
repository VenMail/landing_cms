import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, FileSignature, Table2 } from 'lucide-react';
import { businessSignupUrl } from '@/config/pricing.mjs';
import { trackCTAClick } from '@/utils/trackConversion';
import { SigningScene, OfficeScene, MeetingAccent } from './FeatureScenes';
import WorkflowReplay from './WorkflowReplay';
import BrandHeroArtwork from './BrandHeroArtwork';
import InboxPreviewLightbox from './InboxPreviewLightbox';

const stories = [
  { number: '01', icon: FileSignature, title: 'Sign and meet.', detail: 'Sign documents and meet for up to two hours.', note: 'Video meetings require initial setup.', href: '/product/meeting', action: 'Explore meetings', secondaryHref: 'https://m.venmail.io/signing', secondaryAction: 'Sign a document' },
  { number: '02', icon: Table2, title: 'Documents, spreadsheets & surveys.', detail: 'Draft documents, work together on spreadsheets and create surveys.', note: 'Start a document or survey from Meza when Venia Cloud is connected. Form payments require payment setup.', href: 'https://venia.cloud', action: 'Explore Venia Cloud', external: true },
];

export function MailAndMoreHero() {
  return <section className="overflow-hidden bg-white px-5 pb-8 pt-12 sm:px-6 lg:py-12">
    <div className="mx-auto grid max-w-6xl items-center gap-6 lg:min-h-[510px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-9">
      <div className="relative z-10 max-w-4xl">
        <h1 className="text-[clamp(2.4rem,6vw,4.125rem)] font-semibold leading-[1.09] tracking-[-.02em] text-[#212322]">Mail and more.<br /><span className="text-[#bf452b]">Work better.</span></h1>
        <p className="mt-6 max-w-md text-lg leading-8 text-[#595a59] sm:text-xl">Business email for humans and AI agents.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={businessSignupUrl('standard')} onClick={() => trackCTAClick('homepage_hero', 'mail_more', 'homepage_mail_more')} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#bf452b] px-6 text-sm font-semibold text-white transition hover:bg-[#802e1d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700">Get started <ArrowUpRight aria-hidden="true" size={16} /></a>
          <button type="button" onClick={() => { trackCTAClick('homepage_try_workspace', 'mail_more', 'homepage_mail_more'); window.dispatchEvent(new Event('venmail:open-workspace')); }} className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#dde5ed] bg-white px-6 text-sm font-semibold text-[#212322] transition hover:border-[#a6acb2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700">Try Meza</button>
          <a href="#meza-experience" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#dde5ed] bg-white px-6 text-sm font-semibold text-[#212322] transition hover:border-[#a6acb2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700">Explore Venmail</a>
        </div>
      </div>
      <BrandHeroArtwork />
    </div>
  </section>;
}

export function MezaExperience() {
  return <section id="meza-experience" className="scroll-mt-24 bg-white px-4 py-16 sm:px-6 md:py-24">
    <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-orange-800">Email and AI</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.045em] text-[#241b18] sm:text-5xl">Email, AI and your work.</h2><p className="mt-5 max-w-md text-lg font-semibold leading-7 text-[#241b18]">Superhuman meets business work</p><p className="mt-3 text-base leading-7 text-[#66564d]">Read, draft and follow up with Meza.</p><ul className="mt-7 space-y-3 border-t border-[#eadfd7] pt-5 text-sm text-[#66564d]"><li><strong className="text-[#241b18]">Your business. Your domain.</strong> Professional email at your domain.</li><li><strong className="text-[#241b18]">Sending health.</strong> SPF and DKIM setup for your domain.</li><li><strong className="text-[#241b18]">Keep conversations moving.</strong> Follow-up suggestions and conversation insights.</li></ul><a href="/product/mail" className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-orange-800 underline underline-offset-4">Explore business email ↗</a></div>
      <div><p className="mb-2 text-sm text-[#76665c]">Example data</p><WorkflowReplay /></div>
    </div>
    <div data-classic-inbox-showcase className="mx-auto mt-16 max-w-6xl border-t border-[#eadfd7] pt-10 sm:mt-20 sm:pt-12">
      <div className="mb-6 max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[.16em] text-orange-800">Email</p><h3 className="mt-3 text-2xl font-semibold tracking-[-.035em] text-[#241b18] sm:text-3xl">Classic inbox</h3><p className="mt-3 text-base leading-7 text-[#66564d]">Folders, search, compose and email tools.</p></div>
      <InboxPreviewLightbox />
    </div>
  </section>;
}

export function MailAndMoreStory() {
  const story = useRef(null);
  const progress = useRef(null);
  const [chapter, setChapter] = useState('Your business, connected.');

  useEffect(() => {
    const section = story.current;
    const bar = progress.current;
    if (!section || !bar || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const items = [...section.querySelectorAll('[data-story-reveal]')];
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('story-waiting');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 }) : null;
    if (observer) items.forEach(item => {
      if (item.getBoundingClientRect().top > window.innerHeight) item.classList.add('story-waiting');
      observer.observe(item);
    });
    const chapters = [...section.querySelectorAll('[data-story-chapter]')];
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const amount = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (rect.height + window.innerHeight)));
      bar.style.transform = `scaleX(${amount})`;
      const line = window.innerHeight * 0.45;
      const active = chapters.find(item => {
        const bounds = item.getBoundingClientRect();
        return bounds.top <= line && bounds.bottom > line;
      });
      if (active) {
        const title = active.getAttribute('data-story-chapter');
        if (title) setChapter(title);
      } else if (chapters.length && line < chapters[0].getBoundingClientRect().top) {
        setChapter('Your business, connected.');
      } else if (chapters.length && line >= chapters[chapters.length - 1].getBoundingClientRect().bottom) {
        setChapter('Documents, spreadsheets & surveys.');
      }
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      observer?.disconnect();
      items.forEach(item => item.classList.remove('story-waiting'));
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <section ref={story} id="mail-and-more" className="bg-white px-4 py-16 sm:px-6 md:py-24">
    <div className="mx-auto max-w-6xl">
      <div className="story-progress sticky top-[72px] z-20 border-b border-[#f1ded0] bg-white/95 backdrop-blur" aria-hidden="true">
        <div className="flex h-12 items-center gap-2"><Image key={chapter} src="/venmail-mascot.png" width={36} height={35} alt="" className="chapter-mascot h-9 w-9 object-contain" /><span className="truncate text-xs font-semibold text-[#6b5143]">{chapter}</span></div>
        <div className="h-[3px] overflow-hidden bg-[#f6e7dc]"><div ref={progress} className="h-full origin-left bg-orange-600" style={{ transform: 'scaleX(0)' }} /></div>
      </div>
      <div data-story-reveal className="story-reveal grid gap-5 border-b border-[#eaded5] pb-10 pt-8 md:grid-cols-[1fr_1fr] md:items-end">
        <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-800">Mail and more</p><h2 className="mt-4 max-w-xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-[#241b18] sm:text-5xl">Your business,<br /><span className="text-orange-700">connected.</span></h2></div>
        <p className="max-w-md text-base leading-7 text-[#6b5c53] md:justify-self-end">Email, documents, spreadsheets, surveys and meetings.</p>
      </div>
      <div>
        {stories.map(({ number, icon: Icon, title, detail, note, href, action, secondaryHref, secondaryAction, external }, index) => {
          const scenes = [<SigningScene key="signing" />, <OfficeScene key="office" />];
          return <article key={number} data-story-reveal data-story-chapter={title} className="story-reveal grid items-center gap-8 border-b border-[#eaded5] py-12 sm:py-16 md:grid-cols-2 md:gap-12 lg:gap-20">
            <div className={index % 2 ? 'md:order-last' : ''}>
              <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#fff1e6] text-[#b93e1b]"><Icon aria-hidden="true" size={20} /></span><span aria-hidden="true" className="text-xs font-semibold tracking-[0.12em] text-[#a39184]">{number} / 02</span></div>
              <h3 className="mt-6 text-3xl font-semibold tracking-[-0.04em] text-[#241b18] sm:text-4xl">{title}</h3>
              <p className="mt-4 max-w-md text-base leading-7 text-[#6b5c53]">{detail}</p>
              {note && <p className="mt-3 text-xs leading-5 text-[#76665c]">{note}</p>}
              <div className="mt-4 flex flex-wrap gap-x-5">
                {href && <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="inline-flex min-h-11 w-fit items-center gap-1 text-sm font-semibold text-orange-800 underline decoration-orange-200 underline-offset-4 hover:text-orange-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700">{action}<ArrowUpRight aria-hidden="true" size={15} /></a>}
                {secondaryHref && <a href={secondaryHref} className="inline-flex min-h-11 w-fit items-center gap-1 text-sm font-semibold text-orange-800 underline decoration-orange-200 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700">{secondaryAction}<ArrowUpRight aria-hidden="true" size={15} /></a>}
              </div>
            </div>
            <div className="relative rounded-[2rem] bg-[#fff6ef] p-4 sm:p-7">{scenes[index]}{index === 0 && <MeetingAccent />}</div>
          </article>;
        })}
      </div>
    </div>
    <style jsx>{`@media (prefers-reduced-motion: no-preference) { .story-reveal { transition: opacity 500ms ease, transform 500ms cubic-bezier(.2,.7,.2,1); } .story-waiting:not(:focus-within) { opacity: 0; transform: translateY(18px); } .chapter-mascot { animation: chapter-hop 300ms ease-out; } .story-reveal:not(.story-waiting) :global(.scene-reply) { animation: scene-arrive 900ms 350ms both; } @keyframes scene-arrive { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } } @keyframes chapter-hop { 50% { transform: translateY(-4px) rotate(5deg); } } } @media (prefers-reduced-motion: reduce) { .story-progress { display: none; } }`}</style>
  </section>;
}
