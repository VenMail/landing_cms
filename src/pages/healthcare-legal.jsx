import DefaultLayout from '@/components/layout/DefaultLayout';

export default function HealthcareLegalLanding() {
  return <DefaultLayout>
    <main className="mx-auto max-w-5xl px-5 py-20 text-slate-900 sm:px-8">
      <p className="text-sm font-semibold uppercase tracking-wider text-orange-800">Healthcare and legal teams</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Business email for sensitive work.</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">Review the processing, security, and contractual requirements for your organization before using Venmail for sensitive communications.</p>
      <div className="mt-8 flex flex-wrap gap-3"><a href="/request-quote" className="rounded-full bg-orange-700 px-6 py-3 font-semibold text-white">Discuss your requirements</a><a href="/trust" className="rounded-full border border-slate-300 px-6 py-3 font-semibold">Security and trust</a></div>
      <section className="mt-20 grid gap-8 border-t border-slate-200 pt-10 md:grid-cols-3" aria-label="Deployment requirements">
        <div><h2 className="text-xl font-semibold">Mail and documents</h2><p className="mt-3 leading-7 text-slate-700">Business email, meetings, and electronic signing. Confirm access and retention requirements for your use case.</p></div>
        <div><h2 className="text-xl font-semibold">Data processing</h2><p className="mt-3 leading-7 text-slate-700">Email is processed by the service. AI features may send message content and extracted attachment text to a model provider.</p></div>
        <div><h2 className="text-xl font-semibold">Storage and location</h2><p className="mt-3 leading-7 text-slate-700">Discuss storage options and processing locations. A storage preference is not a data-residency guarantee.</p></div>
      </section>
      <p className="mt-12 text-sm leading-6 text-slate-600">Venmail does not claim automatic compliance with healthcare, legal, or data-protection requirements. Review applicable controls and contractual terms with your advisors.</p>
    </main>
  </DefaultLayout>;
}
