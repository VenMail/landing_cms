import {
  BUSINESS_MONTHLY_USD,
  BULK_CAMPAIGN_DISCOUNT_MONTHS,
  BULK_CAMPAIGN_DISCOUNT_PERCENT,
  CAMPAIGN_BLOCK_MONTHLY_USD,
  CAMPAIGN_BLOCK_SUBSCRIBERS,
  CAMPAIGN_INCLUDED_SUBSCRIBERS,
  CAMPAIGN_SEND_CAP_MULTIPLIER,
  businessSignupUrl,
  campaignMonthlyCost,
  campaignSendCap,
  formatUsd,
} from "@/config/pricing.mjs";

const included = [
  "Business plan campaigns and automation, with up to 30 mailboxes included",
  `Monthly send cap of ${CAMPAIGN_SEND_CAP_MULTIPLIER} times your subscriber base`,
  "Managed sender IP warm-up, routed between shared and dedicated capacity by deliverability score — no separate dedicated IP fee",
  "Guided SPF, DKIM and DMARC setup for your sending domain",
  "Bounce and complaint handling in the service, with campaign analytics and reporting (opens are estimates affected by privacy settings)",
  "Shared team inbox for replies, on the same domain",
  "200 GB pooled storage, plus 5 GB for each additional mailbox",
  "Guided migration and DNS setup included, with support at hello@venmail.io, Monday to Friday, 8am to 6pm UTC",
];

const otherCharges = [
  `Extra subscriber blocks beyond your plan allowance: $${CAMPAIGN_BLOCK_MONTHLY_USD}/month per ${CAMPAIGN_BLOCK_SUBSCRIBERS.toLocaleString()} subscribers, raising the send cap to ${CAMPAIGN_SEND_CAP_MULTIPLIER} times your total subscriber base`,
  "Additional mailboxes beyond the 30 included: $1/month each, less 10% for every block of 50 additional mailboxes",
  "No separate setup charge for guided DNS and migration setup on Business",
  "Prices are shown monthly in USD, before tax",
  "Renewal fees apply after the first year if you use the included first-year .work domain",
];

const EXAMPLES = [25000, 50000, 100000, 300000];
const CAMPAIGNS_PER_MONTH = 4;

export default function BulkCampaignPricing() {
  const discounted = (standard) => Math.round(standard * (1 - BULK_CAMPAIGN_DISCOUNT_PERCENT / 100));
  return (
    <section aria-labelledby="bulk-campaign-pricing-title" className="bg-gray-50 py-20 px-4">
      <div className="max-w-screen-xl mx-auto">
        <p className="font-semibold uppercase tracking-wide text-gray-700 mb-4">Bulk campaign pricing</p>
        <h2 id="bulk-campaign-pricing-title" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Campaign pricing for lists over 20,000 subscribers
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mb-4">
          Business is {formatUsd(BUSINESS_MONTHLY_USD)}/month and includes the first{" "}
          {CAMPAIGN_INCLUDED_SUBSCRIBERS.toLocaleString()} subscribers. Each extra block of{" "}
          {CAMPAIGN_BLOCK_SUBSCRIBERS.toLocaleString()} subscribers is ${CAMPAIGN_BLOCK_MONTHLY_USD}/month, and the
          monthly send cap is {CAMPAIGN_SEND_CAP_MULTIPLIER} times the subscriber base.
        </p>
        <p className="text-gray-600 max-w-3xl mb-12">
          The examples below assume {CAMPAIGNS_PER_MONTH} campaigns a month to the full list — a weekly newsletter
          pattern for a growing business. Mail less often and the same list costs the same; the price follows the
          subscriber count, not each email inside the cap. If you are comparing bulk email services or newsletter
          platforms for a small business, this is the number to compare: one flat monthly price for the whole list,
          with sending infrastructure managed for you.
        </p>

        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[720px] border border-gray-200 bg-white text-left text-sm text-gray-700">
            <caption className="sr-only">Bulk campaign pricing by subscriber count</caption>
            <thead>
              <tr className="bg-gray-100 text-gray-900">
                <th scope="col" className="p-4 font-semibold">Subscribers</th>
                <th scope="col" className="p-4 font-semibold">Example sends/month</th>
                <th scope="col" className="p-4 font-semibold">Monthly send cap</th>
                <th scope="col" className="p-4 font-semibold">Standard price</th>
                <th scope="col" className="p-4 font-semibold">Introductory price</th>
              </tr>
            </thead>
            <tbody>
              {EXAMPLES.map((subscribers) => {
                const standard = campaignMonthlyCost(subscribers);
                return (
                  <tr key={subscribers} className="border-t border-gray-200">
                    <th scope="row" className="p-4 font-semibold text-gray-900">{subscribers.toLocaleString()}</th>
                    <td className="p-4">~{(subscribers * CAMPAIGNS_PER_MONTH).toLocaleString()}</td>
                    <td className="p-4">{campaignSendCap(subscribers).toLocaleString()}</td>
                    <td className="p-4">{formatUsd(standard)}/month</td>
                    <td className="p-4">{formatUsd(discounted(standard))}/month</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-500 mb-12">
          Introductory pricing is {BULK_CAMPAIGN_DISCOUNT_PERCENT}% off the standard price for the first{" "}
          {BULK_CAMPAIGN_DISCOUNT_MONTHS} consecutive months, then the standard price for your subscriber count
          applies. Prices are monthly, in USD, before tax.
        </p>

        <div className="grid md:grid-cols-2 gap-12 mb-10">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">What is included</h3>
            <ul className="space-y-3">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Any other charges</h3>
            <ul className="space-y-3">
              {otherCharges.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 rounded-full bg-gray-400 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-12 space-y-4">
          <h3 className="text-xl font-semibold text-gray-900">Bulk email pricing questions</h3>
          <details className="border border-gray-200 rounded-lg bg-white p-5">
            <summary className="font-semibold text-gray-900 cursor-pointer">How much does bulk email cost per month?</summary>
            <p className="mt-3 text-gray-600">
              With VenMail it follows the list size: {formatUsd(campaignMonthlyCost(25000))}/month standard for
              25,000 subscribers (about 100,000 sends a month at four campaigns), {formatUsd(campaignMonthlyCost(50000))}/month
              for 50,000 subscribers, and {formatUsd(campaignMonthlyCost(100000))}/month for 100,000 subscribers. The
              introductory price is half the standard price for the first {BULK_CAMPAIGN_DISCOUNT_MONTHS} months. Inside
              the monthly send cap there is no per-email charge, so mailing more often within the cap does not raise
              the bill.
            </p>
          </details>
          <details className="border border-gray-200 rounded-lg bg-white p-5">
            <summary className="font-semibold text-gray-900 cursor-pointer">Can I send bulk email without self-hosting SES and Sendy?</summary>
            <p className="mt-3 text-gray-600">
              Yes. SES with Sendy is the cheapest way to buy sending on its own, but you host Sendy, lease and warm up
              IPs, and process bounce and complaint events yourself. VenMail is the hosted version of that job:
              campaigns, managed IP warm-up and routing by deliverability score, and bounce handling are included in
              the subscriber-block price, with no server to run.
            </p>
          </details>
          <details className="border border-gray-200 rounded-lg bg-white p-5">
            <summary className="font-semibold text-gray-900 cursor-pointer">How is this different from per-contact email marketing pricing?</summary>
            <p className="mt-3 text-gray-600">
              Per-contact platforms raise the monthly bill as the stored list grows, whether or not you mail everyone.
              VenMail prices bulk lists in blocks of {CAMPAIGN_BLOCK_SUBSCRIBERS.toLocaleString()} subscribers at
              ${CAMPAIGN_BLOCK_MONTHLY_USD}/month and caps sends at {CAMPAIGN_SEND_CAP_MULTIPLIER} times the subscriber
              base, so a list mailed weekly and a list mailed daily cost the same while both stay inside the cap.
            </p>
          </details>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <a
            href={businessSignupUrl("business")}
            className="inline-flex items-center font-medium text-purple-700 hover:text-purple-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-700"
          >
            Choose Business &rarr;
          </a>
          <a
            href="/pricing"
            className="inline-flex items-center font-medium text-purple-700 hover:text-purple-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-700"
          >
            Compare pricing plans &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
