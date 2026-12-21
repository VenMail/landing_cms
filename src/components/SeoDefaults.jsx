import Head from 'next/head';
import { useRouter } from 'next/router';
import { PRICING_PREVIEW } from '@/config/pricing.mjs';

const TITLES = {
  '/': 'Email & Growth Office Suite for Growth-Focused Founders — Venmail',
  '/pricing': 'Business Email Pricing & Plans — Venmail',
  '/product/mail': 'Professional Email Hosting on Your Domain — Venmail',
  '/ai-inbox-agents': 'AI Email Agents — Venmail',
  '/resources/partner': 'Email Hosting Partnerships — Venmail',
  '/trust': 'Security and Trust — Venmail',
  '/resources/privacy-policy': 'Privacy and Data Processing — Venmail',
  '/resources/ai-principles': 'AI Processing and User Controls — Venmail',
  '/contact-us': 'Talk to Venmail — Demo, Proposal or Setup Help',
};
export default function SeoDefaults() {
  const { asPath } = useRouter();
  const path = (asPath || '/').split(/[?#]/)[0].replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  const title = TITLES[path] || `${path.split('/').filter(Boolean).pop()?.replaceAll('-', ' ') || 'Business email'} — Venmail`;
  const descriptions = {
    '/': 'Venmail is the email-first growth office suite for growth-focused founders: professional email on your domain, campaigns, meetings, documents and AI agent inboxes at flat team pricing — Business $20/month for up to 30 mailboxes.',
    '/product/mail': 'Professional email hosting on your own domain. Create a company email address, draft with AI, track follow-ups, and manage business email in one place.',
    '/pricing': 'Compare Venmail business email pricing. See monthly and annual plans for custom domain email, shared storage, and team mailboxes.',
    '/ai-inbox-agents': 'Connect AI agents to business email and workflows with scoped permissions.',
    '/resources/partner': 'Explore Venmail email hosting partnerships and white-label options.',
    '/trust': 'Review Venmail security, privacy and data-processing information.',
    '/contact-us': 'Get a quick demo, a clear proposal, or help setting up your company email. Talk to Venmail by email, call, or Zoom.',
  };
  const description = descriptions[path] || (path === '/'
    ? 'Venmail is the email-first growth office suite for growth-focused founders: professional email on your domain, campaigns, meetings, documents and AI agent inboxes at flat team pricing — Business $20/month for up to 30 mailboxes.'
    : path === '/pricing'
      ? 'Compare Venmail business email pricing. See monthly and annual plans for custom domain email, shared storage, and team mailboxes.'
      : 'Professional email hosting on your business domain, with calendar, contacts and shared storage. Explore Venmail plans and get help moving your team.');
  return <Head>
    <title>{title}</title>
    {path === '/' && <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "VenMail",
        description: "Venmail is the email-first growth office suite for growth-focused founders: professional email on your domain, campaigns and prospect follow-up, meetings, signing and documents, and AI agents with their own inboxes — in one workspace at flat team pricing, not per-seat rent.",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        offers: [
          { "@type": "Offer", price: "5", priceCurrency: "USD", description: "Standard plan, $5/month for up to 5 mailboxes" },
          { "@type": "Offer", price: "20", priceCurrency: "USD", description: "Business plan, $20/month for up to 30 mailboxes, then $1/month per additional mailbox, less 10% per block of 50 additional mailboxes" },
        ],
        featureList: [
          "Custom-domain business email",
          "AI agents with dedicated inboxes",
          "Campaigns and prospect follow-up",
          "Calendar, meetings and document signing",
          "Guided migration and DNS setup",
        ],
        publisher: { "@type": "Organization", name: "Venmail", url: "https://venmail.io" },
      }),
    }} />}
    {(PRICING_PREVIEW || process.env.NEXT_PUBLIC_VENMAIL_NOINDEX === "1") && <meta name="robots" content="noindex, nofollow" key="robots" />}
    <meta name="description" content={description} key="description" />
    <link rel="canonical" href={`https://venmail.io${path === '/' ? '' : path}`} key="canonical" />
    <meta property="og:title" content={title} key="og:title" />
    <meta property="og:description" content={description} key="og:description" />
    <meta property="og:url" content={`https://venmail.io${path === '/' ? '' : path}`} key="og:url" />
    <meta property="og:type" content="website" key="og:type" />
    <meta property="og:site_name" content="Venmail" />
    <meta property="og:image" key="og:image" content="https://venmail.io/android-chrome-512x512.png" />
  </Head>;
}
