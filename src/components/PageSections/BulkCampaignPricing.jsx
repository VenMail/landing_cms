import {
  BUSINESS_MONTHLY_USD,
  BULK_300K_DISCOUNTED_MONTHLY_USD,
  BULK_300K_STANDARD_MONTHLY_USD,
  BULK_300K_SUBSCRIBERS,
  BULK_CAMPAIGN_DISCOUNT_MONTHS,
  BULK_CAMPAIGN_DISCOUNT_PERCENT,
  CAMPAIGN_BLOCK_MONTHLY_USD,
  CAMPAIGN_BLOCK_SUBSCRIBERS,
  CAMPAIGN_INCLUDED_SUBSCRIBERS,
  CAMPAIGN_SEND_CAP_MULTIPLIER,
  businessSignupUrl,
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
  `Subscriber blocks beyond ${BULK_300K_SUBSCRIBERS.toLocaleString()}: $${CAMPAIGN_BLOCK_MONTHLY_USD}/month per extra block of ${CAMPAIGN_BLOCK_SUBSCRIBERS.toLocaleString()} subscribers, raising the send cap to ${CAMPAIGN_SEND_CAP_MULTIPLIER} times your total subscriber base`,
  "Additional mailboxes beyond the 30 included: $1/month each, less 10% for every block of 50 additional mailboxes",
  "No separate setup charge for guided DNS and migration setup on Business",
  "Prices are shown monthly in USD, before tax",
  "Renewal fees apply after the first year if you use the included first-year .work domain",
];

export default function BulkCampaignPricing() {
  const subscribers = BULK_300K_SUBSCRIBERS.toLocaleString();
  const cap = campaignSendCap(BULK_300K_SUBSCRIBERS).toLocaleString();
  return (
    <section aria-labelledby="bulk-campaign-pricing-title" className="bg-gray-50 py-20 px-4">
      <div className="max-w-screen-xl mx-auto">
        <p className="font-semibold uppercase tracking-wide text-gray-700 mb-4">Bulk campaign pricing</p>
        <h2 id="bulk-campaign-pricing-title" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Campaign pricing for lists over 20,000 subscribers
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mb-12">
          Business is {formatUsd(BUSINESS_MONTHLY_USD)}/month and includes the first{" "}
          {CAMPAIGN_INCLUDED_SUBSCRIBERS.toLocaleString()} subscribers. Each extra block of{" "}
          {CAMPAIGN_BLOCK_SUBSCRIBERS.toLocaleString()} subscribers is ${CAMPAIGN_BLOCK_MONTHLY_USD}/month, and the
          monthly send cap is {CAMPAIGN_SEND_CAP_MULTIPLIER} times the subscriber base.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <article className="p-8 bg-white border-2 border-purple-600 rounded-xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-purple-700 mb-2">
              {subscribers} subscribers · 500,000–600,000 sends/month
            </p>
            <p className="text-4xl font-bold text-gray-900">
              {formatUsd(BULK_300K_DISCOUNTED_MONTHLY_USD)}
              <span className="text-base font-normal text-gray-600">/month introductory</span>
            </p>
            <p className="mt-2 text-gray-600">
              <s>{formatUsd(BULK_300K_STANDARD_MONTHLY_USD)}/month standard</s> — {BULK_CAMPAIGN_DISCOUNT_PERCENT}% off for
              the first {BULK_CAMPAIGN_DISCOUNT_MONTHS} months, then the standard price applies.
            </p>
            <p className="mt-4 text-sm text-gray-600">
              Send cap {cap}/month at this list size, managed IP warm-up and routing included.
            </p>
          </article>

          <article className="p-8 bg-white border border-gray-200 rounded-xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-gray-700 mb-2">
              {subscribers} subscribers · up to 1,000,000 sends/month
            </p>
            <p className="text-4xl font-bold text-gray-900">
              {formatUsd(BULK_300K_STANDARD_MONTHLY_USD)}
              <span className="text-base font-normal text-gray-600">/month standard</span>
            </p>
            <p className="mt-2 text-gray-600">
              The same standard price: the {cap}/month send cap at this list size already covers the
              1,000,000-send band, with no per-email charge inside the cap.
            </p>
            <p className="mt-4 text-sm text-gray-600">
              Mailing the list four times a month or ten times a month costs the same while you stay within the cap.
            </p>
          </article>
        </div>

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
        <p className="mt-6 text-sm text-gray-500">
          The introductory discount applies to the first {BULK_CAMPAIGN_DISCOUNT_MONTHS} consecutive months of the
          500,000–600,000 sends band at {subscribers} subscribers, priced monthly before tax. After that period the
          standard price applies.
        </p>
      </div>
    </section>
  );
}
