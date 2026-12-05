import { BsCheck2 } from 'react-icons/bs';
import { getContactMailtoHref } from '@/config/contact';
import { PERSONAL_SIGNUP_URL, PLANS, businessSignupUrl, formatNgn, formatUsd, getOffer, signupUrl, USD_TO_NGN } from '@/config/pricing.mjs';
import useNigeriaMarket from '@/hooks/useNigeriaMarket';

const annualBusinessInquiryUrl = getContactMailtoHref({
  subject: 'Annual Business plan',
});

function Price({ plan, isNigeria }) {
  if (plan.checkout === 'quote') return <p className="mt-3 text-3xl font-medium text-gray-900">Request a quote</p>;
  const offer = getOffer(plan.id);
  return <>
    <p className="mt-3 text-4xl font-medium text-gray-900">{formatUsd(offer.amount)}<span className="text-base text-gray-500">/month</span></p>
    {isNigeria && <p className="mt-2 text-sm text-gray-600">{formatNgn(offer.amount * USD_TO_NGN)}/month</p>}
  </>;
}

export default function PricingPlans({ comparison = false }) {
  const isNigeria = useNigeriaMarket();

  return <>
    <div className="my-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
      {PLANS.map(plan => <article key={plan.id} className={`flex flex-col rounded-2xl border p-7 ${plan.featured ? 'border-[#cf765b] bg-[#fff8f2] shadow-sm' : 'border-[#eadfd7] bg-white'}`}>
        <h3 id={`plan-${plan.id}`} className="text-sm font-semibold uppercase tracking-wide text-[#241b18]">{plan.name}</h3>
        <Price plan={plan} isNigeria={isNigeria} />
        <p className="mt-6 text-gray-800">{plan.description}</p>
        <ul className="mb-8 mt-8 space-y-3 text-sm text-gray-600">
          {plan.features.map(feature => <li key={feature} className="flex gap-3"><BsCheck2 aria-hidden="true" className="h-5 w-5 flex-none" />{feature}</li>)}
        </ul>
        <a href={plan.checkout === 'quote' ? '/request-quote' : businessSignupUrl(plan.id)} aria-describedby={`plan-${plan.id}`} className={`mt-auto flex min-h-11 items-center justify-center rounded-lg px-4 py-2.5 text-center text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 ${plan.featured ? 'bg-[#bf452b] text-white hover:bg-[#802e1d]' : 'border border-[#d8c6b9] bg-white text-[#35251e] hover:bg-[#fff8f2]'}`}>
          {plan.checkout === 'quote' ? 'Request a quote' : plan.id === 'business' ? 'Choose monthly Business' : `Choose ${plan.name}`}
        </a>
        {plan.id === 'business' && <a href={annualBusinessInquiryUrl} aria-describedby={`plan-${plan.id}`} className="mt-3 inline-flex min-h-11 items-center justify-center text-center text-sm font-semibold text-primary-700 underline underline-offset-4">Discuss annual Business</a>}
      </article>)}
    </div>

    <section aria-labelledby="free-mailbox-heading" className="mx-auto mb-10 flex max-w-6xl flex-col gap-5 rounded-2xl border border-[#eadfd7] bg-[#fff8f2] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div><p className="inline-flex rounded-full bg-[#fbe4d8] px-3 py-1 text-xs font-semibold text-[#9d3517]">Limited-time offer · Claim by 12 January 2027</p><h2 id="free-mailbox-heading" className="mt-3 text-2xl font-semibold tracking-tight text-[#241b18]">A free @venia.cloud mailbox</h2><p className="mt-2 text-sm leading-6 text-[#66564d]">200 MB for you or your agent.</p></div>
      <div className="flex flex-wrap gap-3"><a href={PERSONAL_SIGNUP_URL} className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#bf452b] px-5 text-sm font-semibold text-white hover:bg-[#802e1d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">Create personal account</a><a href={signupUrl('assistant')} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#d8c6b9] bg-white px-5 text-sm font-semibold text-[#35251e] hover:bg-[#fff3e9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">Create agent account</a></div>
    </section>
    <p className="mx-auto max-w-3xl text-sm leading-6 text-gray-700">DISRUPTIVE or an eligible referral: 20% off the first billing period. Annual Business normally receives 15% off; only the larger discount applies. Renewals use regular plan pricing and any applicable annual discount. Up to 20 paid referrals per user; offers cannot be combined.</p>
    <p className="mx-auto mt-4 max-w-3xl text-sm leading-6 text-gray-700">Shared credits cover eligible services. Campaigns use one credit per 50 recipients; meetings use one credit per 30 room minutes after any included allowance. Credits used for one service are unavailable for another.</p>

    {comparison && <div className="mb-16 mt-12 overflow-x-auto">
      <h2 className="mb-6 text-3xl font-semibold text-gray-900">Compare business plans</h2>
      <table className="min-w-full border text-left text-sm text-gray-700">
        <thead><tr><th scope="col" className="p-4">Plan</th><th scope="col" className="p-4">Email accounts</th><th scope="col" className="p-4">Storage</th><th scope="col" className="p-4">Monthly price</th><th scope="col" className="p-4">Next step</th></tr></thead>
        <tbody>{PLANS.map(plan => <tr key={plan.id} className="border-t">
          <th scope="row" className="p-4">{plan.name}</th>
          <td className="p-4">{plan.id === 'standard' ? 'Up to 5 mailboxes; $1/month per additional mailbox' : plan.id === 'business' ? 'Up to 30 mailboxes; $1/month per additional mailbox' : 'Tailored'}</td>
          <td className="p-4">{plan.id === 'business' ? '200 GB pooled; 5 GB per additional mailbox' : plan.id === 'standard' ? '25 GB pooled; 5 GB per additional mailbox' : 'Tailored'}</td>
          <td className="p-4">{plan.checkout === 'quote' ? 'Quote' : `${formatUsd(getOffer(plan.id).amount)}/month${isNigeria ? ` / ${formatNgn(getOffer(plan.id).amount * USD_TO_NGN)}/month` : ''}`}</td>
          <td className="p-4"><a className="underline" href={plan.checkout === 'quote' ? '/request-quote' : businessSignupUrl(plan.id)}>{plan.checkout === 'quote' ? 'Request a quote' : plan.id === 'business' ? 'Choose monthly Business' : `Choose ${plan.name}`}</a></td>
        </tr>)}</tbody>
      </table>
    </div>}

  </>;
}
