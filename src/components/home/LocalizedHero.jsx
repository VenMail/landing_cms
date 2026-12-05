import { useEffect, useState } from 'react';
import { homeLocale, suggestHomeLocale, validHomeLocale } from './homeLocale.mjs';

const preferenceKey = 'venmail.home.market-language';
const options = [
  ['en', 'English · Global'],
  ['en-IN', 'English · India'],
  ['hi-IN', 'हिन्दी · भारत'],
  ['pt-BR', 'Português · Brasil'],
];

/**
 * Localized homepage hero. Demo is shown only when a verified destination or
 * an opening handler is supplied; the caller owns the actual demo experience.
 */
export default function LocalizedHero({ signupHref, onSignup, onDemo, demoHref, plansHref = '/pricing', onLocaleChange }) {
  const [locale, setLocale] = useState('en');
  const [suggestion, setSuggestion] = useState(null);
  const copy = homeLocale[locale];

  useEffect(() => {
    let stored = null;
    try { stored = validHomeLocale(window.localStorage.getItem(preferenceKey)); } catch { /* Storage is optional. */ }
    if (stored) {
      setLocale(stored);
      onLocaleChange?.(stored);
    } else {
      setSuggestion(suggestHomeLocale(Array.from(navigator.languages || [navigator.language])));
    }
  }, []);

  const choose = value => {
    const selected = validHomeLocale(value);
    if (!selected) return;
    setLocale(selected);
    setSuggestion(null);
    try { window.localStorage.setItem(preferenceKey, selected); } catch { /* The selection still works for this visit. */ }
    onLocaleChange?.(selected);
  };

  const actionClass = 'inline-flex min-h-12 items-center justify-center rounded-lg bg-orange-700 px-6 text-base font-semibold text-white transition-colors hover:bg-orange-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700';
  return <div className="max-w-4xl text-left" lang={copy.lang}>
    <div className="mb-8 flex flex-wrap items-center justify-start gap-3 text-sm">
      <label htmlFor="home-market-language" className="font-medium text-slate-700">{copy.marketLabel}</label>
      <select id="home-market-language" value={locale} onChange={event => choose(event.target.value)} className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">
        {options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
      {suggestion && suggestion !== locale && <button type="button" lang={homeLocale[suggestion].lang} onClick={() => choose(suggestion)} className="min-h-11 rounded-lg px-2 font-semibold text-orange-800 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">{homeLocale[suggestion].suggestion}</button>}
    </div>
    <h1 className="text-[40px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[50px] md:text-[60px]">
      <span className="block">{copy.headline}</span>
      <span className="block text-orange-700">{copy.accent}</span>
    </h1>
    <p className="mt-6 max-w-3xl text-lg leading-[1.65] text-slate-600">{copy.description}</p>
    <div className="mt-8 flex flex-col items-stretch justify-start gap-3 sm:flex-row sm:items-center">
      {demoHref ? <a href={demoHref} onClick={onDemo} className={actionClass}>{copy.demo}</a> : onDemo ? <button type="button" onClick={onDemo} className={actionClass}>{copy.demo}</button> : null}
      <a href={plansHref} className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-6 text-base font-semibold text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">{copy.plans}</a>
      {signupHref && <a href={signupHref} onClick={onSignup} className="inline-flex min-h-12 items-center justify-center rounded-lg px-5 text-base font-semibold text-orange-800 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">{copy.signup}</a>}
    </div>
  </div>;
}
