export default Object.freeze([
  { type: "paragraph", text: "A company email address on your own domain tells customers, suppliers and job applicants that the business is established and reachable. Free-mail addresses can trigger spam filters, look temporary, and make account recovery harder if an employee leaves with the password. Switching to a domain-based address is one of the smallest credibility investments a business can make." , sourceIds: ["dmarc-org", "cloudflare-email-dns"] },
  { type: "heading", level: 2, id: "credibility", text: "What a domain address communicates" },
  { type: "paragraph", text: "An invoice from accounting@yourdomain.com carries more weight than one from a personal inbox. Role-based addresses also survive staff changes: messages sent to sales@ or support@ reach the right team even when individuals move on, and customers do not have to update their address book when personnel changes." },
  { type: "heading", level: 2, id: "role-addresses", text: "Role-based addresses every business should consider" },
  { type: "checklist", title: "Suggested addresses", items: ["hello@ or info@ for general enquiries", "support@ for customer service", "billing@ for invoices and payments", "sales@ for new business", "yourname@ for individual staff members"] },
  { type: "steps", title: "Rolling out company email across the team", items: [
    { title: "Audit current addresses", text: "List every address in use, who owns it, and where messages are stored." },
    { title: "Map role addresses to people", text: "Decide who receives each shared address and who is the backup." },
    { title: "Provision mailboxes", text: "Create every address on the custom domain before telling anyone to switch." },
    { title: "Update public materials", text: "Change websites, invoices, business cards and email signatures to the new domain addresses." },
    { title: "Set up forwarding from old addresses", text: "Keep free-mail addresses forwarding to the new domain for at least 90 days so nothing is missed." },
  ] },
  { type: "table", caption: "Free mail vs company email on your domain", headers: ["Situation", "Free-mail address", "Company email on your domain"], rows: [
    ["Sending an invoice", "Looks informal, may hit spam folders", "Clearly from your business, easier to trust"], ["Staff member leaves", "Password and history may leave with them", "Address stays with the business, access is reassigned"], ["Customer replies", "Reply-to may show a personal name", "Reply-to shows the business and the right team"] ],
    sourceIds: ["dmarc-org", "cloudflare-email-dns"] },
  { type: "callout", tone: "plain", title: "Venmail's honest fit", text: "Venmail supports custom-domain company email with guided setup and role-based addresses. If your team needs a full office suite with documents, spreadsheets and meetings as core work tools, a bundled productivity suite may be the better starting point." },
  { type: "paragraph", text: "Tell regular contacts about the address change before you switch, and keep auto-replies on any old addresses pointing to the new domain until the transition is complete." },
]);
