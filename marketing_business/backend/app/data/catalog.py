from typing import Any, Dict, List

SERVICES: List[Dict[str, Any]] = [
    {
        "id": "paid-ads",
        "title": "Paid Search & Social Ads",
        "eyebrow": "Acquisition",
        "summary": "Structured Google Search, Meta, and retargeting campaigns built around real cost-per-lead targets rather than vanity impressions.",
        "deliverables": [
            "Campaign architecture & keyword/audience research",
            "Ad copy, creative testing & weekly bid optimization",
            "Server-side conversion tracking (GA4, Meta CAPI, Google Ads)",
        ],
    },
    {
        "id": "websites",
        "title": "High-Converting Websites",
        "eyebrow": "Web Engineering",
        "summary": "Fast, custom-coded marketing sites and landing pages engineered with React and modern web standards—no bloated page builders.",
        "deliverables": [
            "Mobile-first UI design & clean copy hierarchy",
            "Sub-second load times & technical SEO foundation",
            "Custom lead forms, booking flows & CRM integrations",
        ],
    },
    {
        "id": "analytics",
        "title": "Analytics & Attribution",
        "eyebrow": "Data & BI",
        "summary": "Clear, decision-ready reporting dashboards that connect ad spend directly to qualified inquiries, bookings, and revenue.",
        "deliverables": [
            "Custom KPI dashboards & automated weekly digests",
            "UTM governance, call tracking & form attribution",
            "Funnel drop-off analysis & landing page A/B testing",
        ],
    },
    {
        "id": "bilingual",
        "title": "Bilingual Marketing (EN / ES)",
        "eyebrow": "Market Reach",
        "summary": "Native English and Spanish campaigns and landing pages—not awkward literal translations—to reach high-growth bilingual audiences.",
        "deliverables": [
            "Culturally fluent Spanish & English ad creative",
            "Dedicated localized landing pages & lead routing",
            "Regional positioning for Texas & cross-border markets",
        ],
    },
    {
        "id": "automation",
        "title": "Lead & AI Automation",
        "eyebrow": "Operations",
        "summary": "Practical backend workflows that follow up with leads in minutes, qualify inquiries automatically, and cut manual busywork.",
        "deliverables": [
            "Instant SMS/email lead responses & calendar routing",
            "CRM pipeline sync (HubSpot, Airtable, Sheets, custom APIs)",
            "AI-assisted intake triage & response drafting",
        ],
    },
    {
        "id": "local-seo",
        "title": "Local SEO & Conversion Audits",
        "eyebrow": "Organic Growth",
        "summary": "Strengthen your search visibility and fix leaky landing pages before scaling ad spend so every click works harder.",
        "deliverables": [
            "Google Business Profile & local citation optimization",
            "Core Web Vitals & technical on-page SEO fixes",
            "Actionable 30-day conversion improvement roadmap",
        ],
    },
]

PRICING_TIERS: List[Dict[str, Any]] = [
    {
        "id": "foundation",
        "name": "Foundation",
        "tagline": "For local businesses and solo founders establishing a credible web presence and first paid channel.",
        "monthly_price": 1250,
        "quarterly_monthly_price": 1060,
        "recommended": False,
        "badge": "Best for getting started",
        "ad_spend_cap": "Up to $2,500 / mo managed ad spend",
        "turnaround": "Launch in ~2 weeks",
        "cta_label": "Start with Foundation",
        "features": [
            "Custom 5-page responsive website or high-converting landing page",
            "1 paid ad channel managed (Google Search or Meta Ads)",
            "GA4, conversion pixel & lead form tracking setup",
            "Google Business Profile & foundational local SEO",
            "Monthly plain-English performance report & 30-min review",
            "Full ownership of your website code, domain & ad accounts",
        ],
    },
    {
        "id": "growth",
        "name": "Growth",
        "tagline": "For growing service businesses ready for consistent lead flow, dual-channel ads, and live reporting.",
        "monthly_price": 2600,
        "quarterly_monthly_price": 2210,
        "recommended": True,
        "badge": "Most Popular",
        "ad_spend_cap": "Up to $8,000 / mo managed ad spend",
        "turnaround": "Priority 10-day kickoff",
        "cta_label": "Choose Growth",
        "features": [
            "Everything in Foundation, plus ongoing CRO landing page builds",
            "Dual-channel campaign management (Google Search + Meta Ads)",
            "Bilingual English & Spanish ad copy and landing page variants",
            "Live custom performance dashboard connecting spend to leads",
            "Automated lead capture, CRM sync & instant email/SMS follow-up",
            "Bi-weekly strategy & optimization calls directly with German",
        ],
    },
    {
        "id": "scale",
        "name": "Scale Partner",
        "tagline": "For multi-location or scaling teams needing custom web engineering, omnichannel ads, and AI automation.",
        "monthly_price": 4800,
        "quarterly_monthly_price": 4080,
        "recommended": False,
        "badge": "Full-Stack Partner",
        "ad_spend_cap": "Up to $25,000 / mo managed ad spend",
        "turnaround": "Weekly sprint cadence",
        "cta_label": "Partner at Scale",
        "features": [
            "Everything in Growth, plus custom React / FastAPI / Shopify engineering",
            "Omnichannel paid media (Google, Meta, LinkedIn, or YouTube)",
            "Custom executive BI reporting & SQL/API data consolidation",
            "AI-assisted lead qualification & internal workflow automation",
            "Dedicated conversion testing & multi-market campaign expansion",
            "Weekly advisory calls & priority Slack / direct access",
        ],
    },
]

ONE_TIME_PACKAGES: List[Dict[str, Any]] = [
    {
        "id": "website-build",
        "name": "Custom Website Build",
        "price": "$2,400",
        "timeline": "2–3 weeks",
        "description": "Strategy, responsive design, custom code, technical SEO, and analytics setup—no ongoing retainer required.",
    },
    {
        "id": "ads-audit",
        "name": "Ads & Tracking Audit",
        "price": "$650",
        "timeline": "5 business days",
        "description": "Deep audit of your Google/Meta accounts, wasted spend, conversion tracking gaps, and landing page friction.",
    },
    {
        "id": "bilingual-pack",
        "name": "Bilingual Launch Pack",
        "price": "$950",
        "timeline": "1 week",
        "description": "Native Spanish & English landing page adaptation plus localized ad copy sets ready to launch.",
    },
]

PROCESS_STEPS: List[Dict[str, Any]] = [
    {
        "step": "01",
        "title": "Audit & Baseline",
        "description": "We review your current site, offer, unit economics, and search/social demand to pinpoint the fastest path to qualified leads.",
    },
    {
        "step": "02",
        "title": "Build & Instrument",
        "description": "Before spending a dollar on traffic, we ship fast landing pages and verify every form submit, call, and booking event in analytics.",
    },
    {
        "step": "03",
        "title": "Launch & Refine",
        "description": "Campaigns go live with tight keyword and audience controls. Each week we cut underperforming spend and double down on winners.",
    },
    {
        "step": "04",
        "title": "Report & Compound",
        "description": "You get clear reporting tied to actual business outcomes—no jargon—while we automate follow-ups and test new growth levers.",
    },
]

FOUNDER_PROFILE: Dict[str, Any] = {
    "brand_name": "Parra Digital",
    "founder_name": "German Parra",
    "founder_title": "Founder · Engineer & Growth Strategist",
    "location": "Austin, Texas",
    "languages": "English & Spanish (Bilingual)",
    "email": "germanparra321@gmail.com",
    "phone": "+1 (520) 313-8639",
    "phone_href": "tel:+15203138639",
    "github_url": "https://github.com/germanparra0202",
    "linkedin_url": "https://www.linkedin.com/in/germanparra02/",
    "headshot_url": "/assets/headshot.jpg",
    "headline": "Built by an enterprise systems engineer—not a template agency.",
    "bio_paragraphs": [
        "I founded Parra Digital to give small and mid-sized businesses the same engineering rigor, clean data infrastructure, and clear accountability normally reserved for enterprise teams.",
        "By day, I have spent 4+ years at Visa—first as an L5 Data Analyst building executive BI dashboards and full-stack automation platforms for SVP and CTO leadership, and now as an M&A Technology Integration Engineer leading technical due diligence, cloud architecture, and GenAI automation.",
        "Before Visa, I studied Computer Science at the University of Notre Dame (with a minor in Engineering Corporate Practice), shipped production web and Shopify workflows at Ombre, and built internal full-stack tools at IBM. Combined with native fluency in English and Spanish, I help businesses build websites that actually convert and ad campaigns backed by real numbers.",
    ],
    "credentials": [
        {"label": "Enterprise Systems", "value": "Visa (M&A Integration & L5 Analytics)"},
        {"label": "Education", "value": "B.S. Computer Science, Univ. of Notre Dame"},
        {"label": "Engineering Roots", "value": "IBM · Ombre (Shopify) · Bloomberg Fellow"},
        {"label": "Markets & Languages", "value": "Austin, TX · Fluent English & Spanish"},
    ],
    "testimonials": [
        {
            "quote": "He took the lead on building our company website entirely from scratch, handling everything from design and frontend development to backend implementation and deployment, delivering a polished, fully functional site that our startup still relies on today.",
            "name": "Pedro Alcaraz",
            "role": "PhD in Optical Physics · Startup Founder",
        },
        {
            "quote": "German consistently demonstrates strong technical expertise, ownership, and attention to detail. He designed robust schemas, optimized APIs, and delivered clean, maintainable systems that significantly improved responsiveness.",
            "name": "Domenico Meconi",
            "role": "Software Engineer, Apple",
        },
        {
            "quote": "One of the strongest engineers I've collaborated with. He approaches every project with real ownership, makes thoughtful decisions that hold up as scope grows, and communicates clearly throughout.",
            "name": "Zachary Chua",
            "role": "Software Engineer, Amazon",
        },
    ],
}

FAQS: List[Dict[str, str]] = [
    {
        "question": "Is ad spend included in the monthly tier prices?",
        "answer": "No—your ad budget goes directly to Google or Meta through your own ad account. That keeps pricing transparent with zero hidden media markups.",
    },
    {
        "question": "Do I own my website, domain, and ad accounts?",
        "answer": "100%. Every website, analytics property, and ad account is set up under your business ownership from day one. If we ever part ways, you keep everything.",
    },
    {
        "question": "Are there long-term contracts?",
        "answer": "Monthly plans run month-to-month with 30 days' notice. Quarterly billing is available at a 15% discount for teams ready to commit to a 90-day growth sprint.",
    },
    {
        "question": "Can you run campaigns in both English and Spanish?",
        "answer": "Yes. I am natively bilingual in English and Spanish and write natural, culturally grounded copy and landing pages for both audiences—especially valuable across Texas and the Southwest.",
    },
    {
        "question": "How quickly can we get a new website or campaign live?",
        "answer": "Most Foundation websites and initial tracking setups launch within two weeks. Paid ad campaigns typically go live within 7 to 10 days after kickoff and tracking verification.",
    },
]
