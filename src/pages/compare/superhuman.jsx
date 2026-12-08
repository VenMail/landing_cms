import Head from "next/head";
import DefaultLayout from "@/components/layout/DefaultLayout";

export default function CompareSuperhuman() {
  const features = [
    { feature: "AI-Powered Email Assistant", venmail: true, superhuman: true, notes: "Both offer AI drafting; VenMail includes workflow automation and campaign generation" },
    { feature: "Split Inbox & Triage", venmail: true, superhuman: true, notes: "Automatic email organization on both platforms" },
    { feature: "Built-in Booking Pages", venmail: true, superhuman: false, notes: "Native scheduling without Calendly on VenMail" },
    { feature: "Email Campaigns & Sequences", venmail: true, superhuman: false, notes: "Native campaigns included vs Superhuman's email-only focus" },
    { feature: "Lead Gen & Enrichment", venmail: true, superhuman: false, notes: "Prospecting and enrichment built-in on VenMail" },
    { feature: "Team Collaboration", venmail: true, superhuman: true, notes: "Shared comments and live collaboration on both" },
    { feature: "Follow-up Reminders", venmail: true, superhuman: true, notes: "Automated follow-up tracking on both platforms" },
    { feature: "Read Receipts & Status", venmail: true, superhuman: true, notes: "Email tracking and read status on both" },
    { feature: "Snippets & Templates", venmail: true, superhuman: true, notes: "Reusable email templates on both platforms" },
    { feature: "Unified Pricing", venmail: true, superhuman: false, notes: "All-in-one vs $30/user/month for Superhuman" },
    { feature: "Document Intelligence", venmail: true, superhuman: false, notes: "AI processes PDFs, Word docs, spreadsheets on VenMail" },
    { feature: "Payment Automation", venmail: true, superhuman: false, notes: "Payment processing and webhooks on VenMail" },
    { feature: "Mobile Apps", venmail: true, superhuman: true, notes: "Native iOS/Android apps on both platforms" },
  ];

  const badgeClass = (text) => {
    const t = (text || "").toString().toLowerCase();
    if (t === "limited") return "bg-amber-100 text-amber-700";
    if (t === "manual") return "bg-slate-100 text-slate-700";
    if (t === "add-on") return "bg-slate-100 text-slate-700";
    if (t === "basic") return "bg-slate-100 text-slate-700";
    if (t === "separate") return "bg-slate-100 text-slate-700";
    if (t === "varies") return "bg-purple-100 text-purple-700";
    return "bg-slate-100 text-slate-700";
  };

  const cell = (val) => (
    <span className="inline-flex items-center text-sm">
      {val === true && (
        <span className="inline-flex items-center gap-1 text-green-700">
          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16Zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293A1 1 0 106.293 10.707l2 2a1 1 0 001.414 0l4-4Z" clipRule="evenodd"/></svg>
          <span className="font-medium">Yes</span>
        </span>
      )}
      {val === false && (
        <span className="text-gray-400">—</span>
      )}
      {typeof val === 'string' && val !== '' && (
        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${badgeClass(val)}`}>
          {val[0].toUpperCase() + val.slice(1)}
        </span>
      )}
    </span>
  );

  return (
    <DefaultLayout>
      <Head>
        <title>VenMail vs Superhuman — Complete Business Email Suite</title>
        <meta name="description" key="description" content="Compare VenMail vs Superhuman. See how VenMail includes campaigns, booking, lead generation, and AI workflows in one unified platform." />
        <meta property="og:title" key="og:title" content="VenMail vs Superhuman" />
        <meta property="og:description" key="og:description" content="VenMail offers complete business email with campaigns, scheduling, and AI vs Superhuman's speed-focused email client." />
        <meta property="og:type" key="og:type" content="website" />
        <meta property="og:url" key="og:url" content="/compare/superhuman" />
      </Head>
      <section className="bg-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 md:mb-14 text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">VenMail vs Superhuman</h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Superhuman excels at email speed. VenMail delivers complete business operations with email, campaigns, scheduling, and AI in one platform.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm bg-white">
            <div className="grid grid-cols-12 bg-gray-50 border-b border-gray-200">
              <div className="col-span-6 p-4 md:p-5 text-sm font-semibold text-gray-700">Feature</div>
              <div className="col-span-3 p-4 md:p-5 text-sm font-semibold text-gray-700">VenMail</div>
              <div className="col-span-3 p-4 md:p-5 text-sm font-semibold text-gray-700">Superhuman</div>
            </div>
            {features.map((row) => (
              <div key={row.feature} className="grid grid-cols-12 border-b border-gray-100 hover:bg-gray-50/60">
                <div className="col-span-6 p-4 md:p-5">
                  <div className="text-sm font-medium text-gray-900">{row.feature}</div>
                  {row.notes && <div className="text-xs text-gray-500 mt-1">{row.notes}</div>}
                </div>
                <div className="col-span-3 p-4 md:p-5">{cell(row.venmail)}</div>
                <div className="col-span-3 p-4 md:p-5">{cell(row.superhuman)}</div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/compare/front" className="px-6 py-3 bg-white border border-gray-300 text-gray-800 text-sm font-medium hover:bg-gray-50">Compare with Front</a>
            <a href="/compare/apollo" className="px-6 py-3 bg-white border border-gray-300 text-gray-800 text-sm font-medium hover:bg-gray-50">Compare with Apollo</a>
            <a href="https://m.venmail.io/register?type=business&plan=business&business_plan=business" target="_blank" className="px-6 py-3 bg-black text-white text-sm font-medium">Explore plans</a>
          </div>
        </div>
      </section>
    </DefaultLayout>
  );
}
