from typing import Any, Dict, List

SERVICES: List[Dict[str, Any]] = [
    {
        "id": "websites",
        "title": "High-Converting Websites",
        "eyebrow": "Web Engineering",
        "summary": "Fast, custom-coded React sites engineered to turn visitors into booked calls—no bloated templates.",
        "deliverables": [
            "Mobile-first design & clear offer hierarchy",
            "Sub-second speed & technical SEO foundation",
            "Lead forms, booking flows & CRM hookups",
        ],
    },
    {
        "id": "paid-ads",
        "title": "Google & Meta Ads",
        "eyebrow": "Paid Acquisition",
        "summary": "Targeted search, social, and retargeting campaigns optimized around real cost-per-lead.",
        "deliverables": [
            "Keyword, audience & competitor research",
            "Ad copy, creative tests & weekly bid tuning",
            "Server-side conversion tracking (GA4 & CAPI)",
        ],
    },
    {
        "id": "analytics",
        "title": "Tracking & Dashboards",
        "eyebrow": "Data & Attribution",
        "summary": "Clean reporting that ties every ad dollar directly to form leads, phone calls, and revenue.",
        "deliverables": [
            "Live KPI dashboard & weekly summaries",
            "UTM governance, call & form attribution",
            "Funnel drop-off fixes & landing page A/B tests",
        ],
    },
    {
        "id": "bilingual",
        "title": "Bilingual Growth (EN / ES)",
        "eyebrow": "Cross-Border Reach",
        "summary": "Native English and Spanish ads and landing pages—never stiff literal translations.",
        "deliverables": [
            "Culturally fluent EN & ES ad creative",
            "Dedicated localized pages & lead routing",
            "Texas, Monterrey & cross-border positioning",
        ],
    },
    {
        "id": "automation",
        "title": "Lead & AI Automation",
        "eyebrow": "Operations",
        "summary": "Instant follow-up workflows that respond to new leads in minutes and cut manual admin work.",
        "deliverables": [
            "Instant SMS/email replies & calendar routing",
            "CRM sync (HubSpot, Airtable, Sheets, APIs)",
            "AI-assisted lead triage & response drafts",
        ],
    },
    {
        "id": "local-seo",
        "title": "Local SEO & Audits",
        "eyebrow": "Organic & CRO",
        "summary": "Improve local map rankings and plug leaky pages before scaling your paid ad budget.",
        "deliverables": [
            "Google Business Profile & local citations",
            "Core Web Vitals & on-page technical SEO",
            "Prioritized 30-day conversion roadmap",
        ],
    },
]

PRICING_TIERS: List[Dict[str, Any]] = [
    {
        "id": "foundation",
        "name": "Foundation",
        "tagline": "Launch a credible custom site and your first profitable ad channel.",
        "monthly_price": 1250,
        "quarterly_monthly_price": 1060,
        "mxn_monthly_price": 10000,
        "mxn_quarterly_monthly_price": 8500,
        "recommended": False,
        "badge": "Best for getting started",
        "ad_spend_cap": "Up to $2,500 / mo managed ad spend",
        "mxn_ad_spend_cap": "Up to $20,000 MXN / mo managed ad spend",
        "turnaround": "Launch in ~2 weeks",
        "cta_label": "Start with Foundation",
        "features": [
            "Custom 5-page responsive site or landing page",
            "1 managed ad channel (Google Search or Meta)",
            "GA4, conversion pixel & lead form tracking",
            "Google Business Profile & local SEO setup",
            "Monthly plain-English report & 30-min review",
            "100% ownership of code, domain & ad accounts",
        ],
    },
    {
        "id": "growth",
        "name": "Growth",
        "tagline": "Consistent lead flow with dual-channel ads, bilingual pages, and live tracking.",
        "monthly_price": 2600,
        "quarterly_monthly_price": 2210,
        "mxn_monthly_price": 20800,
        "mxn_quarterly_monthly_price": 17680,
        "recommended": True,
        "badge": "Most Popular",
        "ad_spend_cap": "Up to $8,000 / mo managed ad spend",
        "mxn_ad_spend_cap": "Up to $64,000 MXN / mo managed ad spend",
        "turnaround": "Priority 10-day kickoff",
        "cta_label": "Choose Growth",
        "features": [
            "Everything in Foundation + ongoing CRO landing pages",
            "Dual-channel ads (Google Search + Meta Ads)",
            "Native English & Spanish ad copy and pages",
            "Live custom dashboard tying spend to leads",
            "Automated CRM sync & instant email/SMS follow-up",
            "Bi-weekly optimization calls directly with German",
        ],
    },
    {
        "id": "scale",
        "name": "Scale Partner",
        "tagline": "Full-stack engineering, omnichannel media, and AI automation for scaling teams.",
        "monthly_price": 4800,
        "quarterly_monthly_price": 4080,
        "mxn_monthly_price": 38400,
        "mxn_quarterly_monthly_price": 32640,
        "recommended": False,
        "badge": "Full-Stack Partner",
        "ad_spend_cap": "Up to $25,000 / mo managed ad spend",
        "mxn_ad_spend_cap": "Up to $200,000 MXN / mo managed ad spend",
        "turnaround": "Weekly sprint cadence",
        "cta_label": "Partner at Scale",
        "features": [
            "Everything in Growth + custom React / FastAPI / Shopify dev",
            "Omnichannel paid media (Google, Meta, LinkedIn, YouTube)",
            "Executive BI dashboards & SQL/API data pipelines",
            "AI lead qualification & internal workflow automation",
            "Dedicated conversion testing & multi-market expansion",
            "Weekly advisory calls & priority direct Slack access",
        ],
    },
]

ONE_TIME_PACKAGES: List[Dict[str, Any]] = [
    {
        "id": "website-build",
        "name": "Custom Website Build",
        "price": "$2,400",
        "mxn_price": "$19,200 MXN",
        "timeline": "2–3 weeks",
        "description": "Custom design, React code, technical SEO, and analytics setup—no monthly retainer required.",
    },
    {
        "id": "ads-audit",
        "name": "Ads & Tracking Audit",
        "price": "$650",
        "mxn_price": "$5,200 MXN",
        "timeline": "5 business days",
        "description": "Deep audit of Google/Meta accounts, wasted spend, broken conversion tracking, and page friction.",
    },
    {
        "id": "bilingual-pack",
        "name": "Bilingual Launch Pack",
        "price": "$950",
        "mxn_price": "$7,600 MXN",
        "timeline": "1 week",
        "description": "Native Spanish & English landing page adaptation plus localized ad copy sets ready to launch.",
    },
]

PROCESS_STEPS: List[Dict[str, Any]] = [
    {
        "step": "01",
        "title": "Audit & Baseline",
        "description": "We review your site, offer, and search demand to pinpoint the fastest path to qualified leads.",
    },
    {
        "step": "02",
        "title": "Build & Instrument",
        "description": "We launch fast pages and verify every form, call, and booking event before spending on ads.",
    },
    {
        "step": "03",
        "title": "Launch & Refine",
        "description": "Campaigns go live with tight targeting; weekly tuning cuts waste and scales winning keywords.",
    },
    {
        "step": "04",
        "title": "Report & Compound",
        "description": "Clear reporting tied to real business outcomes while we automate follow-ups and test new levers.",
    },
]

FOUNDER_PROFILE: Dict[str, Any] = {
    "brand_name": "Parra Digital",
    "founder_name": "German Parra",
    "founder_title": "Founder · Engineer & Growth Strategist",
    "location": "Austin, Texas & Monterrey, Mexico",
    "languages": "English & Spanish (Bilingual)",
    "email": "germanparra321@gmail.com",
    "phone": "+1 (520) 313-8639",
    "phone_href": "tel:+15203138639",
    "github_url": "https://github.com/germanparra0202",
    "linkedin_url": "https://www.linkedin.com/in/germanparra02/",
    "headshot_url": "/assets/headshot.jpg",
    "headline": "Built by an enterprise systems engineer—not a template agency.",
    "bio_paragraphs": [
        "I founded Parra Digital to give small and mid-sized businesses the engineering rigor, clean tracking, and transparent reporting normally reserved for enterprise teams. You work directly with me—no junior handoffs or bloated retainers.",
        "Over 4+ years at Visa (L5 Data Analytics and M&A Technology Integration), plus engineering roles at IBM and Ombre after studying Computer Science at Notre Dame, I have built executive BI dashboards, production web apps, and GenAI automation. Pair that with native fluency in English and Spanish across Austin and Monterrey, and you get sites that convert and ad spend backed by real numbers.",
    ],
    "credentials": [
        {"label": "Enterprise Systems", "value": "Visa (M&A Integration & L5 Analytics)"},
        {"label": "Education", "value": "B.S. Computer Science, Univ. of Notre Dame"},
        {"label": "Engineering Roots", "value": "IBM · Ombre (Shopify) · Bloomberg Fellow"},
        {"label": "Markets & Languages", "value": "Austin, TX & Monterrey, MX · Fluent English & Spanish"},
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
        "answer": "No—your ad budget goes directly to Google or Meta through your own ad account, with zero hidden media markups.",
    },
    {
        "question": "Do I own my website, domain, and ad accounts?",
        "answer": "100%. Every website, analytics property, and ad account is set up under your business from day one. You keep everything.",
    },
    {
        "question": "Are there long-term contracts?",
        "answer": "Monthly plans are month-to-month with 30 days' notice. Quarterly billing saves 15% for teams ready for a 90-day growth sprint.",
    },
    {
        "question": "Can you run campaigns in both English and Spanish?",
        "answer": "Yes. I am natively bilingual and write natural, culturally grounded copy and landing pages for Texas, Monterrey, and cross-border markets.",
    },
    {
        "question": "How quickly can we launch?",
        "answer": "Foundation sites and tracking typically launch in ~2 weeks. Paid ad campaigns go live within 7–10 days after kickoff.",
    },
]

SERVICES_ES: List[Dict[str, Any]] = [
    {
        "id": "websites",
        "title": "Sitios Web de Alta Conversión",
        "eyebrow": "Ingeniería Web",
        "summary": "Sitios rápidos hechos a medida en React para convertir visitas en citas—sin plantillas pesadas.",
        "deliverables": [
            "Diseño mobile-first y mensaje claro",
            "Carga ultrarrápida y base de SEO técnico",
            "Formularios, reservas e integración CRM",
        ],
    },
    {
        "id": "paid-ads",
        "title": "Publicidad en Google y Meta",
        "eyebrow": "Adquisición Paga",
        "summary": "Campañas en buscadores, redes y retargeting optimizadas por costo real por prospecto.",
        "deliverables": [
            "Investigación de palabras clave y audiencias",
            "Anuncios, pruebas creativas y ajuste semanal",
            "Medición server-side (GA4, Meta CAPI, Ads)",
        ],
    },
    {
        "id": "analytics",
        "title": "Medición y Tableros",
        "eyebrow": "Datos y Atribución",
        "summary": "Reportes claros que conectan cada peso invertido con formularios, llamadas e ingresos.",
        "deliverables": [
            "Tablero de KPIs en vivo y resumen semanal",
            "Control de UTMs, llamadas y formularios",
            "Análisis de embudo y pruebas A/B",
        ],
    },
    {
        "id": "bilingual",
        "title": "Crecimiento Bilingüe (EN / ES)",
        "eyebrow": "Alcance Transfronterizo",
        "summary": "Anuncios y páginas nativas en inglés y español—nunca traducciones literales forzadas.",
        "deliverables": [
            "Anuncios culturalmente naturales en EN y ES",
            "Landing pages localizadas y rutas de leads",
            "Posicionamiento en Texas, Monterrey y EE. UU.",
        ],
    },
    {
        "id": "automation",
        "title": "Automatización de Leads e IA",
        "eyebrow": "Operaciones",
        "summary": "Flujos automáticos que responden a cada prospecto en minutos y eliminan trabajo manual.",
        "deliverables": [
            "Respuesta inmediata por SMS/correo y agenda",
            "Sincronización CRM (HubSpot, Airtable, APIs)",
            "Clasificación inicial asistida por IA",
        ],
    },
    {
        "id": "local-seo",
        "title": "SEO Local y Auditorías",
        "eyebrow": "Orgánico y CRO",
        "summary": "Mejora tu visibilidad en Google Maps y corrige fugas en tu sitio antes de escalar la pauta.",
        "deliverables": [
            "Google Business Profile y directorios locales",
            "Core Web Vitals y SEO técnico on-page",
            "Plan priorizado de conversión a 30 días",
        ],
    },
]

PRICING_TIERS_ES: List[Dict[str, Any]] = [
    {
        "id": "foundation",
        "name": "Base",
        "tagline": "Lanza un sitio profesional a medida y tu primer canal rentable de anuncios.",
        "monthly_price": 1250,
        "quarterly_monthly_price": 1060,
        "mxn_monthly_price": 10000,
        "mxn_quarterly_monthly_price": 8500,
        "recommended": False,
        "badge": "Ideal para comenzar",
        "ad_spend_cap": "Hasta $2,500 / mes en inversión publicitaria gestionada",
        "mxn_ad_spend_cap": "Hasta $20,000 MXN / mes en inversión publicitaria gestionada",
        "turnaround": "Lanzamiento en ~2 semanas",
        "cta_label": "Comenzar con Base",
        "features": [
            "Sitio responsivo a medida de 5 páginas o landing page",
            "1 canal de anuncios pagos (Google Search o Meta)",
            "GA4, píxeles de conversión y medición de formularios",
            "Google Business Profile y configuración de SEO local",
            "Reporte mensual claro y llamada de revisión de 30 min",
            "100% propiedad del código, dominio y cuentas publicitarias",
        ],
    },
    {
        "id": "growth",
        "name": "Crecimiento",
        "tagline": "Flujo constante de clientes con pauta en dos canales, páginas bilingües y tablero en vivo.",
        "monthly_price": 2600,
        "quarterly_monthly_price": 2210,
        "mxn_monthly_price": 20800,
        "mxn_quarterly_monthly_price": 17680,
        "recommended": True,
        "badge": "Más Popular",
        "ad_spend_cap": "Hasta $8,000 / mes en inversión publicitaria gestionada",
        "mxn_ad_spend_cap": "Hasta $64,000 MXN / mes en inversión publicitaria gestionada",
        "turnaround": "Inicio prioritario en 10 días",
        "cta_label": "Elegir Crecimiento",
        "features": [
            "Todo lo del plan Base + nuevas landing pages optimizadas (CRO)",
            "Campañas en doble canal (Google Search + Meta Ads)",
            "Anuncios y landing pages nativos en inglés y español",
            "Tablero personalizado en vivo conectando gasto con leads",
            "Sincronización CRM y respuesta inmediata por correo/SMS",
            "Llamadas quincenales de optimización directo con German",
        ],
    },
    {
        "id": "scale",
        "name": "Socio de Escala",
        "tagline": "Ingeniería full-stack, pauta omnicanal y automatización con IA para equipos en expansión.",
        "monthly_price": 4800,
        "quarterly_monthly_price": 4080,
        "mxn_monthly_price": 38400,
        "mxn_quarterly_monthly_price": 32640,
        "recommended": False,
        "badge": "Socio Full-Stack",
        "ad_spend_cap": "Hasta $25,000 / mes en inversión publicitaria gestionada",
        "mxn_ad_spend_cap": "Hasta $200,000 MXN / mes en inversión publicitaria gestionada",
        "turnaround": "Ritmo semanal de sprints",
        "cta_label": "Escalar como Socio",
        "features": [
            "Todo lo de Crecimiento + desarrollo React / FastAPI / Shopify",
            "Medios pagos omnicanal (Google, Meta, LinkedIn, YouTube)",
            "Tableros ejecutivos BI y consolidación vía SQL/API",
            "Calificación de prospectos con IA y automatización interna",
            "Pruebas dedicadas de conversión y expansión multimercado",
            "Llamadas semanales de asesoría y acceso directo por Slack",
        ],
    },
]

ONE_TIME_PACKAGES_ES: List[Dict[str, Any]] = [
    {
        "id": "website-build",
        "name": "Sitio Web a Medida",
        "price": "$2,400",
        "mxn_price": "$19,200 MXN",
        "timeline": "2–3 semanas",
        "description": "Diseño a medida, código React, SEO técnico y analítica—sin cuota mensual obligatoria.",
    },
    {
        "id": "ads-audit",
        "name": "Auditoría de Anuncios y Medición",
        "price": "$650",
        "mxn_price": "$5,200 MXN",
        "timeline": "5 días hábiles",
        "description": "Revisión profunda de Google/Meta, gasto desperdiciado, medición rota y fricción en tu sitio.",
    },
    {
        "id": "bilingual-pack",
        "name": "Paquete de Lanzamiento Bilingüe",
        "price": "$950",
        "mxn_price": "$7,600 MXN",
        "timeline": "1 semana",
        "description": "Adaptación nativa de landing page en español e inglés más paquetes de anuncios listos para lanzar.",
    },
]

PROCESS_STEPS_ES: List[Dict[str, Any]] = [
    {
        "step": "01",
        "title": "Auditoría y Base",
        "description": "Revisamos tu sitio, oferta y demanda de búsqueda para ubicar el camino más rápido a prospectos.",
    },
    {
        "step": "02",
        "title": "Construcción y Medición",
        "description": "Lanzamos páginas rápidas y verificamos cada formulario, llamada y cita antes de invertir en pauta.",
    },
    {
        "step": "03",
        "title": "Lanzamiento y Ajuste",
        "description": "Activamos campañas precisas; cada semana recortamos gasto ineficiente y escalamos lo que convierte.",
    },
    {
        "step": "04",
        "title": "Reportes y Escala",
        "description": "Reportes claros ligados a ventas reales mientras automatizamos seguimiento y probamos nuevas mejoras.",
    },
]

FOUNDER_PROFILE_ES: Dict[str, Any] = {
    "brand_name": "Parra Digital",
    "founder_name": "German Parra",
    "founder_title": "Fundador · Ingeniero y Estratega de Crecimiento",
    "location": "Austin, Texas y Monterrey, México",
    "languages": "Inglés y Español (Bilingüe)",
    "email": "germanparra321@gmail.com",
    "phone": "+1 (520) 313-8639",
    "phone_href": "tel:+15203138639",
    "github_url": "https://github.com/germanparra0202",
    "linkedin_url": "https://www.linkedin.com/in/germanparra02/",
    "headshot_url": "/assets/headshot.jpg",
    "headline": "Construido por un ingeniero de sistemas empresariales—no por una agencia de plantillas.",
    "bio_paragraphs": [
        "Fundé Parra Digital para dar a pequeñas y medianas empresas el rigor de ingeniería, medición limpia y transparencia que normalmente solo tienen equipos corporativos. Trabajas directamente conmigo—sin intermediarios ni cuotas infladas.",
        "Con más de 4 años en Visa (Analítica de Datos L5 e Integración Tecnológica en M&A), además de experiencia en ingeniería en IBM y Ombre tras estudiar Ciencias de la Computación en Notre Dame, he construido tableros ejecutivos de BI, aplicaciones web en producción y automatización con IA. Sumado a mi dominio nativo del español e inglés entre Austin y Monterrey, obtienes sitios que convierten y pauta respaldada por números reales.",
    ],
    "credentials": [
        {"label": "Sistemas Empresariales", "value": "Visa (Integración M&A y Analítica L5)"},
        {"label": "Educación", "value": "B.S. Ciencias de la Computación, Univ. of Notre Dame"},
        {"label": "Trayectoria Técnica", "value": "IBM · Ombre (Shopify) · Bloomberg Fellow"},
        {"label": "Mercados e Idiomas", "value": "Austin, TX y Monterrey, MX · Inglés y Español fluidos"},
    ],
    "testimonials": [
        {
            "quote": "Lideró la creación del sitio web de nuestra empresa completamente desde cero, encargándose del diseño, desarrollo frontend, implementación backend y despliegue, entregando un sitio pulido y totalmente funcional en el que nuestra startup sigue confiando hoy.",
            "name": "Pedro Alcaraz",
            "role": "Doctor en Física Óptica · Fundador de Startup",
        },
        {
            "quote": "German demuestra constantemente una sólida experiencia técnica, compromiso y atención al detalle. Diseñó esquemas robustos, optimizó APIs y entregó sistemas limpios y mantenibles que mejoraron significativamente el rendimiento.",
            "name": "Domenico Meconi",
            "role": "Ingeniero de Software, Apple",
        },
        {
            "quote": "Uno de los ingenieros más sólidos con los que he colaborado. Aborda cada proyecto con verdadero liderazgo, toma decisiones bien pensadas que resisten al escalar el alcance y se comunica con total claridad en todo momento.",
            "name": "Zachary Chua",
            "role": "Ingeniero de Software, Amazon",
        },
    ],
}

FAQS_ES: List[Dict[str, str]] = [
    {
        "question": "¿La inversión en anuncios está incluida en los planes mensuales?",
        "answer": "No—tu presupuesto publicitario se paga directamente a Google o Meta desde tu propia cuenta, sin comisiones ocultas.",
    },
    {
        "question": "¿Soy dueño de mi sitio web, dominio y cuentas publicitarias?",
        "answer": "100%. Cada sitio, cuenta de analítica y cuenta publicitaria queda a nombre de tu negocio desde el primer día. Todo es tuyo.",
    },
    {
        "question": "¿Hay contratos a largo plazo?",
        "answer": "Los planes mensuales son mes a mes con 30 días de aviso. El pago trimestral ahorra 15% para equipos listos para un sprint de 90 días.",
    },
    {
        "question": "¿Pueden gestionar campañas en inglés y español?",
        "answer": "Sí. Soy bilingüe nativo y redacto anuncios y páginas naturales para Texas, Monterrey y mercados transfronterizos.",
    },
    {
        "question": "¿Qué tan rápido podemos lanzar?",
        "answer": "La mayoría de los sitios Base y su medición salen en vivo en ~2 semanas. Las campañas de anuncios inician en 7–10 días.",
    },
]

CATALOG_BY_LANG: Dict[str, Dict[str, Any]] = {
    "en": {
        "services": SERVICES,
        "pricing_tiers": PRICING_TIERS,
        "one_time_packages": ONE_TIME_PACKAGES,
        "process_steps": PROCESS_STEPS,
        "profile": FOUNDER_PROFILE,
        "faqs": FAQS,
    },
    "es": {
        "services": SERVICES_ES,
        "pricing_tiers": PRICING_TIERS_ES,
        "one_time_packages": ONE_TIME_PACKAGES_ES,
        "process_steps": PROCESS_STEPS_ES,
        "profile": FOUNDER_PROFILE_ES,
        "faqs": FAQS_ES,
    },
}


def get_catalog_for_lang(lang: str = "en") -> Dict[str, Any]:
    normalized = (lang or "en").lower().split("-")[0]
    return CATALOG_BY_LANG.get(normalized, CATALOG_BY_LANG["en"])
