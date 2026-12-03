import { BsCheck2 } from 'react-icons/bs';
import { getContactMailtoHref } from '@/config/contact';
import { PERSONAL_SIGNUP_URL, PLANS, businessSignupUrl, formatNgn, formatUsd, getOffer, USD_TO_NGN } from '@/config/pricing.mjs';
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
      {PLANS.map(plan => <article key={plan.id} className={`flex flex-col border p-7 ${plan.featured ? 'border-primary-600 bg-[#FFFBEE]' : 'border-gray-200 bg-white/60'}`}>
        <h3 id={`plan-${plan.id}`} className="text-sm font-semibold uppercase text-gray-900">{plan.name}</h3>
        <Price plan={plan} isNigeria={isNigeria} />
        <p className="mt-6 text-gray-800">{plan.description}</p>
        <ul className="mb-8 mt-8 space-y-3 text-sm text-gray-600">
          {plan.features.map(feature => <li key={feature} className="flex gap-3"><BsCheck2 aria-hidden="true" className="h-5 w-5 flex-none" />{feature}</li>)}
        </ul>
        <a href={plan.checkout === 'quote' ? '/request-quote' : businessSignupUrl(plan.id)} aria-describedby={`plan-${plan.id}`} className={`mt-auto block px-3.5 py-2.5 text-center text-sm font-semibold ${plan.featured ? 'bg-primary-600 text-white' : 'border border-black bg-white text-black'}`}>
          {plan.checkout === 'quote' ? 'Request a quote' : plan.id === 'business' ? 'Choose monthly Business' : `Choose ${plan.name}`}
        </a>
        {plan.id === 'business' && <a href={annualBusinessInquiryUrl} aria-describedby={`plan-${plan.id}`} className="mt-3 inline-flex min-h-11 items-center justify-center text-center text-sm font-semibold text-primary-700 underline underline-offset-4">Discuss annual Business</a>}
      </article>)}
    </div>

    <p className="mx-auto max-w-3xl text-sm leading-6 text-gray-700">DISRUPTIVE or an eligible referral: 20% off the first billing period. Annual Business normally receives 15% off; only the larger discount applies. Renewals use regular plan pricing and any applicable annual discount. Up to 20 paid referrals per user; offers cannot be combined.</p>
    <p className="mx-auto mt-4 max-w-3xl text-sm leading-6 text-gray-700">Shared credits cover eligible services. Campaigns use one credit per 50 recipients; meetings use one credit per 30 room minutes after any included allowance. Credits used for one service are unavailable for another.</p>
    {isNigeria && <div className="mx-auto max-w-3xl border border-gray-200 bg-gray-50 p-5 text-center text-sm text-gray-700"><p>Naira pricing uses a fixed rate of $1 = ₦1,500. Contact Venmail to arrange payment through Gigalayer.</p><a href="/contact-us" className="mt-3 inline-block font-semibold underline">Arrange Naira payment</a></div>}
    <div className="mx-auto mt-5 max-w-3xl border border-sky-200 bg-sky-50 p-5 text-center text-sm text-sky-950"><p>USDC/USDT payments are available through Venmail Billing. Contact us for the amount, supported network, and payment confirmation steps before sending funds.</p><a href="/contact-us" className="mt-3 inline-block font-semibold underline">Arrange USDC or USDT payment</a></div>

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

    <div className="border border-gray-200 bg-gray-50 p-6 text-gray-700">
      <h2 className="text-xl font-semibold text-gray-900">Personal mailbox</h2>
      <p className="mt-2">A free personal account uses a venia.cloud address. Custom-domain business email starts with Standard.</p>
      <div className="mt-4 flex flex-wrap gap-5"><a href={PERSONAL_SIGNUP_URL} className="underline">Create a personal account</a><a href="/request-quote" className="underline">Discuss migration or white-label requirements</a></div>
    </div>
  </>;
}
