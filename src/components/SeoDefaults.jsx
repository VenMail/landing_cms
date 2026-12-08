import Head from 'next/head';
import { useRouter } from 'next/router';
import { PRICING_PREVIEW } from '@/config/pricing.mjs';

const TITLES = {
  '/': 'Venmail — Mail and More',
  '/pricing': 'Business Email Plans and Pricing — Venmail',
  '/product/mail': 'Business Email and AI Assistance — Venmail',
  '/ai-inbox-agents': 'AI Email Agents — Venmail',
  '/resources/partner': 'Email Hosting Partnerships — Venmail',
  '/trust': 'Security and Trust — Venmail',
  '/resources/privacy-policy': 'Privacy and Data Processing — Venmail',
  '/resources/ai-principles': 'AI Processing and User Controls — Venmail',
};
export default function SeoDefaults() {
  const { asPath } = useRouter();
  const path = (asPath || '/').split(/[?#]/)[0].replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  const title = TITLES[path] || `${path.split('/').filter(Boolean).pop()?.replaceAll('-', ' ') || 'Business email'} — Venmail`;
  const descriptions = {
    '/product/mail': 'Business email on your domain with AI-assisted drafting, follow-ups, calendar and contacts.',
    '/ai-inbox-agents': 'Connect AI agents to business email and workflows with scoped permissions.',
    '/resources/partner': 'Explore Venmail email hosting partnerships and white-label options.',
    '/trust': 'Review Venmail security, privacy and data-processing information.',
  };
  const description = descriptions[path] || (path === '/'
    ? 'Business email, AI assistance, meetings, signatures, campaigns and a collaborative office suite.'
    : path === '/pricing'
      ? 'Compare Venmail paid business email plans and shared storage. Review monthly or annual pricing and choose a plan for your team.'
      : 'Professional email on your business domain, with calendar, contacts and shared storage. Explore Venmail plans and get help moving your team.');
  return <Head>
    <title>{title}</title>
    {path === '/' && <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "VenMail",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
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
