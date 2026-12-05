import { useEffect, useState } from 'react';
import { PLANS, PERSONAL_SIGNUP_URL, businessSignupUrl, formatUsd, getOffer, getPlanEstimates, signupUrl } from '@/config/pricing.mjs';
import { mailboxCountError, pricingLocale, pricingLocales, signupWithAttribution } from '@/config/pricingLocales.mjs';

const choices = [['en', 'English'], ...Object.entries(pricingLocales).map(([id, copy]) => [id, copy.language])];

export function usePricingLocale() {
  const [locale, setLocale] = useState('en');
  const [search, setSearch] = useState('');
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = pricingLocale(params.get('lang'));
    const detected = (navigator.languages || [navigator.language]).map(pricingLocale).find(Boolean);
    setLocale(requested || detected || 'en');
    setSearch(window.location.search);
  }, []);
  const chooseLocale = value => {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', value);
    window.history.replaceState(window.history.state, '', url);
    setSearch(url.search);
    setLocale(value);
  };
  return { locale, search, chooseLocale };
}

export function PricingLanguage({ locale, chooseLocale }) {
  return <div className="mx-auto max-w-screen-xl px-4 pt-6 text-right"><label className="sr-only" htmlFor="pricing-language">Language / Idioma / भाषा / Langue</label><select id="pricing-language" value={locale} onChange={event => chooseLocale(event.target.value)} className="rounded-lg border border-[#eadfd7] bg-white px-3 py-2 text-sm text-[#35251e]">{choices.map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></div>;
}

export default function LocalizedPricing({ locale, search }) {
  const copy = pricingLocales[locale];
  const [count, setCount] = useState('5');
  const valid = /^[1-9]\d*$/.test(count) && Number(count) <= 65535;
  const estimates = valid ? getPlanEstimates(Number(count)) : null;
  const link = url => signupWithAttribution(url, search, locale);
  const planHref = plan => plan.checkout === 'quote' ? '/request-quote' : link(businessSignupUrl(plan.id));
  const action = plan => plan.checkout === 'quote' ? copy.quote : `${copy.choose} ${plan.name}`;
  return <main lang={locale} className="mx-auto max-w-screen-xl px-4 pb-20 pt-8 lg:px-6">
    <div className="mx-auto max-w-4xl text-center"><h1 className="text-balance text-4xl font-semibold tracking-tight text-gray-900 sm:text-6xl">{copy.title}</h1><p className="mt-4 text-lg text-gray-600">{copy.intro}</p><p className="mt-3 text-sm text-gray-600">{copy.tax}</p></div>
    <section className="mx-auto mt-12 max-w-6xl rounded-3xl border border-[#eadfd7] bg-[#fff8f2] p-6 sm:p-8" aria-label={copy.compare}>
      <label className="block text-sm font-semibold" htmlFor="localized-mailboxes">{copy.mailboxes}</label><input id="localized-mailboxes" type="number" min="1" max="65535" value={count} onChange={event => setCount(event.target.value)} aria-invalid={!valid} aria-describedby={!valid ? 'localized-mailboxes-error' : undefined} className="mt-2 h-11 w-36 rounded-xl border border-[#d8c6b9] bg-white px-3" />{!valid && <p id="localized-mailboxes-error" role="alert" className="mt-2 text-sm text-red-700">{mailboxCountError[locale]}</p>}
      {estimates && <div className="mt-5 grid gap-3 sm:grid-cols-2" aria-live="polite">{PLANS.slice(0, 2).map(plan => <div key={plan.id} className="rounded-2xl border border-[#eadfd7] bg-white p-5"><h2 className="font-semibold">{plan.name}</h2><p className="mt-2 text-3xl font-semibold">{formatUsd(estimates[plan.id].amount)}<span className="text-sm font-normal"> {copy.monthly}</span></p><p className="mt-2 text-sm">{estimates[plan.id].storageGb} GB · {copy.pooled}</p><a className="mt-3 inline-block font-semibold text-orange-800 underline" href={planHref(plan)}>{action(plan)}</a></div>)}</div>}
    </section>
    <div className="my-12 grid gap-6 md:grid-cols-3">{PLANS.map((plan, index) => <article key={plan.id} className={`flex flex-col rounded-2xl border p-7 ${plan.featured ? 'border-[#cf765b] bg-[#fff8f2]' : 'border-[#eadfd7] bg-white'}`}><h2 className="font-semibold">{plan.name}</h2><p className="mt-3 text-4xl font-medium">{plan.checkout === 'quote' ? copy.quote : <>{formatUsd(getOffer(plan.id).amount)}<span className="text-base text-gray-500">{copy.monthly}</span></>}</p><p className="mt-6 text-gray-800">{copy.descriptions[index]}</p><ul className="mb-8 mt-8 space-y-3 text-sm text-gray-700">{copy.features[index].map(feature => <li key={feature} className="flex gap-2"><span aria-hidden="true">✓</span>{feature}</li>)}</ul><a href={planHref(plan)} className="mt-auto rounded-lg bg-[#bf452b] px-4 py-3 text-center font-semibold text-white">{action(plan)}</a>{plan.id === 'business' && <a href="mailto:hello@venmail.io?subject=Annual%20Business%20plan" className="mt-4 text-center text-sm font-semibold text-orange-800 underline">{copy.annual}</a>}</article>)}</div>
    <p className="mx-auto max-w-3xl text-sm leading-6 text-gray-700">{copy.credits}</p>
    <section className="mb-16 mt-12 overflow-x-auto"><h2 className="mb-6 text-3xl font-semibold">{copy.compare}</h2><table className="min-w-full border text-left text-sm"><thead><tr>{[copy.plan,copy.mailboxes,copy.storage,copy.price,copy.next].map(label => <th key={label} scope="col" className="p-4">{label}</th>)}</tr></thead><tbody>{PLANS.map((plan, index) => <tr key={plan.id} className="border-t"><th scope="row" className="p-4">{plan.name}</th><td className="p-4">{index === 2 ? copy.custom : <>{index === 0 ? 5 : 30} · {copy.extra}</>}</td><td className="p-4">{index === 2 ? copy.custom : <>{index === 0 ? 25 : 200} GB · {copy.pooled}</>}</td><td className="p-4">{index === 2 ? copy.quote : `${formatUsd(getOffer(plan.id).amount)}${copy.monthly}`}</td><td className="p-4"><a className="text-orange-800 underline" href={planHref(plan)}>{action(plan)}</a></td></tr>)}</tbody></table></section>
    <section className="mx-auto max-w-6xl border-y border-[#eaded5] py-10"><p className="text-xs font-bold uppercase tracking-wide text-orange-800">{copy.freeLabel}</p><h2 className="mt-4 text-4xl font-semibold">{copy.freeTitle}</h2><p className="mt-4 text-gray-700">{copy.freeDesc}</p><div className="mt-6 flex flex-wrap gap-4"><a href={link(PERSONAL_SIGNUP_URL)} className="rounded-lg bg-[#bf452b] px-5 py-3 font-semibold text-white">{copy.personal}</a><a href={link(signupUrl('assistant'))} className="rounded-lg border border-[#d8c6b9] px-5 py-3 font-semibold">{copy.agent}</a></div></section>
    <section className="mt-12 text-center"><h2 className="text-2xl font-semibold">{copy.questions}</h2><a className="mt-4 inline-block font-semibold text-orange-800 underline" href="mailto:hello@venmail.io">{copy.contact}</a></section>
  </main>;
}
