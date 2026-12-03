import Head from 'next/head';
import { Check, FileSignature, FileText, PenLine, Send, Users } from 'lucide-react';
import DefaultLayout from '@/components/layout/DefaultLayout';

const action = 'inline-flex min-h-12 items-center justify-center px-6 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700';

function AgreementArtwork() {
  return <div aria-hidden="true" className="relative mx-auto w-full max-w-[31rem] overflow-hidden bg-[#fff1eb] px-8 py-10 sm:px-14 sm:py-14">
    <div className="absolute -right-12 -top-14 h-48 w-48 rounded-full border border-[#e7bdaa]" />
    <div className="absolute -bottom-20 -left-12 h-56 w-56 rounded-full border border-[#e7bdaa]" />
    <div className="relative mx-auto max-w-[21rem] rotate-[-3deg] border border-[#e7dbd3] bg-white px-6 py-8 shadow-[0_24px_55px_rgba(74,40,25,.15)] sm:px-8 sm:py-10">
      <div className="flex items-center justify-between border-b border-[#ebe2dc] pb-5"><span className="h-8 w-8 bg-[#bf452b] text-center text-lg font-semibold leading-8 text-white">V</span><FileSignature size={19} className="text-[#a94728]" /></div>
      <div className="mt-8 text-[.65rem] font-semibold uppercase tracking-[.15em] text-[#9c6a50]">Agreement</div>
      <div className="mt-3 h-3 w-3/4 bg-[#332a25]" /><div className="mt-2 h-3 w-2/5 bg-[#332a25]" />
      <div className="mt-8 space-y-2"><div className="h-1.5 w-full bg-[#eae5e1]" /><div className="h-1.5 w-full bg-[#eae5e1]" /><div className="h-1.5 w-4/5 bg-[#eae5e1]" /></div>
      <div className="mt-7 space-y-2"><div className="h-1.5 w-full bg-[#eae5e1]" /><div className="h-1.5 w-5/6 bg-[#eae5e1]" /></div>
      <div className="mt-12 border-b border-[#a79a91] pb-2"><svg viewBox="0 0 180 44" className="h-11 w-40" fill="none"><path d="M4 35C27 8 42 7 36 25c-4 13-4 17 9 0 10-13 18-16 13-3-5 14 2 17 10 6 7-10 14-10 14-3 0 12 8 9 14-1 6-8 13-10 13-3-1 7 3 9 12 3 12-9 25-4 18 2-8 6-2 9 11 3 9-4 19-3 25-2" stroke="#b94a29" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
      <div className="mt-2 text-[.65rem] font-medium text-[#786d66]">Signature</div>
    </div>
    <span className="absolute bottom-7 right-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#bf452b] text-white shadow-lg sm:bottom-10 sm:right-8"><Check size={24} /></span>
  </div>;
}

const steps = [
  { icon: FileText, title: 'Upload the agreement', text: 'Add a PDF, DOCX or ODT file up to 20 MB. DOCX and ODT files are converted to PDF for signing.' },
  { icon: Users, title: 'Choose signers and fields', text: 'Add up to 10 signers. Place signature, initials, date or text fields on the document.' },
  { icon: Send, title: 'Send for signature', text: 'Invite signers together or in sequence.' },
];

export default function DocumentsAndSignatures() {
  return <DefaultLayout>
    <Head>
      <title>Documents and Signatures — Venmail</title>
      <meta name="description" key="description" content="Prepare agreements, invite signers and track signing requests with Venmail." />
      <meta property="og:title" key="og:title" content="Documents and Signatures — Venmail" />
      <meta property="og:description" key="og:description" content="Prepare agreements, invite signers and track signing requests with Venmail." />
    </Head>
    <div className="bg-white text-[#212322]">
      <section className="overflow-hidden px-5 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="max-w-xl"><p className="text-sm font-semibold uppercase tracking-[.14em] text-[#a63e20]">Documents &amp; signatures</p>
            <h1 className="mt-5 text-[clamp(2.6rem,5vw,4.6rem)] font-semibold leading-[1.05] tracking-[-.055em] text-[#241b18]">Get agreements signed.</h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-[#66564d]">Send agreements to clients and colleagues, track signatures, and download completed documents.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="https://m.venmail.io/signing" className={`${action} bg-[#bf452b] text-white hover:bg-[#802e1d]`}>Start signing</a><a href="#signing" className={`${action} border border-[#d7c9bf] text-[#332a25] hover:bg-[#fff8f2]`}>Signing details</a></div>
          </div>
          <AgreementArtwork />
        </div>
      </section>

      <section id="signing" className="scroll-mt-24 border-t border-[#eadfd7] bg-[#fffaf6] px-5 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl"><div className="max-w-2xl"><p className="text-sm font-semibold uppercase tracking-[.14em] text-[#a63e20]">E-signatures</p><h2 className="mt-4 text-3xl font-semibold tracking-[-.045em] text-[#241b18] sm:text-4xl">From agreement to signature.</h2></div>
          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">{steps.map(({ icon: Icon, title, text }) => <article key={title} className="border-t border-[#dfcfc4] pt-6"><Icon size={24} className="text-[#b9441f]" aria-hidden="true" /><h3 className="mt-5 text-xl font-semibold tracking-[-.025em]">{title}</h3><p className="mt-3 text-base leading-7 text-[#66564d]">{text}</p></article>)}</div>
        </div>
      </section>

      <section className="border-t border-[#eadfd7] px-5 py-16 sm:px-6 md:py-24"><div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-20">
        <div><p className="text-sm font-semibold uppercase tracking-[.14em] text-[#a63e20]">Request status</p><h2 className="mt-4 text-3xl font-semibold tracking-[-.045em] text-[#241b18] sm:text-4xl">Know where an agreement stands.</h2><p className="mt-5 max-w-lg text-base leading-7 text-[#66564d]">Review draft, pending and completed requests. Download completed documents when available.</p></div>
        <div className="grid content-center gap-0 border-y border-[#eadfd7]">{[['Draft', 'Prepare the document and signing fields'], ['Pending', 'Waiting for signatures'], ['Completed', 'Signing finished']].map(([status, description]) => <div key={status} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-[#eadfd7] py-5 last:border-b-0"><strong className="text-sm text-[#332a25]">{status}</strong><span className="text-sm leading-6 text-[#66564d]">{description}</span></div>)}</div>
      </div></section>

      <section className="border-t border-[#eadfd7] bg-[#fff8f2] px-5 py-16 sm:px-6 md:py-20"><div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between"><div className="max-w-2xl"><PenLine size={24} className="text-[#b9441f]" aria-hidden="true" /><h2 className="mt-5 text-3xl font-semibold tracking-[-.04em] text-[#241b18] sm:text-4xl">Start with the document.</h2><p className="mt-4 text-base leading-7 text-[#66564d]">Draft and collaborate on documents with Venia Cloud.</p></div><a href="https://venia.cloud" className={`${action} w-fit border border-[#b9441f] text-[#a63918] hover:bg-white`}>Explore Venia Cloud</a></div></section>
    </div>
  </DefaultLayout>;
}
