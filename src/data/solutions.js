export const solutions = {
  agency: {
    slug: "agency",
    category: "For Agencies & Consultancies",
    headline: "Scale Without the Bill Shock",
    description:
      "Manage clients, run campaigns, and deliver results with Standard at $5/month for up to 5 users or Business at $20/month for 30 users, then $1/month per additional user, with 500 shared credits/month: up to 25,000 email recipients if used only for email; meeting use reduces this.",
    heroImage: "/solutions/agencies/section-1.png",
    accentColor: "blue",
    capabilities: [
      {
        icon: "users",
        title: "Multi-Client Management",
        description:
          "Manage all client accounts from one dashboard with separate workspaces and unified billing.",
      },
      {
        icon: "building",
        title: "White-Label Options",
        description:
          "Custom domains and branded booking pages for a seamless client experience.",
      },
      {
        icon: "chart",
        title: "Campaign Analytics",
        description:
          "Campaign reporting includes open and click estimates; privacy settings and automated activity affect results.",
      },
      {
        icon: "shield",
        title: "Enterprise Security",
        description:
          "Optional customer-provided storage; review processing requirements for sensitive clients.",
      },
    ],
    featureSectionTitle: "Why This Works for Agencies",
    featureSectionSubtitle:
      "VenMail gives agencies the tools to manage multiple clients efficiently while maintaining healthy margins with flat, predictable pricing.",
    featureImage: "/solutions/agencies/content-image-1.png",
    benefits: [
      "30 users included on Business; $1/month per additional user",
      "Business is $20/month for 30 users, then $1/month per additional user, and includes 500 shared credits/month: up to 25,000 email recipients if used only for email; meeting use reduces this",
      "Separate client workspaces",
      "Shared templates and assets",
      "Campaign automation tools",
      "Priority support available",
    ],
    pricingImage: "/solutions/agencies/content-image-2.png",
    pricingTitle: "Flat Pricing That Protects Margins",
    pricingDescription:
      "Standard costs $5/month for up to 5 users. Business is $20/month for 30 users, then $1/month per additional user, and includes 500 shared credits/month: up to 25,000 email recipients if used only for email; meeting use reduces this.",
    perSeatComparison: 650,
  },
  founders: {
    slug: "founders",
    category: "For Growth-Focused Founders",
    headline: "Your First 100 Customers",
    description:
      "No sales team? No problem. Send from a domain prospects trust, score campaigns before they land in spam, book meetings and follow up automatically, and get agreements signed — every step in one workspace.",
    heroImage: "/solutions/founder/section-1.png",
    heroImageAlt: "Founder at work",
    accentColor: "orange",
    capabilitiesTitle: "Everything a founder needs to send, sell and sign",
    capabilities: [
      {
        icon: "shield",
        title: "Know your domain rank",
        description:
          "See your domain reputation score and sending IP score before you send, so you can fix problems instead of discovering them in the spam folder.",
      },
      {
        icon: "lock",
        title: "DKIM, SPF & DMARC setup",
        description:
          "Venmail helps you set up DKIM, SPF and DMARC authentication for your domain, with guided DNS setup and migration support.",
      },
      {
        icon: "mail",
        title: "Spam scoring before you send",
        description:
          "Venmail scores your email for spam risk and flags content, formatting and link problems before sending, so campaigns start with a clean sheet.",
      },
      {
        icon: "calendar",
        title: "Scheduling & follow-ups",
        description:
          "Share booking links, manage calendars and join video calls from your inbox, with follow-up suggestions so no reply goes cold.",
      },
      {
        icon: "document",
        title: "Sign agreements with confidence",
        description:
          "Send agreements for easy electronic signing, track who has signed, and download completed documents — backed by a full cryptographic trace of the signing.",
      },
      {
        icon: "chart",
        title: "Campaigns & prospect follow-up",
        description:
          "Find prospects, run campaigns and track opens, clicks and replies to understand what works. Open signals are estimates affected by privacy settings.",
      },
    ],
    featureSectionTitle: "Send email your prospects actually see.",
    featureSectionSubtitle:
      "Domain scores, authentication setup and spam scoring protect your outreach; scheduling, follow-ups and signing turn replies into customers and closed agreements — so you can focus on building your product.",
    featureImage: "/campaign_composer.png",
    featureImageAlt: "Venmail campaign composer",
    benefits: [
      "Domain reputation and sending IP scores before you send",
      "Guided DKIM, SPF and DMARC setup",
      "Spam scoring on your email before sending",
      "Scheduling, booking links and follow-up suggestions",
      "Easy document signing with a cryptographic trace",
      "Campaigns, prospect discovery and reply tracking",
    ],
    playbook: {
      eyebrow: "The founder playbook",
      title: "From first send to signed agreement.",
      intro:
        "Five steps growth-focused founders run in Venmail — so outreach lands in the inbox, meetings get booked, and deals close on paper.",
      steps: [
        {
          title: "Know how your domain ranks",
          text: "Check your domain reputation score and sending IP score before your first campaign. If your domain is starting from zero — or from a damaged history — Venmail shows you where you stand instead of letting prospects find you in spam.",
          href: "/developers",
          action: "Check your domain signals",
        },
        {
          title: "Pass DKIM, SPF and DMARC",
          text: "Authentication is how mailbox providers verify you really own the domain you send from. Venmail helps you set up DKIM, SPF and DMARC, with guided DNS setup and migration support along the way.",
          href: "/migration",
          action: "Get guided DNS setup",
        },
        {
          title: "Score every email before you send",
          text: "Venmail scores your email for spam risk and flags duplicate text, formatting issues, broken links and other deliverability problems before sending — fix them first, then hit send with confidence.",
          href: "/tools/email-header-analyzer",
          action: "Analyze a message header",
        },
        {
          title: "Book the meeting, keep the follow-up",
          text: "Scheduling is built in: share booking links, manage calendars and join video calls from your inbox. Follow-up suggestions and campaign tracking keep conversations moving until a reply becomes a meeting — and a meeting becomes a customer.",
          href: "/product/booking",
          action: "Explore booking",
        },
        {
          title: "Close with a signed agreement",
          text: "Upload the agreement, place signature fields and send it for easy electronic signing — together or in sequence, for up to 10 signers. Track draft, pending and completed status, download the finished document, and rely on a full cryptographic trace of who signed what, and when.",
          href: "/product/documents-signatures",
          action: "Explore signing",
        },
      ],
      note: "Scores are estimates to guide setup and sending — recipient mailbox providers decide inbox placement. Custom-domain activation requires a verified domain and a paid plan.",
    },
    pricingImage: "/personal_booking.png",
    pricingImageAlt: "Venmail personal booking page",
    pricingTitle: "Choose a Plan for Your Team",
    pricingDescription:
      "Business domain email requires a paid plan. Standard costs $5/month for up to 5 users; Business costs $20/month for 30 users, then $1/month per additional user, and includes 500 shared credits/month: up to 25,000 email recipients if used only for email; meeting use reduces this. Managed plans currently use shared storage.",
    perSeatComparison: 360,
  },
  marketing: {
    slug: "marketing",
    category: "For Marketing Teams",
    headline: "Campaigns That Actually Convert",
    description:
      "Build, send, and measure email campaigns from the same inbox your team uses daily. No more switching between tools.",
    heroImage: "/solutions/marketing/section-1.png",
    accentColor: "purple",
    capabilities: [
      {
        icon: "mail",
        title: "Campaign Builder",
        description: "Design and send bulk campaigns with templates, personalization, and scheduling.",
      },
      {
        icon: "chart",
        title: "Advanced Analytics",
        description: "Review delivery signals and open and click estimates. Privacy settings and automated activity affect results.",
      },
      {
        icon: "users",
        title: "Contact Segmentation",
        description: "Organize contacts into groups for targeted, relevant campaigns.",
      },
      {
        icon: "shield",
        title: "Deliverability Tools",
        description: "SPF, DKIM and DMARC support domain authentication. Recipient filtering and sender reputation affect inbox placement.",
      },
    ],
    featureSectionTitle: "One Platform for All Your Email",
    featureSectionSubtitle:
      "Email campaigns, contacts and follow-up tools.",
    featureImage: "/campaign_composer.png",
    featureImageAlt: "Venmail campaign composer",
    benefits: [
      "Unified inbox and campaign tool",
      "Template library with AI assist",
      "Automated follow-up sequences",
      "Detailed open and click tracking",
      "Contact groups and segmentation",
      "Deliverability monitoring",
    ],
    pricingImage: "/sent_metrics.png",
    pricingImageAlt: "Venmail sent email analytics",
    pricingTitle: "Business is $20/month for 30 users, then $1/month per additional user, and includes 500 shared credits/month: up to 25,000 email recipients if used only for email; meeting use reduces this",
    pricingDescription:
      "Standard costs $5/month for up to 5 users. Business is $20/month for 30 users, then $1/month per additional user, and includes 500 shared credits/month: up to 25,000 email recipients if used only for email; meeting use reduces this.",
    perSeatComparison: 800,
  },
  healthcare: {
    slug: "healthcare",
    category: "For Healthcare Organizations",
    headline: "Email for healthcare teams",
    description:
      "Review mailbox storage, access controls, and service processing requirements before using email for patient communications.",
    heroImage: "/email-dashboard-preview.png",
    heroImageAlt: "Venmail inbox",
    accentColor: "cyan",
    capabilities: [
      {
        icon: "shield",
        title: "Storage and processing",
        description: "Business storage upgrades or customer-provided storage are arranged with Venmail. Review application processing and access requirements with our team.",
      },
      {
        icon: "lock",
        title: "Deployment review",
        description: "Discuss the controls and contractual requirements for your healthcare deployment.",
      },
      {
        icon: "users",
        title: "Team Management",
        description: "Business includes 30 users; additional users cost $1/month each. Review roles and access requirements with Venmail.",
      },
      {
        icon: "mail",
        title: "Secure Communication",
        description: "Server-processed email with storage options; review the access and audit requirements for your workflow.",
      },
    ],
    featureSectionTitle: "Healthcare communications",
    featureSectionSubtitle:
      "Review storage, processing, access and contractual requirements before handling sensitive patient data.",
    featureImage: "/screenshot-full.webp",
    featureImageAlt: "Venmail mail workspace on a laptop",
    benefits: [
      "Bring Your Own Storage (BYOS)",
      "Discuss data residency requirements",
      "30 users included on Business; $1/month per additional user",
      "Review audit requirements with Venmail",
      "Custom domain with full DNS control",
      "Discuss support terms with Venmail",
    ],
    pricingImage: "/sent_metrics.png",
    pricingImageAlt: "Venmail sent email analytics",
    pricingTitle: "Email for healthcare organizations",
    pricingDescription:
      "Review deployment requirements and plan pricing with Venmail.",
    perSeatComparison: 1200,
  },
  legal: {
    slug: "legal",
    category: "For Law Firms & Legal Teams",
    headline: "Email for legal teams",
    description:
      "Review storage, application processing, and access requirements for privileged communications. Managed plans use shared storage; Business storage upgrades or customer-provided storage are arranged with Venmail.",
    heroImage: "/docs-editor.png",
    heroImageAlt: "Venmail document editor",
    accentColor: "indigo",
    capabilities: [
      {
        icon: "shield",
        title: "Storage and processing",
        description: "Discuss Business storage upgrades or customer-provided storage with Venmail. Confirm processing locations and access before handling privileged content.",
      },
      {
        icon: "lock",
        title: "Processing requirements",
        description: "Review where privileged communications are stored, processed, and accessed before choosing your deployment.",
      },
      {
        icon: "document",
        title: "Document Handling",
        description: "AI-powered document intelligence for contracts, NDAs, and legal briefs.",
      },
      {
        icon: "users",
        title: "Firm-Wide Access",
        description: "Business includes 30 users; additional users cost $1/month each.",
      },
    ],
    featureSectionTitle: "Built for Legal Workflows",
    featureSectionSubtitle:
      "Review storage, processing, access and contractual requirements before handling privileged communications.",
    featureImage: "/new_docs.png",
    featureImageAlt: "Venmail document workspace",
    benefits: [
      "Bring Your Own Storage (BYOS)",
      "Review storage and processing jurisdiction",
      "30 users included on Business; $1/month per additional user",
      "Document approval workflows",
      "Electronic signature support",
      "Discuss support arrangements",
    ],
    pricingImage: "/email-dashboard-preview.png",
    pricingImageAlt: "Venmail inbox",
    pricingTitle: "Predictable Costs for Growing Firms",
    pricingDescription:
      "Standard costs $5/month for up to 5 users. Business is $20/month for 30 users, then $1/month per additional user, and includes 500 shared credits/month: up to 25,000 email recipients if used only for email; meeting use reduces this.",
    perSeatComparison: 900,
  },
  finance: {
    slug: "finance",
    category: "For Financial Services",
    headline: "Email for financial services",
    description:
      "Review deployment controls, processing locations and contractual requirements for financial data.",
    heroImage: "/sent_metrics.png",
    heroImageAlt: "Venmail sent email analytics",
    accentColor: "emerald",
    capabilities: [
      {
        icon: "shield",
        title: "Regulatory requirements",
        description: "Review your financial data requirements and the controls available for your deployment.",
      },
      {
        icon: "lock",
        title: "Storage and processing",
        description: "Business storage upgrades or customer-provided storage are arranged with Venmail. Confirm all processing locations for your financial data requirements.",
      },
      {
        icon: "chart",
        title: "Audit requirements",
        description: "Discuss available audit capabilities and retention requirements with Venmail.",
      },
      {
        icon: "users",
        title: "Team Controls",
        description: "Review roles and access requirements for your organization.",
      },
    ],
    featureSectionTitle: "Financial services communications",
    featureSectionSubtitle:
      "Review your organization’s controls and contractual requirements before handling financial data.",
    featureImage: "/email-dashboard-preview.png",
    featureImageAlt: "Venmail inbox",
    benefits: [
      "Bring Your Own Storage (BYOS)",
      "Review storage and processing locations",
      "30 users included on Business; $1/month per additional user",
      "Discuss audit requirements",
      "Custom domain configuration",
      "Discuss support and service terms",
    ],
    pricingImage: "/screenshot-full.webp",
    pricingImageAlt: "Venmail mail workspace on a laptop",
    pricingTitle: "Enterprise Requirements, Business Pricing",
    pricingDescription:
      "Standard costs $5/month for up to 5 users. Business is $20/month for 30 users, then $1/month per additional user, and includes 500 shared credits/month: up to 25,000 email recipients if used only for email; meeting use reduces this.",
    perSeatComparison: 1000,
  },
  education: {
    slug: "education",
    category: "For Schools & Universities",
    headline: "Email for education teams",
    description:
      "Review storage, processing and access requirements before handling student data.",
    heroImage: "/email-dashboard-preview.png",
    heroImageAlt: "Venmail inbox",
    accentColor: "amber",
    capabilities: [
      {
        icon: "shield",
        title: "Student Data Control",
        description: "Managed plans use shared storage. Business storage upgrades or customer-provided storage are arranged with Venmail; review service processing for student data.",
      },
      {
        icon: "users",
        title: "Team accounts",
        description: "Business includes 30 users; additional users cost $1/month each.",
      },
      {
        icon: "mail",
        title: "Institutional Email",
        description: "Custom domains with full DNS control for your school's identity.",
      },
      {
        icon: "lock",
        title: "Student data requirements",
        description: "Discuss applicable student privacy requirements and deployment controls.",
      },
    ],
    featureSectionTitle: "Why Schools Choose Venmail",
    featureSectionSubtitle:
      "Business includes 30 users for $20/month, then $1/month per additional user, with 200 GB pooled storage included.",
    featureImage: "/new_docs.png",
    featureImageAlt: "Venmail document workspace",
    benefits: [
      "30 users included on Business; $1/month per additional user",
      "Business: 30 users included; $1/month per additional user",
      "Bring Your Own Storage",
      "Custom domain with full DNS",
      "Review student data processing requirements",
      "Personal accounts use venia.cloud",
    ],
    pricingImage: "/screenshot-full.webp",
    pricingImageAlt: "Venmail mail workspace on a laptop",
    pricingTitle: "Email for Every Student Without Breaking the Budget",
    pricingDescription:
      "Discuss institutional email and deployment requirements with Venmail.",
    perSeatComparison: 3000,
  },
  hr: {
    slug: "hr",
    category: "For HR Departments",
    headline: "Recruitment & Team Communication",
    description:
      "Manage candidate outreach, onboarding emails, and internal communication with Business, which includes 30 users for $20/month, then $1/month per additional user.",
    heroImage: "/personal_booking.png",
    heroImageAlt: "Venmail personal booking page",
    accentColor: "rose",
    capabilities: [
      {
        icon: "users",
        title: "Candidate Outreach",
        description: "Send personalized recruitment campaigns with AI-assisted templates.",
      },
      {
        icon: "mail",
        title: "Onboarding Sequences",
        description: "Automated email sequences for new hire onboarding and orientation.",
      },
      {
        icon: "calendar",
        title: "Interview Scheduling",
        description: "Booking links and calendar integration for seamless interview management.",
      },
      {
        icon: "chart",
        title: "Communication Analytics",
        description: "Track engagement with internal communications and recruitment campaigns.",
      },
    ],
    featureSectionTitle: "Streamline HR Communications",
    featureSectionSubtitle:
      "Business includes 30 users for $20/month, then $1/month per additional user.",
    featureImage: "/campaign_composer.png",
    featureImageAlt: "Venmail campaign composer",
    benefits: [
      "30 users included on Business; $1/month per additional user",
      "Automated onboarding sequences",
      "Candidate outreach campaigns",
      "Interview scheduling built in",
      "Template library for HR comms",
      "Business: $20/month for 30 users, then $1/month per additional user",
    ],
    pricingImage: "/email-dashboard-preview.png",
    pricingImageAlt: "Venmail inbox",
    pricingTitle: "Growing Teams Shouldn't Mean Growing Email Bills",
    pricingDescription:
      "Standard costs $5/month for up to 5 users. Business costs $20/month for 30 users, then $1/month per additional user, and includes 500 shared credits/month: up to 25,000 email recipients if used only for email; meeting use reduces this.",
    perSeatComparison: 600,
  },
  nonprofit: {
    slug: "nonprofit",
    category: "For Nonprofits & NGOs",
    headline: "Mission-First Email Infrastructure",
    description:
      "Standard costs $5/month for up to 5 users. Business includes 30 users for $20/month, then $1/month per additional user, with 500 shared credits/month: up to 25,000 email recipients if used only for email; meeting use reduces this.",
    heroImage: "/campaign_composer.png",
    heroImageAlt: "Venmail campaign composer",
    accentColor: "lime",
    capabilities: [
      {
        icon: "users",
        title: "Team accounts",
        description: "Business includes 30 users; additional users cost $1/month each.",
      },
      {
        icon: "mail",
        title: "Donor Campaigns",
        description: "Send donor outreach, newsletters, and impact reports with campaign tools.",
      },
      {
        icon: "shield",
        title: "Data Stewardship",
        description: "Review storage, processing and access requirements for donor and beneficiary data.",
      },
      {
        icon: "chart",
        title: "Impact Reporting",
        description: "Track communication effectiveness to demonstrate program impact.",
      },
    ],
    featureSectionTitle: "More Budget for Programs, Less for Email",
    featureSectionSubtitle:
      "Nonprofits shouldn't have to choose between giving staff email and funding programs. Venmail makes that choice unnecessary.",
    featureImage: "/sent_metrics.png",
    featureImageAlt: "Venmail sent email analytics",
    benefits: [
      "Personal accounts use venia.cloud",
      "30 users included on Business; $1/month per additional user",
      "Donor communication campaigns",
      "Template library included",
      "Business: 30 users included; $1/month per additional user",
      "Review processing requirements for sensitive information",
    ],
    pricingImage: "/email-dashboard-preview.png",
    pricingImageAlt: "Venmail inbox",
    pricingTitle: "Professional Email at Nonprofit-Friendly Pricing",
    pricingDescription:
      "Standard costs $5/month for up to 5 users; Business costs $20/month for 30 users, then $1/month per additional user, and includes 500 shared credits/month: up to 25,000 email recipients if used only for email; meeting use reduces this.",
    perSeatComparison: 300,
  },
  deliverability: {
    slug: "deliverability",
    category: "Email Deliverability",
    headline: "Every Email Deserves to Arrive",
    description:
      "Domain authentication, incoming filtering and tools for diagnosing email delivery.",
    heroImage: "/validator.png",
    heroImageAlt: "Venmail email content validator",
    accentColor: "teal",
    capabilities: [
      {
        icon: "shield",
        title: "DNS Authentication",
        description: "Configure SPF, DKIM and DMARC for your sending domain.",
      },
      {
        icon: "mail",
        title: "Inbox Placement",
        description: "Sending checks can identify common risks. Recipient systems and sender reputation determine inbox placement.",
      },
      {
        icon: "chart",
        title: "Deliverability Analytics",
        description: "Review delivery signals and bounce information where available.",
      },
      {
        icon: "lock",
        title: "Threat Protection",
        description: "AI spam detection and phishing protection at the infrastructure layer.",
      },
    ],
    featureSectionTitle: "Deliverability Built Into the Infrastructure",
    featureSectionSubtitle:
      "Most email platforms treat deliverability as an add-on. Venmail builds it into the foundation.",
    featureImage: "/sent_metrics.png",
    featureImageAlt: "Venmail sent email analytics",
    benefits: [
      "SPF, DKIM and DMARC guidance",
      "AI spam detection",
      "Phishing protection",
      "Bounce rate monitoring",
      "Delivery signals",
      "Review sender reputation",
    ],
    pricingImage: "/email-dashboard-preview.png",
    pricingImageAlt: "Venmail inbox",
    pricingTitle: "Deliverability Shouldn't Be an Add-On",
    pricingDescription:
      "With Venmail, email authentication and deliverability tools come standard — not as a premium upsell.",
    perSeatComparison: 500,
  },
  freelancers: {
    slug: "freelancers",
    category: "For Freelancers",
    headline: "Professional Email Without the Overhead",
    description:
      "Get a professional email address, AI writing assistance, and client management — without paying enterprise prices for one person.",
    heroImage: "/solutions/freelancers/section-1.png",
    accentColor: "sky",
    capabilities: [
      {
        icon: "mail",
        title: "AI Email Assistant",
        description: "Keep client communication organized with templates and follow-ups.",
      },
      {
        icon: "users",
        title: "Client Management",
        description: "Keep track of client contacts, conversations, and follow-ups.",
      },
      {
        icon: "calendar",
        title: "Booking Links",
        description: "Share your availability with booking links — no extra tool needed.",
      },
      {
        icon: "chart",
        title: "Email Tracking",
        description: "Review estimated opens and prepare follow-ups. Privacy settings and automated activity can affect the count.",
      },
    ],
    featureSectionTitle: "Your Professional Email Hub",
    featureSectionSubtitle:
      "Freelancers need professional email, scheduling, and client management — but shouldn't pay for enterprise features they don't use.",
    featureImage: "/email-dashboard-preview.png",
    featureImageAlt: "Venmail inbox",
    benefits: [
      "Paid plans for business domains",
      "Custom domain support",
      "AI email composition",
      "Booking links included",
      "Email tracking and analytics",
      "Template library",
    ],
    pricingImage: "/personal_booking.png",
    pricingImageAlt: "Venmail personal booking page",
    pricingTitle: "Plans for Your Workspace",
    pricingDescription:
      "Use a free venia.cloud personal account, or choose a paid plan for your business domain.",
    perSeatComparison: 200,
  },
};

export function getAllSolutionSlugs() {
  return Object.keys(solutions);
}

export function getSolution(slug) {
  return solutions[slug] || null;
}
