export default Object.freeze([
  { type: "paragraph", text: "A custom domain email uses an address on a domain you own, such as you@yourcompany.com, instead of a free provider address. It signals that the business controls its own identity, makes support and recovery simpler, and keeps the address if you ever change mailbox providers. Moving to custom-domain mail means updating DNS records, choosing a mailbox host, and copying existing messages before cutting over." , sourceIds: ["cloudflare-email-dns", "dmarc-org"] },
  { type: "heading", level: 2, id: "why-custom-domain", text: "Why a custom domain matters for email" },
  { type: "paragraph", text: "Customers and suppliers remember an address on your domain more easily than a generic free-mail address. Custom-domain mail also lets you create role-based addresses (billing@, support@, sales@) that survive staff changes, and it keeps the business identifiable in every message header and reply chain." },
  { type: "heading", level: 2, id: "dns-records", text: "DNS records you need to set up" },
  { type: "checklist", title: "DNS setup checklist", items: ["Confirm you control the domain registrar and DNS provider", "Add MX records pointing to your mailbox host", "Publish SPF so receiving servers can verify your sending domain", "Add DKIM signatures so messages can be authenticated", "Publish DMARC to tell receivers how to handle unauthenticated mail", "Keep a screenshot of the original DNS records before changing anything"] },
  { type: "steps", title: "Migration steps in order", items: [
    { title: "Pick a mailbox host", text: "Choose a provider that supports custom domains, guided migration, and the mailbox count you need." },
    { title: "Create mailboxes on the new host", text: "Set up every address before changing DNS so there is no gap in delivery." },
    { title: "Copy existing mail", text: "Use IMAP copy or the host's migration tool to bring messages, contacts and folders across." },
    { title: "Update DNS and cut over", text: "Change MX records with both the old and new hosts live, then monitor inbound mail for at least 48 hours." },
    { title: "Test and retire the old service", text: "Send test messages from every device, confirm replies arrive, then cancel the old service only after the new one is stable." },
  ] },
  { type: "table", caption: "Custom-domain email decision factors", headers: ["Factor", "What to check", "Why it matters"], rows: [
    ["Mailbox count", "Current and 12-month projected headcount", "Per-seat pricing scales with users"], ["Storage", "Mailbox size and attachment limits", "Large files and long retention need more space"], ["Migration support", "Guided setup or self-service IMAP copy", "Avoids lost messages during the switch"], ["DNS control", "Ability to edit MX, SPF, DKIM and DMARC", "Required for authentication and delivery"], ["Support hours", "Business-hours phone or chat in your region", "Mail problems happen outside office hours"] ],
    sourceIds: ["cloudflare-email-dns", "dmarc-org"] },
  { type: "callout", tone: "plain", title: "Venmail's honest fit", text: "Venmail suits teams that want custom-domain mail with guided DNS setup and migration, without buying a full productivity suite. If you need integrated spreadsheets, documents or video conferencing as core requirements, a full office suite may be the better fit." },
  { type: "paragraph", text: "DNS changes can take minutes or up to 48 hours to propagate globally. Test from multiple networks and devices before declaring the migration complete, and keep the previous mailbox accessible for rollback until you are confident." },
]);
