import Head from 'next/head';
import MailFirstHeader from '@/components/home/MailFirstHeader';
import MailFirstFooter from '@/components/home/MailFirstFooter';

const resources = [
  { title: 'Security whitepaper', text: 'Connection security, processing and storage boundaries.', href: '/security-whitepaper' },
  { title: 'Data processing agreement', text: 'Contractual data processing terms.', href: '/resources/dpa' },
  { title: 'AI principles', text: 'AI processing, provider use and feature limitations.', href: '/resources/ai-principles' },
  { title: 'Privacy policy', text: 'Personal data processing and contact information.', href: '/resources/privacy-policy' },
  { title: 'Service status', text: 'Current monitoring and incident information.', href: 'https://status.venmail.app' },
  { title: 'Terms of service', text: 'Service and account terms.', href: '/resources/terms-of-service' },
];

export default function Trust() {
  return <div className="bg-white text-[#241b18]">
    <Head><title>Security &amp; trust — Venmail</title><meta name="description" content="Review Venmail security, data processing, AI boundaries and service status." key="description" /></Head>
    <MailFirstHeader />
    <main id="main-content">
      <section className="border-b border-[#eadfd7] bg-[#fff8f2] px-4 py-16 sm:px-6 sm:py-24"><div className="mx-auto max-w-6xl"><p className="text-xs font-bold uppercase tracking-[.16em] text-orange-800">Security &amp; trust</p><h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-.045em] sm:text-6xl">Your business email deserves clear answers.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-[#66564d]">Review security, data processing and service status for your organization.</p><div className="mt-8 flex flex-wrap gap-3"><a href="/security-whitepaper" className="inline-flex min-h-12 items-center rounded-full bg-[#b9441f] px-6 text-sm font-semibold text-white hover:bg-[#923011] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700">Read the security whitepaper</a><a href="mailto:hello@venmail.io?subject=Venmail%20security%20review" className="inline-flex min-h-12 items-center rounded-full border border-[#e2cfc1] bg-white px-6 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700">Request a security review</a></div></div></section>
      <section className="px-4 py-16 sm:px-6"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-semibold tracking-[-.035em]">Processing and storage</h2><div className="mt-8 grid gap-6 md:grid-cols-3">
        <article className="border-t border-[#e8d8cc] pt-5"><h3 className="text-lg font-semibold">Email processing</h3><p className="mt-2 text-sm leading-7 text-[#66564d]">Venmail processes email content on its servers for mailbox and AI features. HTTPS protects the web application connection.</p></article>
        <article className="border-t border-[#e8d8cc] pt-5"><h3 className="text-lg font-semibold">AI processing</h3><p className="mt-2 text-sm leading-7 text-[#66564d]">Email analysis may send message content and extracted attachment text to Groq, a third-party AI provider.</p></article>
        <article className="border-t border-[#e8d8cc] pt-5"><h3 className="text-lg font-semibold">Storage location</h3><p className="mt-2 text-sm leading-7 text-[#66564d]">Managed region selections are preferences, not current data residency guarantees. Mailbox storage and application or AI processing have separate boundaries.</p></article>
      </div><p className="mt-8 max-w-3xl text-sm leading-7 text-[#66564d]">Venmail is not a blanket end-to-end encrypted or zero-access service. Confirm deployment controls and contractual requirements for sensitive or regulated workloads.</p></div></section>
      <section className="bg-[#faf7f4] px-4 py-16 sm:px-6"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-semibold tracking-[-.035em]">Security resources</h2><div className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">{resources.map(item => <a key={item.href} href={item.href} className="group border-t border-[#e8d8cc] py-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700"><h3 className="flex items-center justify-between gap-4 text-lg font-semibold">{item.title}<span aria-hidden="true" className="text-orange-700 transition-transform group-hover:translate-x-1">↗</span></h3><p className="mt-2 text-sm leading-6 text-[#66564d]">{item.text}</p></a>)}</div></div></section>
      <section className="px-4 py-16 sm:px-6"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6"><div><h2 className="text-3xl font-semibold tracking-[-.035em]">Discuss your requirements.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-[#66564d]">Request current deployment, processing and contract details.</p></div><a href="mailto:hello@venmail.io?subject=Venmail%20security%20review" className="inline-flex min-h-12 items-center rounded-full border border-[#d6c5b9] px-6 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700">Request a security review</a></div></section>
    </main><MailFirstFooter />
  </div>;
}
