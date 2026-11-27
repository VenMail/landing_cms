import DefaultLayout from "@/components/layout/DefaultLayout";
import Head from "next/head";
import { useEffect, useMemo, useState } from "react";

const FALLBACK_PRICING = {
  amount_usd: 7,
  data_region: "eu",
  region: { label: "Europe" },
  display: { monthly_copy: "Starts from $7.00/month" },
};

const regions = [
  {
    code: "ng",
    label: "Nigeria",
    body: "For banks, healthcare groups, public-sector suppliers, and West African enterprises that need local data confidence.",
  },
  {
    code: "za",
    label: "South Africa",
    body: "For teams that want African regional residency with strong infrastructure reach and enterprise continuity.",
  },
  {
    code: "eu",
    label: "Europe",
    body: "For organizations aligning vendor operations with GDPR-oriented procurement and cross-border teams.",
  },
];

export default function EnterpriseWestAfrica() {
  const [pricing, setPricing] = useState(FALLBACK_PRICING);

  useEffect(() => {
    const baseUrl = process.env.NEXT_PUBLIC_VENMAIL_APP_URL || "https://m.venmail.io";
    fetch(`${baseUrl.replace(/\/$/, "")}/api/public/pricing/data-regions`)
      .then((response) => response.ok ? response.json() : null)
      .then((payload) => {
        if (payload?.lowest_paid_monthly) {
          setPricing(payload.lowest_paid_monthly);
        }
      })
      .catch(() => {});
  }, []);

  const priceCopy = useMemo(() => {
    if (pricing?.display?.monthly_copy) return pricing.display.monthly_copy;
    return `Starts from $${Number(pricing?.amount_usd || 7).toFixed(2)}/month`;
  }, [pricing]);

  return (
    <DefaultLayout>
      <Head>
        <title>Enterprise Email for West Africa | Venmail</title>
        <meta
          name="description"
          content="Venmail enterprise email with Rackspace-backed data residency options in Nigeria, South Africa, and Europe."
        />
      </Head>

      <section className="bg-white">
        <div className="mx-auto grid max-w-screen-xl gap-10 px-4 py-12 lg:grid-cols-[1fr_0.92fr] lg:px-6 lg:py-16">
          <div className="flex min-h-[560px] flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-[0.26em] text-primary-700">
              Rackspace-backed data residency
            </p>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-gray-950 sm:text-6xl">
              Enterprise email for West Africa, hosted where your compliance team needs it.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
              Venmail gives enterprises modern email, AI workflows, campaign tools, and admin governance with managed data hosting choices in Nigeria, South Africa, or Europe.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://m.venmail.io/register"
                className="inline-flex justify-center bg-gray-950 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800"
              >
                Start enterprise signup
              </a>
              <a
                href="/contact-us"
                className="inline-flex justify-center border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-900 hover:border-gray-950"
              >
                Talk to sales
              </a>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              <div className="border border-gray-200 p-4">
                <div className="text-2xl font-semibold text-gray-950">{priceCopy}</div>
                <p className="mt-2 text-sm text-gray-600">Region-aware paid business pricing.</p>
              </div>
              <div className="border border-gray-200 p-4">
                <div className="text-2xl font-semibold text-gray-950">3 regions</div>
                <p className="mt-2 text-sm text-gray-600">Nigeria, South Africa, or Europe.</p>
              </div>
              <div className="border border-gray-200 p-4">
                <div className="text-2xl font-semibold text-gray-950">Unlimited users</div>
                <p className="mt-2 text-sm text-gray-600">Storage-based pricing, not per-seat pricing.</p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center">
            <div className="w-full overflow-hidden border border-gray-200 bg-gray-100 shadow-sm">
              <img
                src="/screenshot-full.webp"
                alt="Venmail inbox and productivity interface"
                className="h-full min-h-[420px] w-full object-cover object-left-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-screen-xl px-4 py-14 lg:px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gray-500">Data hosting options</p>
            <h2 className="mt-3 text-3xl font-semibold text-gray-950 sm:text-5xl">
              Choose where your enterprise email data is hosted.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {regions.map((region) => (
              <div key={region.code} className="border border-gray-200 bg-white p-6">
                <div className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-700">{region.code}</div>
                <h3 className="mt-4 text-2xl font-semibold text-gray-950">{region.label}</h3>
                <p className="mt-4 text-sm leading-6 text-gray-600">{region.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-screen-xl gap-8 px-4 py-14 lg:grid-cols-3 lg:px-6">
          <div>
            <h2 className="text-3xl font-semibold text-gray-950">Built for enterprise confidence.</h2>
          </div>
          <div className="lg:col-span-2 grid gap-4 md:grid-cols-2">
            {[
              "Rackspace-backed managed storage regions",
              "Admin controls for users, domains, and storage",
              "Encrypted mail bodies, attachments, and app files",
              "AI email workflows with governance-ready controls",
            ].map((item) => (
              <div key={item} className="border-l-2 border-primary-600 bg-gray-50 p-5 text-sm font-medium text-gray-800">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </DefaultLayout>
  );
}
