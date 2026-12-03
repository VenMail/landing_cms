import Head from 'next/head';
import DefaultLayout from '@/components/layout/DefaultLayout';

const integrations = [
  { title: 'IMAP & SMTP', detail: 'Connect supported mail clients with your mailbox credentials.', href: '/product/mail', action: 'Explore business email' },
  { title: 'AI agents', detail: 'Connect supported AI tools with permission-scoped agent access. Setup and account permissions apply.', href: '/ai-inbox-agents', action: 'Explore AI agents' },
  { title: 'Telegram', detail: 'Connect a Venmail agent to Telegram for mailbox requests.', href: '/ai-inbox-agents', action: 'Explore Telegram' },
  { title: 'Platform API', detail: 'Partner-managed workspace, mailbox and domain operations.', href: 'https://m.venmail.io/platform/api/docs', action: 'Read the platform API reference' },
  { title: 'Agent API', detail: 'Authorized inbox operations with scoped credentials.', href: '/developers', action: 'Explore developer tools' },
  { title: 'Custom integrations', detail: 'Discuss integration and migration requirements with Venmail.', href: '/contact-us', action: 'Contact Venmail' },
];
export default function Integrations() {
  return <DefaultLayout><Head><title>Integrations | Venmail</title><meta name="description" key="description" content="Explore Venmail mail clients, AI agents, Telegram and developer APIs." /></Head><main className="bg-white text-[#241b18]"><section className="border-b border-[#eadfd7] bg-[#fff8f2] px-4 py-16 sm:px-6 lg:py-24"><div className="mx-auto max-w-6xl"><p className="text-xs font-bold uppercase tracking-[.16em] text-orange-800">Integrations</p><h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-[-.045em] sm:text-6xl">Connect your business email.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-[#66564d]">Mail clients, AI agents and APIs for your Venmail account.</p></div></section><section className="px-4 py-16 sm:px-6"><div className="mx-auto grid max-w-6xl gap-x-8 sm:grid-cols-2 lg:grid-cols-3">{integrations.map(item => <article key={item.title} className="flex flex-col border-t border-[#e8d8cc] py-6"><h2 className="text-xl font-semibold">{item.title}</h2><p className="mt-3 text-sm leading-7 text-[#66564d]">{item.detail}</p><a href={item.href} className="mt-4 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-orange-800 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700">{item.action} <span aria-hidden="true">↗</span></a></article>)}</div></section></main></DefaultLayout>;
}
