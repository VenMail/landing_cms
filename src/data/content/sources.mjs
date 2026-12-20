import { utilitySources } from "./utility/sources.mjs";
const accessedAt = "2026-08-15";

const entries = [
  ["cloudflare-email-routing", "Cloudflare", "Email Routing documentation", "https://developers.cloudflare.com/email-routing/", "official-docs"],
  ["cloudflare-email-dns", "Cloudflare", "Set up email records", "https://developers.cloudflare.com/dns/manage-dns-records/how-to/email-records/", "official-docs"],
  ["cloudflare-dmarc", "Cloudflare", "DMARC management", "https://developers.cloudflare.com/dmarc-management/", "official-docs"],
  ["aws-ses-send", "Amazon Web Services", "Sending email with Amazon SES", "https://docs.aws.amazon.com/ses/latest/dg/send-email.html", "official-docs"],
  ["aws-ses-credentials", "Amazon Web Services", "Types of Amazon SES credentials", "https://docs.aws.amazon.com/ses/latest/dg/send-email-concepts-credentials.html", "official-docs"],
  ["aws-ses-sandbox", "Amazon Web Services", "Request production access", "https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html", "official-docs"],
  ["aws-ses-identities", "Amazon Web Services", "Creating and verifying identities", "https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html", "official-docs"],
  ["aws-ses-mail-from", "Amazon Web Services", "Custom MAIL FROM domains", "https://docs.aws.amazon.com/ses/latest/dg/mail-from.html", "official-docs"],
  ["google-data-migration", "Google", "Migrate email with the data migration service", "https://support.google.com/a/answer/9476255", "official-docs"],
  ["google-workspace-pricing", "Google", "Google Workspace pricing", "https://workspace.google.com/pricing.html", "official-product"],
  ["microsoft-email-migration", "Microsoft", "Ways to migrate multiple email accounts to Microsoft 365", "https://learn.microsoft.com/en-us/exchange/mailbox-migration/mailbox-migration", "official-docs"],
  ["microsoft-365-pricing", "Microsoft", "Microsoft 365 business plans and pricing", "https://www.microsoft.com/en-us/microsoft-365/business/compare-all-microsoft-365-business-products", "official-product"],
  ["zoho-mail-pricing", "Zoho", "Zoho Mail plans and pricing", "https://www.zoho.com/mail/zohomail-pricing.html", "official-product"],
  ["fastmail-pricing", "Fastmail", "Fastmail pricing", "https://www.fastmail.com/pricing/", "official-product"],
  ["proton-business", "Proton", "Proton for Business", "https://proton.me/business/plans", "official-product"],
  ["cpanel-email-accounts", "cPanel", "Email Accounts", "https://docs.cpanel.net/cpanel/email/email-accounts/", "official-docs"],
  ["wordpress-email", "WordPress", "FAQ Troubleshooting: emailed passwords are not being received", "https://wordpress.org/documentation/article/faq-troubleshooting/#e-mailed-passwords-are-not-being-received", "official-docs"],
  ["wordpress-site-health", "WordPress", "Site Health screen", "https://wordpress.org/documentation/article/site-health-screen/", "official-docs"],
  ["mailgun-pricing", "Mailgun", "Mailgun pricing", "https://www.mailgun.com/pricing/", "official-product"],
  ["sendgrid-pricing", "Twilio SendGrid", "Email API plans and pricing", "https://sendgrid.com/en-us/pricing", "official-product"],
  ["postmark-pricing", "Postmark", "Postmark pricing", "https://postmarkapp.com/pricing", "official-product"],
  ["google-helpful-content", "Google Search Central", "Creating helpful, reliable, people-first content", "https://developers.google.com/search/docs/fundamentals/creating-helpful-content", "official-guidance"],
  ["openai-crawlers", "OpenAI", "Overview of OpenAI crawlers", "https://developers.openai.com/api/docs/bots", "official-guidance"],
  ["dmarc-org", "DMARC.org", "DMARC overview", "https://dmarc.org/overview/", "standards-guidance"],
  ["shipmail-google-workspace-pricing", "Shipmail", "Google Workspace pricing 2026: plans from $7 per user", "https://shipmail.to/blog/google-workspace-pricing", "pricing-guide"],
  ["google-gmail-ai", "Google", "Gemini in Gmail: How to Use AI for Email", "https://workspace.google.com/products/gmail/ai/", "official-product"],
  ["zoho-follow-up-reminders", "Zoho Mail", "Email Reminders & Follow ups", "https://www.zoho.com/mail/help/follow-up-emails.html", "official-docs"],
  ["microsoft-copilot-business-pricing", "Microsoft", "Microsoft Copilot Plans and Pricing for Business", "https://www.microsoft.com/en-us/copilot/pricing/business", "official-product"],
  ["seo-stuff-copilot-pricing", "SEO-Stuff", "How Much Does Microsoft Copilot Cost?", "https://www.seo-stuff.com/blog/microsoft-copilot-pricing-2026-guide", "pricing-guide"],
  ["geotoolbox-copilot-pricing", "GeoToolbox", "Microsoft Copilot Pricing in 2026", "https://geotoolbox.ai/blog/copilot-pricing", "pricing-guide"],
  ["itechguides-copilot-licensing", "iTechGuides", "Microsoft 365 Copilot Business Cost & Licensing", "https://www.itechguides.com/microsoft-365-copilot-business-cost-and-licensing-explained/", "pricing-guide"],
  ["quidget-ai-email-tools", "Quidget", "7 AI Email Customer Support Tools Teams Trust in 2026", "https://quidget.ai/blog/ai-automation/best-ai-email-customer-support-tools-trusted-by-teams/", "pricing-guide"],
  ["copilot-experts-pricing", "Copilot Experts", "Microsoft Copilot Pricing Explained", "https://copilot-experts.com/microsoft-copilot-pricing-guide/", "pricing-guide"],
  ["aibusinessweekly-copilot-pricing", "AI Business Weekly", "Copilot Pricing 2026", "https://aibusinessweekly.net/p/copilot-pricing", "pricing-guide"],
  ["google-collaborative-inbox", "Google", "Use a group as a Collaborative Inbox", "https://support.google.com/a/users/answer/167430", "official-docs"],
  ["google-workspace-plan-pricing-help", "Google", "Compare Flexible and Annual/Fixed-Term payment plans", "https://knowledge.workspace.google.com/admin/billing/compare-flexible-and-annual-fixed-term-payment-plans", "official-docs"],
  ["microsoft-shared-mailboxes", "Microsoft", "About shared mailboxes in Microsoft 365", "https://learn.microsoft.com/en-us/microsoft-365/admin/email/about-shared-mailboxes", "official-docs"],
  ["microsoft-business-basic-pricing", "Microsoft", "Microsoft 365 Business Basic", "https://www.microsoft.com/en-us/microsoft-365/business/microsoft-365-business-basic", "official-product"],
  ["missive-pricing", "Missive", "Pricing", "https://missiveapp.com/pricing", "official-product"],
  ["missive-triage-assignment", "Missive", "Triage and assignment", "https://missiveapp.com/docs/core-features/triage-and-assignment", "official-docs"],
  ["missive-email-accounts", "Missive", "Email accounts", "https://missiveapp.com/docs/core-features/connected-accounts/email-accounts", "official-docs"],
  ["missive-accounts-faq", "Missive", "Connected Accounts FAQ", "https://missiveapp.com/docs/core-features/connected-accounts/faq", "official-docs"],
  ["fastmail-sharing-mail", "Fastmail", "Sharing mail", "https://www.fastmail.com/help/articles/360060590733/", "official-docs"],
];

export const sources = Object.freeze([...entries.map(([id, publisher, title, url, kind]) => Object.freeze({
  id, publisher, title, url, accessedAt, kind,
})), ...utilitySources]);

export const sourcesById = Object.freeze(Object.fromEntries(sources.map((source) => [source.id, source])));
