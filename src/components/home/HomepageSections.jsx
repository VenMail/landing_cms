import { useState } from 'react';
import { Bot, FileSignature, Mail, Target } from 'lucide-react';
import { AgentWorkflowScene, TelegramScene } from './FeatureScenes';

const linkClass = 'inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-orange-800 underline decoration-orange-200 underline-offset-4 hover:text-orange-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700';

export function TrustStrip() {
  return <section aria-label="Service information" className="border-y border-[#eadfd7] bg-white px-4 sm:px-6"><div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-5 sm:grid-cols-4">{[
    ['Service status', 'https://status.venmail.app'], ['Security & trust', '/trust'], ['Migration', '/migration'], ['Contact support', '/contact-us'],
  ].map(([label, href]) => <a key={href} href={href} className="flex min-h-16 items-center gap-2 border-b border-[#f4eae3] py-3 text-sm font-semibold text-[#5b493e] hover:text-orange-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 sm:border-0"><span aria-hidden="true" className="text-orange-700">↗</span>{label}</a>)}</div></section>;
}

export function AgentConnectivity() {
  return <section id="agent-connectivity" className="scroll-mt-24 bg-[#241b18] px-4 py-16 text-white sm:px-6 md:py-24"><div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16"><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-orange-300">AI and agent connectivity</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.045em] sm:text-5xl">Built for people.<br />Ready for agents.</h2><p className="mt-5 max-w-lg text-base leading-7 text-orange-50/80">Connect AI agents to email, contacts and business workflows, with permissions you control.</p><p className="mt-3 text-sm leading-6 text-orange-50/65">Agent integrations require a compatible connection, account and scoped permissions.</p><div className="mt-6 flex flex-wrap gap-x-6"><a href="/ai-inbox-agents" className="inline-flex min-h-11 items-center text-sm font-semibold text-orange-200 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Explore agent integrations ↗</a><a href="/developers" className="inline-flex min-h-11 items-center text-sm font-semibold text-orange-200 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Developer APIs ↗</a></div></div><div className="rounded-[2rem] bg-[#f9ece3] p-4 text-[#241b18] sm:p-7"><AgentWorkflowScene /></div></div></section>;
}

export function WorkAnywhere() {
  return <section id="mobile-apps" className="scroll-mt-24 bg-[#fff8f2] px-4 py-16 sm:px-6 md:py-24"><div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16"><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-orange-800">Mobile and Telegram</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.045em] text-[#241b18] sm:text-5xl">Take your inbox anywhere.</h2><p className="mt-5 max-w-lg text-base leading-7 text-[#66564d]">Read and draft mail on mobile or through Telegram.</p><p className="mt-3 text-sm text-[#76665c]">Telegram connection required.</p><div className="mt-6 flex flex-wrap gap-x-6"><a href="https://apps.apple.com/us/app/venmail/id6755040289" className={linkClass}>App Store ↗</a><a href="https://play.google.com/store/apps/details?id=io.venmail.app" className={linkClass}>Google Play ↗</a><a href="/ai-inbox-agents" className={linkClass}>Explore Telegram ↗</a></div></div><div className="rounded-[2rem] bg-white p-4 sm:p-7"><TelegramScene /></div></div></section>;
}

const workflow = [
  { label: 'Read', title: 'A customer email arrives.', text: 'Read and reply from your business mailbox.', status: 'Custom domain and paid activation required.', href: '/product/mail', action: 'Explore email' },
  { label: 'Summarize', title: 'Review the important details.', text: 'AI assistance can prepare a summary or a reply for review.', status: 'AI overview: limited preview.', href: '/ai-inbox-agents', action: 'Explore AI agents' },
  { label: 'Coordinate', title: 'Move the conversation forward.', text: 'Assign team conversations or schedule a meeting.', status: 'Shared inbox access may be limited; meetings require a configured LiveKit project.', href: '/#team-inbox', action: 'Explore collaboration' },
  { label: 'Sign', title: 'Request a signature.', text: 'Share a document for electronic signature.', status: 'Electronic document signing.', href: 'https://m.venmail.io/signing', action: 'Explore signing' },
  { label: 'Follow up', title: 'Prepare the next message.', text: 'Review a suggested follow-up and delivery signals.', status: 'Tracked opens are estimates affected by privacy settings.', href: '/#delivery', action: 'Explore delivery' },
];

export function WorkflowTour() {
  const [active, setActive] = useState(0);
  const step = workflow[active];
  return <section className="border-t border-[#eadfd7] bg-white px-4 py-16 sm:px-6"><div className="mx-auto max-w-6xl"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-orange-800">A working day</p><h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-[#241b18] sm:text-4xl">From email to action.</h2></div></div><div role="group" aria-label="Email workflow steps" className="mt-8 flex flex-wrap gap-2">{workflow.map((item, index) => <button key={item.label} type="button" aria-pressed={active === index} onClick={() => setActive(index)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 ${active === index ? 'border-[#b9441f] bg-[#fff0e5] text-[#9d3517]' : 'border-[#e5d8cf] bg-white text-[#66564d] hover:border-[#c97a55]'}`}><span className="mr-2 text-xs opacity-60">0{index + 1}</span>{item.label}</button>)}</div><div aria-live="polite" className="mt-5 grid gap-4 rounded-2xl border border-[#eedfd4] bg-[#fffaf7] p-6 sm:grid-cols-[1fr_auto] sm:items-end sm:p-8"><div><h3 className="text-2xl font-semibold tracking-[-.03em] text-[#241b18]">{step.title}</h3><p className="mt-2 max-w-2xl text-sm leading-7 text-[#66564d]">{step.text}</p><p className="mt-2 text-xs leading-5 text-[#806d60]">{step.status}</p></div><a href={step.href} className={linkClass}>{step.action}<span aria-hidden="true">↗</span></a></div></div></section>;
}


export function TeamAndMobile() {
  return <section id="team-inbox" className="scroll-mt-24 px-4 py-16 sm:px-6 md:py-24"><div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-20"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-orange-800">Team collaboration</p><h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-.04em] text-[#241b18]">Customer conversations, shared.</h2><p className="mt-5 text-base leading-7 text-[#66564d]">Assign conversations, discuss internally and coordinate replies.</p><p className="mt-3 text-sm leading-6 text-[#806d60]">Shared inbox access may be limited.</p><a className={`${linkClass} mt-5`} href="mailto:hello@venmail.io?subject=Venmail%20shared%20inbox%20access">Ask about shared inbox access <span aria-hidden="true">↗</span></a></div><div id="mobile-apps" className="scroll-mt-24 border-t border-[#e7d8ce] pt-7 md:border-l md:border-t-0 md:pl-12 md:pt-0"><p className="text-xs font-bold uppercase tracking-[.16em] text-orange-800">Venmail mobile apps</p><h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-.04em] text-[#241b18]">Business mail on the move.</h2><p className="mt-5 text-base leading-7 text-[#66564d]">Venmail for iPhone, iPad and Android.</p><div className="mt-5 flex flex-wrap gap-x-6"><a href="https://apps.apple.com/us/app/venmail/id6755040289" className={linkClass}>App Store <span aria-hidden="true">↗</span></a><a href="https://play.google.com/store/apps/details?id=io.venmail.app" className={linkClass}>Google Play <span aria-hidden="true">↗</span></a></div></div></div></section>;
}

export function RealTeams() {
  const teams = [
    ['Founders', 'Manage customer mail, meetings and follow-ups.', '/product/mail', 'Explore email'],
    ['Sales & marketing', 'Organize prospect outreach and campaigns.', '/solutions/marketing', 'Explore campaigns'],
    ['Support & operations', 'Coordinate customer conversations and replies.', '/#team-inbox', 'Explore team inbox'],
  ];
  return <section className="border-t border-[#eadfd7] bg-white px-4 py-16 sm:px-6"><div className="mx-auto max-w-6xl"><p className="text-xs font-bold uppercase tracking-[.16em] text-orange-800">Built for real teams</p><h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-[#241b18] sm:text-4xl">Every conversation moves work forward.</h2><div className="mt-8 grid gap-x-8 sm:grid-cols-3">{teams.map(([title, description, href, action]) => <article key={title} className="border-t border-[#e7d8ce] py-6"><h3 className="text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#66564d]">{description}</p><a href={href} className={`${linkClass} mt-3`}>{action} <span aria-hidden="true">↗</span></a></article>)}</div></div></section>;
}

export function SecurityAndMigration() {
  return <section className="bg-[#fff8f2] px-4 py-16 sm:px-6 md:py-24"><div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-20"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-orange-800">Security &amp; trust</p><h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-.04em] text-[#241b18]">Clear answers for business email.</h2><p className="mt-5 text-base leading-7 text-[#66564d]">Review data processing, service status and deployment requirements.</p><div className="mt-5 flex flex-wrap gap-x-5"><a className={linkClass} href="/trust">Explore security &amp; trust <span aria-hidden="true">↗</span></a><a className={linkClass} href="mailto:hello@venmail.io?subject=Venmail%20security%20review">Request a security review <span aria-hidden="true">↗</span></a></div></div><div id="migration" className="scroll-mt-24 border-t border-[#e7d8ce] pt-7 md:border-l md:border-t-0 md:pl-12 md:pt-0"><p className="text-xs font-bold uppercase tracking-[.16em] text-orange-800">Migration</p><h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-.04em] text-[#241b18]">Move your team to Venmail.</h2><p className="mt-5 text-base leading-7 text-[#66564d]">Set up employee mailboxes in under an hour. Mail history and DNS changes may take longer.</p><div className="mt-5 flex flex-wrap gap-x-5"><a href="https://m.venmail.io/email-migrations/start" className={linkClass}>Start migration <span aria-hidden="true">↗</span></a><a href="/contact-us" className={linkClass}>Get migration help <span aria-hidden="true">↗</span></a></div></div></div></section>;
}

export function EnterpriseAndPartners() {
  return <section className="border-t border-[#eadfd7] px-4 py-16 sm:px-6 md:py-20"><div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-8"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-orange-800">Enterprise &amp; partners</p><h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-[-.04em] text-[#241b18] sm:text-4xl">Business email for organizations that need more control.</h2><p className="mt-4 max-w-2xl text-base leading-7 text-[#66564d]">Discuss migration, administration, storage, support and white-label requirements.</p></div><div className="flex flex-wrap gap-x-6"><a href="/enterprise" className={linkClass}>Explore enterprise email <span aria-hidden="true">↗</span></a><a href="/resources/partner" className={linkClass}>Partner program <span aria-hidden="true">↗</span></a></div></div></section>;
}

const suiteTiles = [
  { icon: Mail, title: 'Send & be seen', text: 'Professional email and a shared team inbox on your domain, with reputation scores and spam checks before you send.', href: '/product/mail', action: 'Explore email' },
  { icon: Target, title: 'Win customers', text: 'Campaigns, prospect discovery and follow-ups from the same inbox.', href: '/solutions/marketing', action: 'Explore campaigns' },
  { icon: FileSignature, title: 'Run the week', text: 'Meetings, documents and signatures connected to your mail.', href: '/product/documents-signatures', action: 'Explore signing' },
  { icon: Bot, title: 'Scale with agents', text: 'A dedicated, permission-scoped inbox for every AI agent.', href: '/ai-inbox-agents', action: 'Explore agents' },
];

export function SuiteGlance() {
  return <section lang="en" className="scroll-mt-24 bg-[#faf7f4] px-4 py-16 sm:px-6 md:py-20"><div className="mx-auto max-w-6xl"><p className="text-xs font-bold uppercase tracking-[.16em] text-orange-800">The suite at a glance</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.045em] text-[#241b18] sm:text-5xl">One workspace. Every outcome.</h2><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{suiteTiles.map(({ icon: Icon, title, text, href, action }) => <article key={title} className="flex flex-col rounded-2xl border border-[#e7d8ce] bg-white p-6"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff1e6] text-[#b93e1b]"><Icon size={20} aria-hidden="true" /></span><h3 className="mt-4 text-lg font-semibold text-[#241b18]">{title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-[#66564d]">{text}</p><a href={href} className={`${linkClass} mt-4 w-fit`}>{action}<span aria-hidden="true">↗</span></a></article>)}</div></div></section>;
}

const comparisonRows = [
  ['Price at 30 mailboxes', '$20/month flat — up to 30 included', 'Per user × 30', 'Per user × 30', 'Per user × 30'],
  ['Professional email on your domain', 'Included', 'Included', 'Included', 'Included'],
  ['AI agents with dedicated inboxes', 'Built in, permission-scoped', 'Integrations and add-ons', 'Integrations and add-ons', 'Integrations and add-ons'],
  ['Campaigns and prospect follow-up', 'Included', 'Separate tools', 'Separate tools', 'Separate tools'],
  ['Documents, meetings and signing', 'Included', 'Full office suite', 'Full office suite', 'Full office suite'],
  ['Migration and DNS setup', 'Guided migration and DNS setup', 'Self-serve or partners', 'Self-serve or partners', 'Self-serve or partners'],
];

const comparisonFaqs = [
  ['What is Venmail best for?', 'Growth-focused founders who want email, growth and office tools in one workspace at a flat team price.'],
  ['How much does Venmail cost for a 10-person startup?', 'Business is $20/month for up to 30 mailboxes, then $1/month per additional mailbox.'],
  ['When should we choose Google Workspace or Microsoft 365 instead?', 'When office-suite breadth or enterprise compliance outweigh flat pricing and guided setup.'],
];

export function StartupComparison() {
  return <section id="comparison" lang="en" className="scroll-mt-24 border-t border-[#eadfd7] bg-[#fffaf6] px-4 py-16 sm:px-6 md:py-24"><div className="mx-auto max-w-6xl"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.16em] text-orange-800">Why growing teams switch</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.045em] text-[#241b18] sm:text-5xl">Flat team pricing. The suite included.</h2><p className="mt-5 text-base leading-7 text-[#66564d]">Per-seat office suites charge again for every new hire. Venmail is priced for the team you are growing into.</p></div><div className="mt-10 overflow-x-auto"><table className="w-full min-w-[720px] border-collapse text-left text-sm"><caption className="sr-only">Venmail compared with Google Workspace, Microsoft 365 and Zoho Mail</caption><thead><tr className="border-b border-[#e7d8ce]"><th scope="col" className="py-3 pr-4 font-semibold text-[#806d60]">&nbsp;</th>{['Venmail', 'Google Workspace', 'Microsoft 365', 'Zoho Mail'].map(name => <th key={name} scope="col" className="px-4 py-3 font-semibold text-[#241b18]">{name}</th>)}</tr></thead><tbody>{comparisonRows.map(([label, venmail, google, microsoft, zoho]) => <tr key={label} className="border-b border-[#efe3d9]"><th scope="row" className="py-3 pr-4 font-semibold text-[#241b18]">{label}</th><td className="px-4 py-3 font-semibold text-[#a63918]">{venmail}</td><td className="px-4 py-3 text-[#66564d]">{google}</td><td className="px-4 py-3 text-[#66564d]">{microsoft}</td><td className="px-4 py-3 text-[#66564d]">{zoho}</td></tr>)}</tbody></table></div><p className="mt-4 text-xs leading-5 text-[#806d60]">Competitor pricing is per user and rises with each mailbox; verify current plans on official provider pages. Venmail Business is $20/month for up to 30 mailboxes, then $1/month per additional mailbox.</p><div className="mt-12 grid gap-x-8 sm:grid-cols-3">{comparisonFaqs.map(([question, answer]) => <article key={question} className="border-t border-[#e7d8ce] py-6"><h3 className="text-base font-semibold text-[#241b18]">{question}</h3><p className="mt-2 text-sm leading-6 text-[#66564d]">{answer}</p></article>)}</div></div></section>;
}

