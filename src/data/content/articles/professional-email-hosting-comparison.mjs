export default Object.freeze([
  { type: "paragraph", text: "Professional email hosting means a provider stores your mailboxes on their servers and gives you IMAP, webmail and sending infrastructure under your own domain. The choice matters because a host controls deliverability, storage, recovery and support responsiveness. Picking the wrong one creates lost messages, authentication failures and difficult migrations later." , sourceIds: ["google-workspace-pricing", "zoho-mail-pricing"] },
  { type: "heading", level: 2, id: "what-to-look-for", text: "What separates professional hosting from free mail" },
  { type: "paragraph", text: "Professional hosting includes custom domains, service-level support, migration assistance, authentication records (SPF, DKIM, DMARC), and data export paths. Free services offer none of these guarantees, which is why businesses outgrow them quickly." },
  { type: "heading", level: 2, id: "provider-comparison", text: "Comparing professional email hosts on equal terms" },
  { type: "table", caption: "Professional email hosts evaluated for a small business", headers: ["Provider", "Best fit", "Strength", "Watch for"], rows: [
    ["Google Workspace", "Teams using Google Docs, Sheets and Meet", "Mature collaboration suite", "Per-user cost rises with headcount"], ["Microsoft 365", "Teams centered on Outlook and Office", "Exchange governance and desktop apps", "Licensing complexity"], ["Zoho Mail", "Teams already using Zoho apps", "Value-oriented business stack", "Migration and retention setup"], ["Fastmail", "Individuals and small teams prioritising mail", "Focused, polished email experience", "Not a full office suite"], ["Proton Mail", "Teams with privacy-led requirements", "Encryption and privacy posture", "Interoperability deserves testing"], ["Venmail", "Cost-conscious teams moving business email", "Mailbox-first onboarding and migration help", "Not a replacement for a full document suite"] ],
    sourceIds: ["google-workspace-pricing", "microsoft-365-pricing", "zoho-mail-pricing", "fastmail-pricing", "proton-business"] },
  { type: "checklist", title: "Questions to ask before choosing", items: ["Does the host support custom domains and role-based addresses?", "Are SPF, DKIM and DMARC records provided or guided?", "What is the total price for your team size over 12 months?", "Can you export mailboxes and DNS records if you leave?", "Is support available during your business hours?"] },
  { type: "steps", title: "Choosing and switching hosts", items: [
    { title: "List non-negotiables", text: "Mailbox count, storage, authentication and regional support needs." },
    { title: "Pilot one mailbox", text: "Create a test address, send and receive from several devices, and inspect headers." },
    { title: "Price the full year", text: "Include setup, storage growth, add-ons and renewal rates, not just the introductory price." },
    { title: "Cut over with rollback", text: "Run both hosts in parallel, update DNS, and keep the old service for at least two weeks." },
  ] },
  { type: "callout", tone: "plain", title: "Venmail's honest fit", text: "Venmail is built for teams that want custom-domain mail, guided DNS setup and migration support without paying for an office suite they will not use. Choose a full productivity suite when collaborative documents and meetings are central to daily work." },
  { type: "paragraph", text: "Provider prices and plan limits change. Check official pricing pages on the day you decide, and record the date and assumptions so your comparison stays useful." },
]);
