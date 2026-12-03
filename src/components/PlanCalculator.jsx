import { useState } from 'react';
import { PLANS, STANDARD_INCLUDED_ACCOUNTS, BUSINESS_INCLUDED_ACCOUNTS, businessSignupUrl, formatUsd, getPlanEstimates } from '@/config/pricing.mjs';

const MAX_MAILBOXES = 65535;

export default function PlanCalculator() {
  const [input, setInput] = useState('5');
  const valid = /^[1-9]\d*$/.test(input) && Number(input) <= MAX_MAILBOXES;
  const estimates = valid ? getPlanEstimates(Number(input)) : null;
  const recommended = estimates && (estimates.business.amount <= estimates.standard.amount ? 'business' : 'standard');

  return <section aria-labelledby="calculator-title" className="mx-auto mt-12 max-w-6xl rounded-3xl border border-[#eadfd7] bg-[#fff8f2] p-6 sm:p-8">
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div><h2 id="calculator-title" className="text-2xl font-semibold tracking-tight text-[#241b18]">Compare your monthly costs</h2><p className="mt-2 text-sm text-[#66564d]">Prices exclude applicable taxes.</p></div>
      <div><label htmlFor="mailbox-count" className="block text-sm font-semibold text-[#35251e]">Mailboxes</label><input id="mailbox-count" type="number" inputMode="numeric" min="1" max={MAX_MAILBOXES} step="1" value={input} onChange={event => setInput(event.target.value)} aria-invalid={!valid} aria-describedby={!valid ? 'mailbox-count-error' : undefined} className="mt-2 h-11 w-36 rounded-xl border border-[#d8c6b9] bg-white px-3 text-[#241b18] focus:outline focus:outline-2 focus:outline-orange-700" />{!valid && <p id="mailbox-count-error" role="alert" className="mt-2 text-sm text-red-700">Enter a whole number from 1 to {MAX_MAILBOXES.toLocaleString()}.</p>}</div>
    </div>
    {estimates && <div className="mt-6 grid gap-3 sm:grid-cols-2" aria-live="polite">{['standard', 'business'].map(id => {
      const plan = PLANS.find(item => item.id === id);
      const included = id === 'standard' ? STANDARD_INCLUDED_ACCOUNTS : BUSINESS_INCLUDED_ACCOUNTS;
      const extra = Math.max(0, estimates.accounts - included);
      return <article key={id} className="rounded-2xl border border-[#eadfd7] bg-white p-5"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold text-[#241b18]">{plan.name}</h3>{recommended === id && <span className="rounded-full bg-[#fff0e5] px-3 py-1 text-xs font-semibold text-[#9d3517]">{estimates.standard.amount === estimates.business.amount ? 'Same price · more included' : 'Lower price'}</span>}</div><p className="mt-3 text-3xl font-semibold text-[#241b18]">{formatUsd(estimates[id].amount)}<span className="text-sm font-normal text-[#66564d]"> / month</span></p><p className="mt-2 text-sm text-[#66564d]">{included} included · {extra} additional · {estimates[id].storageGb.toLocaleString()} GB pooled</p><a href={businessSignupUrl(id)} className="mt-4 inline-flex min-h-11 items-center font-semibold text-[#a63918] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">Choose {plan.name} ↗</a></article>;
    })}</div>}
    <p className="mt-4 text-xs leading-5 text-[#76665c]">Monthly pricing. Mailbox count is confirmed during signup. Choose Business for its additional features even when Standard costs less.</p>
  </section>;
}
