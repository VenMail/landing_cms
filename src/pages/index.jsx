import { useEffect, useState } from 'react';
import { homeLocale, suggestHomeLocale, validHomeLocale } from '@/components/home/homeLocale.mjs';
import { ArrowUpRight } from 'lucide-react';
import MailFirstFooter from '@/components/home/MailFirstFooter';
import { SharedInboxScene } from '@/components/home/SharedInboxScene';
import { CampaignScene } from '@/components/home/FeatureScenes';
import MailFirstHeader from '@/components/home/MailFirstHeader';
import WorkspaceExperience from '@/components/home/WorkspaceExperience';
import CustomerTrustStrip from '@/components/home/CustomerTrustStrip';
import { customerTrust } from '@/data/customerTrust.mjs';
import { MailAndMoreHero, MezaExperience, MailAndMoreStory } from '@/components/home/MailAndMoreStory';
import { TrustStrip, AgentConnectivity, WorkAnywhere, EnterpriseAndPartners } from '@/components/home/HomepageSections';
import { PLANS, STANDARD_INCLUDED_ACCOUNTS, BUSINESS_INCLUDED_ACCOUNTS, businessSignupUrl, formatUsd } from '@/config/pricing.mjs';

export default function Home() {
  const [locale, setLocale] = useState('en');
  const copy = homeLocale[locale];
  useEffect(() => {
    let saved = null;
    try { saved = validHomeLocale(localStorage.getItem('venmail.home.market-language')); } catch { /* Storage is optional. */ }
    setLocale(saved || suggestHomeLocale(Array.from(navigator.languages || [navigator.language])) || 'en');
  }, []);
  const selectLocale = event => {
    const selected = validHomeLocale(event.target.value);
    if (!selected) return;
    setLocale(selected);
    try { localStorage.setItem('venmail.home.market-language', selected); } catch { /* Preference lasts for this visit. */ }
  };
  const languageControl = <label className="relative inline-flex h-11 items-center rounded-lg border border-[#eadfd7] bg-white text-[#5f6368]"><span className="sr-only">{copy.marketLabel}</span><select aria-label={copy.marketLabel} value={locale} onChange={selectLocale} className="h-11 w-[4.6rem] cursor-pointer rounded-lg bg-transparent pl-2 pr-1 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700"><option value="en">EN</option><option value="en-IN">EN-IN</option><option value="hi-IN">हिन्दी</option><option value="pt-BR">PT-BR</option></select></label>;
  const plans = PLANS.filter(plan => ['standard', 'business'].includes(plan.id));
  return <div className="marketing-home bg-white text-[#202124]">
    <MailFirstHeader languageControl={languageControl} />
    <main id="main-content">
      <MailAndMoreHero locale={locale} />
      <CustomerTrustStrip {...customerTrust} />
      <TrustStrip />
      <MezaExperience copy={copy} />
      <WorkspaceExperience demoLabel={copy.demo} dismissLabel={locale === 'hi-IN' ? 'डेमो बंद करें' : locale === 'pt-BR' ? 'Fechar demonstração' : 'Dismiss demo'} />
      <MailAndMoreStory />

      <section id="opportunities" className="scroll-mt-24 border-t border-[#eadfd7] bg-[#fff8f2] px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-orange-800">Campaigns and prospects</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.045em] text-[#241b18] sm:text-5xl">Get your newsletter out.</h2><p className="mt-5 max-w-lg text-base leading-7 text-[#66564d]">Tell ChatGPT what’s new and who should hear it. Venmail drafts your newsletter and schedules it for your customers.</p><p className="mt-3 max-w-lg text-base leading-7 text-[#66564d]">Find new prospects and follow up, too.</p><a href="/solutions/marketing" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-orange-800 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">Explore campaigns ↗</a></div>
          <div className="rounded-[2rem] bg-[#fff1eb] p-4 sm:p-7"><CampaignScene /></div>
        </div>
      </section>

      <AgentConnectivity />
      <section id="developers" className="scroll-mt-24 border-t border-[#eadfd7] bg-white px-4 py-16 sm:px-6 md:py-20"><div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-8"><div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[.16em] text-orange-800">Developers</p><h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-[#241b18] sm:text-4xl">Tired of Resend? Try Venmail API.</h2><p className="mt-4 text-base leading-7 text-[#66564d]">Build with email APIs and check your domain reputation and authentication.</p><p className="mt-2 text-sm text-[#76665c]">Reputation scores are estimates, not inbox-provider ratings.</p></div><a href="/developers" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-orange-800 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">Explore developer APIs <ArrowUpRight size={15} aria-hidden="true" /></a></div></section>
      <section id="team-inbox" className="scroll-mt-24 border-t border-[#eadfd7] px-4 py-16 sm:px-6 md:py-20"><div className="mx-auto max-w-6xl"><div className="mb-8 max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[.16em] text-orange-800">Team inbox</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.045em] text-[#241b18]">One inbox. One connected team.</h2><p className="mt-4 max-w-xl text-base leading-7 text-[#66564d]">Coordinate customer conversations and replies.</p><p className="mt-2 text-sm text-[#76665c]">Shared inbox access may be limited.</p><a href="/product/mail" className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-orange-800 underline underline-offset-4">Explore business email ↗</a></div><SharedInboxScene /></div></section>
      <WorkAnywhere />
      <section id="migration" lang={copy.lang} className="scroll-mt-24 border-t border-[#eadfd7] bg-[#fffaf6] px-4 py-16 sm:px-6 md:py-20"><div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold tracking-[-.04em] text-[#241b18] sm:text-4xl">{copy.trustHeading}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[['migrationTitle', 'migrationBody', 'https://m.venmail.io/email-migrations/start'], ['deliveryTitle', 'deliveryBody', '/tools/email-header-analyzer'], ['storageTitle', 'storageBody', '/pricing'], ['supportTitle', 'supportBody', 'mailto:hello@venmail.io']].map(([title, body, href]) => <article key={title} className="rounded-2xl border border-[#eadfd7] bg-white p-6"><h3 className="font-semibold text-[#241b18]">{copy[title]}</h3><p className="mt-3 text-sm leading-6 text-[#66564d]">{copy[body]}</p><a href={href} className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-orange-800 underline underline-offset-4">{copy.learnMore} ↗</a></article>)}</div>
      </div></section>
      <EnterpriseAndPartners />

      <section id="pricing" lang={copy.lang} className="scroll-mt-24 border-t border-[#dadce0] bg-[#fffaf6] px-4 py-16 sm:px-6 md:py-24"><div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-semibold tracking-[-.045em] text-[#241b18] sm:text-5xl">{copy.pricingHeading}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">{plans.map(plan => <article key={plan.id} className="rounded-2xl border border-[#eadfd7] bg-white p-6 sm:p-8"><h3 className="text-xl font-semibold">{plan.name}</h3><p className="mt-5 text-4xl font-semibold tracking-[-.03em]">{formatUsd(plan.monthly)}<span className="ml-1 text-base font-normal text-[#66564d]">{copy.perMonth}</span></p><p className="mt-4 text-sm text-[#66564d]">{copy.upTo} {plan.id === 'standard' ? STANDARD_INCLUDED_ACCOUNTS : BUSINESS_INCLUDED_ACCOUNTS} {copy.mailboxes}</p><a href={businessSignupUrl(plan.id)} className="mt-6 inline-flex min-h-11 items-center rounded-full border border-[#b9441f] px-5 text-sm font-semibold text-[#a63918] hover:bg-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">{copy.choose} {plan.name}</a></article>)}</div>
        <a href="/pricing" className="mt-7 inline-flex min-h-11 items-center text-sm font-semibold text-orange-800 underline underline-offset-4">{copy.compare} ↗</a>
        <p className="mt-3 text-sm leading-6 text-[#76665c]">{copy.planCondition}</p><p className="mt-3 text-sm leading-6 text-[#76665c]">{copy.pricingNote}</p>
      </div></section>
    </main>
    <MailFirstFooter />
  </div>;
}
