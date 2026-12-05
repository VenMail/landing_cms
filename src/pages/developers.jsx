import Head from 'next/head';
import { useState } from 'react';
import { ArrowUpRight, Braces, ChartNoAxesCombined, ShieldCheck } from 'lucide-react';
import DefaultLayout from '@/components/layout/DefaultLayout';

const examples = [
  { id: 'send', label: 'Send email', method: 'POST', path: '/api/v1/agent/messages', request: `curl https://m.venmail.io/api/v1/agent/messages \\
  -X POST \\
  -H "Authorization: Bearer YOUR_AGENT_TOKEN" \\
  -H "Content-Type: application/json" \\
  -H "Accept: application/json" \\
  -d '{"to":"maya@example.com","subject":"Your order","body":"Your order is ready."}'`, response: `{
  "success": true,
  "status": "sent",
  "held_for_review": false,
  "mail": { "id": "53-12345" },
  "message": "Mail sent successfully"
}` },
  { id: 'read', label: 'Read a thread', method: 'GET', path: '/api/v1/agent/threads/{id}', request: `curl https://m.venmail.io/api/v1/agent/threads/53-12345 \\
  -H "Authorization: Bearer YOUR_AGENT_TOKEN" \\
  -H "Accept: application/json"`, response: `{
  "data": {
    "id": "53-12345",
    "subject": "Your order",
    "is_outgoing": true,
    "first_opened_at": "2026-12-05T09:15:00.000000Z",
    "open_count": 1,
    "messages": []
  }
}` },
  { id: 'engagement', label: 'Campaign opens', method: 'GET', path: '/api/v1/agent/campaigns/{id}/engagement', request: `curl 'https://m.venmail.io/api/v1/agent/campaigns/42/engagement?min_opens=1' \\
  -H "Authorization: Bearer YOUR_AGENT_TOKEN" \\
  -H "Accept: application/json"`, response: `{
  "data": [{
    "email": "maya@example.com",
    "open_events": 2,
    "last_open_at": "2026-12-05 09:15:00"
  }],
  "current_page": 1,
  "last_page": 1,
  "open_insights": {
    "total_opens": 4,
    "devices": {
      "mobile":  { "count": 2, "share_percent": 50 },
      "tablet":  { "count": 0, "share_percent": 0 },
      "desktop": { "count": 1, "share_percent": 25 },
      "unknown": { "count": 1, "share_percent": 25 }
    },
    "timezone": "UTC",
    "peak_hours": [{ "start": "09:00", "end": "10:00", "count": 2 }]
  },
  "note": "Open events may include image proxies and do not prove a person read the message."
}` },
];

export default function DevelopersPage() {
  const [selected, setSelected] = useState('send');
  const example = examples.find(item => item.id === selected);
  const [copyStatus, setCopyStatus] = useState('');
  const copyRequest = async () => { try { await navigator.clipboard.writeText(example.request); setCopyStatus('Copied'); } catch { setCopyStatus('Select and copy the request'); } };
  return <DefaultLayout><Head><title>Developers — Venmail</title><meta name="description" key="description" content="Build with Venmail's email and agent APIs. Explore requests, responses, and email engagement." /></Head>
    <section className="overflow-hidden bg-[#10131a] px-5 pb-20 pt-20 text-white sm:px-6 sm:pt-28"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:gap-16">
      <div><p className="text-xs font-semibold uppercase tracking-[.2em] text-orange-300">Venmail for developers</p><h1 className="mt-6 max-w-xl text-5xl font-semibold leading-[1.05] tracking-[-.045em] sm:text-6xl">Email that works with your code.</h1><p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">Send messages, build inbox workflows and understand engagement with Venmail APIs.</p><div className="mt-8 flex flex-wrap gap-3"><a href="https://m.venmail.io/docs/agents" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#ec5b32] px-5 text-sm font-semibold text-white hover:bg-[#ca4726]">Read agent docs <ArrowUpRight size={16} aria-hidden="true" /></a><a href="https://m.venmail.io/platform/api/docs" className="inline-flex min-h-12 items-center rounded-lg border border-slate-600 px-5 text-sm font-semibold text-white hover:bg-slate-800">Platform API</a></div></div>
      <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-[#191e29] shadow-2xl shadow-black/30"><div className="border-b border-slate-700 px-5 py-4"><div className="flex flex-wrap gap-1" role="group" aria-label="API examples">{examples.map(item => <button key={item.id} type="button" aria-pressed={item.id===selected} onClick={() => {setSelected(item.id);setCopyStatus('');}} className={`min-h-10 rounded-lg px-3 text-sm font-medium ${item.id===selected?'bg-white text-slate-950':'text-slate-300 hover:bg-slate-700'}`}>{item.label}</button>)}</div></div><div className="flex items-center justify-between gap-3 border-b border-slate-700 px-5 py-3 text-xs"><span className="min-w-0 truncate font-mono text-slate-300"><span className="mr-2 font-semibold text-orange-300">{example.method}</span>{example.path}</span><button type="button" onClick={copyRequest} className="min-h-10 shrink-0 rounded px-2 font-semibold text-slate-200 hover:bg-slate-700">{copyStatus || 'Copy request'}</button></div><pre className="overflow-x-auto p-5 text-xs leading-6 text-slate-100 sm:text-sm"><code>{example.request}</code></pre><div className="border-t border-slate-700 bg-[#121720] px-5 py-4"><p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Example response · excerpt</p><pre className="mt-2 overflow-x-auto text-xs leading-6 text-emerald-200"><code>{example.response}</code></pre></div></div>
    </div></section>
    <section className="bg-white px-5 py-20 sm:px-6"><div className="mx-auto max-w-7xl"><p className="text-xs font-semibold uppercase tracking-[.18em] text-orange-800">Build with Venmail</p><h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-.04em] text-slate-950">From first message to follow-up.</h2><div className="mt-10 grid gap-5 md:grid-cols-3">{[
      [Braces,'Email and agents','Send email and work with inbox threads using scoped agent tokens.'],
      [ChartNoAxesCombined,'Engagement','Review recorded opens, device shares and peak opening periods. Unique open and click rates are available when attribution is complete.'],
      [ShieldCheck,'Control and context','Set token scopes, review authentication and manage domains and mailboxes.']
    ].map(([Icon,title,body]) => <article key={title} className="rounded-2xl border border-[#eadfd7] bg-[#fffbf8] p-7"><Icon className="h-6 w-6 text-orange-700" aria-hidden="true"/><h3 className="mt-5 text-xl font-semibold text-slate-950">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{body}</p></article>)}</div><p className="mt-5 max-w-3xl text-sm leading-6 text-slate-600">Device shares and peak hours use recorded open events, including repeats. Privacy features and proxies can affect the results.</p></div></section>
    <section className="border-t border-[#eadfd7] bg-[#fff8f2] px-5 py-20 sm:px-6"><div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2"><div><p className="text-xs font-semibold uppercase tracking-[.18em] text-orange-800">Integration paths</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.04em] text-slate-950">The right access for the job.</h2></div><div className="grid gap-4 sm:grid-cols-2"><article className="rounded-2xl border border-[#eadfd7] bg-white p-6"><h3 className="text-lg font-semibold">Agent API</h3><p className="mt-3 text-sm leading-6 text-slate-600">Account-scoped email and campaign operations.</p><a href="https://m.venmail.io/docs/agents" className="mt-5 inline-flex min-h-11 items-center font-semibold text-orange-800 underline underline-offset-4">Agent reference ↗</a></article><article className="rounded-2xl border border-[#eadfd7] bg-white p-6"><h3 className="text-lg font-semibold">Platform Email API</h3><p className="mt-3 text-sm leading-6 text-slate-600">Partner provisioning for workspaces, domains and mailboxes.</p><a href="https://m.venmail.io/platform/api/docs" className="mt-5 inline-flex min-h-11 items-center font-semibold text-orange-800 underline underline-offset-4">Platform reference ↗</a></article></div></div></section>
    <section className="bg-[#10131a] px-5 py-16 text-white sm:px-6"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6"><div><h2 className="text-2xl font-semibold">Build with Venmail.</h2><p className="mt-2 text-sm text-slate-300">Agent tokens and partner API credentials require the appropriate account permissions.</p></div><a href="https://m.venmail.io/docs/agents" className="inline-flex min-h-12 items-center rounded-lg bg-[#ec5b32] px-5 text-sm font-semibold">Explore documentation ↗</a></div></section>
  </DefaultLayout>;
}
