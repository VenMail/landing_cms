export default Object.freeze([
  { type: "paragraph", text: "Business email pricing is usually quoted per mailbox per month, but the real cost includes setup, storage growth, migration time and add-ons. A cheap introductory rate can become expensive once you add aliases, shared addresses or extra storage. Comparing total annual cost for your actual team size is the only fair way to shop." , sourceIds: ["google-workspace-pricing", "zoho-mail-pricing"] },
  { type: "heading", level: 2, id: "pricing-models", text: "How business email is priced" },
  { type: "paragraph", text: "Most providers charge per user, per month, with storage included up to a limit and extra space billed separately. Annual commitments often discount the headline rate, while monthly billing costs more over the year. Migration and administrator time are rarely listed but are real costs." },
  { type: "heading", level: 2, id: "cost-table", text: "Example annual cost for three team sizes" },
  { type: "table", caption: "Indicative annual cost before tax, based on published provider pricing", headers: ["Team size", "5 mailboxes", "10 mailboxes", "30 mailboxes"], rows: [
    ["Google Workspace Business Starter", "~$360/year", "~$720/year", "~$2,160/year"], ["Microsoft 365 Business Basic", "~$360/year", "~$720/year", "~$2,160/year"], ["Zoho Mail Mail Lite", "~$180/year", "~$360/year", "~$1,080/year"], ["Fastmail", "~$150/year", "~$300/year", "~$900/year"], ["Venmail Business", "$240/year", "$240/year", "$240/year"] ],
    sourceIds: ["google-workspace-pricing", "microsoft-365-pricing", "zoho-mail-pricing", "fastmail-pricing"] },
  { type: "checklist", title: "What to include in your budget", items: ["Per-mailbox monthly or annual fee", "Storage beyond the included allowance", "Migration time or professional setup fees", "Support tier if business-hours help is needed", "Domain registration and renewal", "Aliases and shared addresses if billed separately"] },
  { type: "steps", title: "Getting an accurate quote", items: [
    { title: "Count current and future mailboxes", text: "Include shared addresses and expect 12-month growth." },
    { title: "Get written quotes", text: "Ask each provider for a date-stamped quote for your exact team size." },
    { title: "Add hidden costs", text: "Include storage overages, migration labor and support tiers." },
    { title: "Compare over three years", text: "Short-term discounts can hide higher renewal pricing." },
  ] },
  { type: "callout", tone: "plain", title: "Venmail's honest fit", text: "Venmail's Business plan charges one flat team price — $20/month for up to 30 mailboxes, then $1/month per additional mailbox, less 10% per block of 50 additional mailboxes — rather than a fee for every seat, which keeps total cost predictable as a startup grows. Custom-domain activation requires a verified domain and a paid plan, and guided migration and DNS support are included in setup rather than sold as separate per-seat add-ons. Choose a lower-priced host when you are comfortable managing DNS, migration and support yourself." },
  { type: "paragraph", text: "Prices shown are indicative and based on publicly listed plans. Verify current pricing on official provider pages before signing, and record the date and plan names used in your comparison." },
]);
