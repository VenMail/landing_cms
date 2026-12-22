import { useLocale } from '@/components/home/homeLocale.mjs';
import { ArrowUpRight } from 'lucide-react';
import MailFirstFooter from '@/components/home/MailFirstFooter';
import { SharedInboxScene } from '@/components/home/SharedInboxScene';
import { CampaignScene } from '@/components/home/FeatureScenes';
import MailFirstHeader from '@/components/home/MailFirstHeader';
import WorkspaceExperience from '@/components/home/WorkspaceExperience';
import CustomerTrustStrip from '@/components/home/CustomerTrustStrip';
import { customerTrust } from '@/data/customerTrust.mjs';
import { MailAndMoreHero, MezaExperience, MailAndMoreStory } from '@/components/home/MailAndMoreStory';
import { TrustStrip, SuiteGlance, StartupComparison, AgentConnectivity, WorkAnywhere } from '@/components/home/HomepageSections';
import IdleOfferBanner from '@/components/home/IdleOfferBanner';
import { PLANS, STANDARD_INCLUDED_ACCOUNTS, BUSINESS_INCLUDED_ACCOUNTS, businessSignupUrl, formatUsd, getPlanEstimates, signupUrl } from '@/config/pricing.mjs';

export default function Home() {
  const { locale, setLocale, copy } = useLocale();
  const plans = PLANS.filter(plan => ['standard', 'business'].includes(plan.id));
  return <div className="marketing-home bg-white text-[#202124]">
    <IdleOfferBanner text={copy.personalSignup} href={signupUrl('assistant')} dismissLabel={copy.dismissOffer} copyLabel={copy.copyAgentPrompt} copiedLabel={copy.agentPromptCopied} lang={copy.lang} />
    <MailFirstHeader />
    <main id="main-content">
      <MailAndMoreHero locale={locale} />
      <CustomerTrustStrip {...customerTrust} />
      <TrustStrip />
      <SuiteGlance />
      <section id="pricing" lang={copy.lang} className="scroll-mt-24 border-t border-[#dadce0] bg-[#fffaf6] px-4 py-16 sm:px-6 md:py-24"><div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-semibold tracking-[-.045em] text-[#241b18] sm:text-5xl">{copy.pricingHeading}</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[#66564d]">{copy.pricingSubheading}</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">{plans.map(plan => <article key={plan.id} className="rounded-2xl border border-[#eadfd7] bg-white p-6 sm:p-8"><h3 className="text-xl font-semibold">{plan.name}</h3><p className="mt-5 text-4xl font-semibold tracking-[-.03em]">{formatUsd(plan.monthly)}<span className="ml-1 text-base font-normal text-[#66564d]">{copy.perMonth}</span></p><p className="mt-4 text-sm text-[#66564d]">{plan.id === 'standard' ? STANDARD_INCLUDED_ACCOUNTS : BUSINESS_INCLUDED_ACCOUNTS} {copy.mailboxesIncluded}</p><a href={businessSignupUrl(plan.id)} className="mt-6 inline-flex min-h-11 items-center rounded-full border border-[#b9441f] px-5 text-sm font-semibold text-[#a63918] hover:bg-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">{copy.choose} {plan.name}</a></article>)}</div>
        <div className="mt-10 border-t border-[#eadfd7] pt-8">
          <h3 className="text-2xl font-semibold tracking-[-.03em] text-[#241b18]">{copy.growthHeading}</h3>
          <p className="mt-3 max-w-3xl text-base leading-7 text-[#66564d]">{copy.growthFormula}</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">{[50, 100].map(mailboxes => { const estimate = getPlanEstimates(mailboxes).business; const additional = mailboxes - BUSINESS_INCLUDED_ACCOUNTS; return <article key={mailboxes} className="rounded-2xl border border-[#eadfd7] bg-white p-6"><h4 className="text-xl font-semibold">{mailboxes} {copy.mailboxesIncluded}</h4><p className="mt-4 text-3xl font-semibold tracking-[-.03em]">{formatUsd(estimate.amount)}<span className="ml-1 text-base font-normal text-[#66564d]">{copy.perMonth}</span></p><p className="mt-3 text-sm leading-6 text-[#66564d]">{BUSINESS_INCLUDED_ACCOUNTS} {copy.growthIncluded} · {additional} {copy.growthAdditional}<br />{formatUsd(estimate.amount / mailboxes)} {copy.growthPerMailbox} · {estimate.storageGb.toLocaleString()} {copy.growthPooled}</p><a href={businessSignupUrl('business')} className="mt-5 inline-flex min-h-11 items-center rounded-full border border-[#b9441f] px-5 text-sm font-semibold text-[#a63918] hover:bg-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">{copy.choose} Business</a></article>; })}
            <article className="rounded-2xl bg-[#241b18] p-6 text-white"><h4 className="text-xl font-semibold">{copy.growthMoreHeading}</h4><p className="mt-4 text-sm leading-6 text-white/80">{copy.growthMoreBody}</p><a href="/enterprise" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-[#a63918] hover:bg-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">{copy.growthTalk} ↗</a></article>
          </div>
        </div>
        <a href="/pricing" className="mt-7 inline-flex min-h-11 items-center text-sm font-semibold text-orange-800 underline underline-offset-4">{copy.compare} ↗</a>
        <p className="mt-3 text-sm leading-6 text-[#76665c]">{copy.planCondition}</p><p className="mt-3 text-sm leading-6 text-[#76665c]">{copy.pricingNote}</p>
      </div></section>
      <MezaExperience copy={copy} />
      <WorkspaceExperience demoLabel={copy.demo} dismissLabel={locale === 'hi-IN' ? 'डेमो बंद करें' : locale === 'pt-BR' ? 'Fechar demonstração' : 'Dismiss demo'} />
      <section id="team-inbox" className="scroll-mt-24 border-t border-[#eadfd7] px-4 py-16 sm:px-6 md:py-20"><div className="mx-auto max-w-6xl"><div className="mb-8 max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[.16em] text-orange-800">Team inbox</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.045em] text-[#241b18]">One inbox. One connected team.</h2><p className="mt-4 max-w-xl text-base leading-7 text-[#66564d]">Coordinate customer conversations and replies.</p><a href="/product/mail" className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-orange-800 underline underline-offset-4">Explore business email ↗</a></div><SharedInboxScene /></div></section>
      <MailAndMoreStory />
      <StartupComparison />

      <section id="opportunities" className="scroll-mt-24 border-t border-[#eadfd7] bg-[#fff8f2] px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-orange-800">Campaigns and prospects</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.045em] text-[#241b18] sm:text-5xl">Get your newsletter out.</h2><p className="mt-5 max-w-lg text-base leading-7 text-[#66564d]">Tell ChatGPT what’s new and who should hear it — Venmail drafts, schedules and follows up.</p><p className="mt-4 max-w-lg text-sm leading-6 text-[#76665c]">Lists over 20,000 subscribers: $20/month includes the first 20,000, then $10/month per extra 20,000 subscribers, with a monthly send cap of 10 times the list size.</p><a href="/solutions/marketing" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-orange-800 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">Explore campaigns ↗</a></div>
          <div className="rounded-[2rem] bg-[#fff1eb] p-4 sm:p-7"><CampaignScene /></div>
        </div>
      </section>

      <AgentConnectivity />
      <section id="developers" className="scroll-mt-24 border-t border-[#eadfd7] bg-white px-4 py-16 sm:px-6 md:py-20"><div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-8"><div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[.16em] text-orange-800">Developers</p><h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-[#241b18] sm:text-4xl">Tired of Resend? Try Venmail API.</h2><p className="mt-4 text-base leading-7 text-[#66564d]">Email APIs, plus domain reputation and authentication checks.</p><p className="mt-2 text-sm text-[#76665c]">Scores are estimates — each mailbox provider decides final placement.</p></div><a href="/developers" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-orange-800 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">Explore developer APIs <ArrowUpRight size={15} aria-hidden="true" /></a></div></section>
      <WorkAnywhere />
    </main>
    <MailFirstFooter />
  </div>;
}
