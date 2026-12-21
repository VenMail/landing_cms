import DefaultLayout from '@/components/layout/DefaultLayout';
import FAQs from '@/components/PageSections/FAQs';
import PricingPlans, { FreeMailboxOffer } from '@/components/PageSections/PricingPlans';
import PricingExitOffer from '@/components/PricingExitOffer';
import PlanCalculator from '@/components/PlanCalculator';
import BulkCampaignPricing from '@/components/PageSections/BulkCampaignPricing';
import LocalizedPricing, { PricingLanguage, usePricingLocale } from '@/components/LocalizedPricing';
import { useEffect } from 'react';
import { signupWithAttribution } from '@/config/pricingLocales.mjs';

export default function Pricing() {
  const { locale, search, chooseLocale } = usePricingLocale();
  useEffect(() => {
    const preserveAttribution = event => {
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!anchor) return;
      const url = new URL(anchor.href);
      if (!['m.venmail.io', 'app.venmail.io'].includes(url.hostname) || url.pathname !== '/register') return;
      anchor.href = signupWithAttribution(url.href, window.location.search, locale);
    };
    document.addEventListener('click', preserveAttribution, true);
    return () => document.removeEventListener('click', preserveAttribution, true);
  }, [locale]);
  return <DefaultLayout>
    <PricingLanguage locale={locale} chooseLocale={chooseLocale} />
    {locale !== 'en' ? <LocalizedPricing locale={locale} search={search} /> : <>
    <section className="w-full sm:py-16">
      <div className="relative isolate mx-auto max-w-screen-xl py-8 px-4 lg:px-6">
        <div className="text-center">
          <p className="uppercase text-sm text-black tracking-[0.3em]">pricing</p>
          <h1 className="mt-2 max-w-4xl mx-auto text-balance text-3xl font-semibold tracking-tight text-gray-900 sm:text-7xl">Pricing that grows with your business.</h1>
          <p className="mt-4 text-base text-gray-600 max-w-3xl mx-auto">Professional email for your team, with pooled storage and shared credits.</p>
        </div>
        <PlanCalculator />
        <PricingPlans comparison />
        <BulkCampaignPricing />
        <FreeMailboxOffer />
      </div>
    </section>
    <FAQs />
    <PricingExitOffer />
    </>}
  </DefaultLayout>;
}
