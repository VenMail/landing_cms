import { homeLocale } from './homeLocale.mjs';
import { PERSONAL_SIGNUP_URL } from '@/config/pricing.mjs';

export default function LocalizedHero({ locale, signupHref, onSignup, onDemo, demoHref, plansHref = '/pricing' }) {
  const copy = homeLocale[locale];
  const actionClass = 'inline-flex min-h-12 items-center justify-center rounded-lg bg-orange-700 px-6 text-base font-semibold text-white transition-colors hover:bg-orange-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700';
  return <div className="max-w-4xl text-left" lang={copy.lang}>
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
    <a href={PERSONAL_SIGNUP_URL} className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-orange-800 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">{copy.personalSignup}</a>
  </div>;
}
