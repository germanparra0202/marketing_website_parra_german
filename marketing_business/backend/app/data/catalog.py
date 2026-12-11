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
            "Regional positioning for Texas, Monterrey & cross-border markets",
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
        "mxn_monthly_price": 10000,
        "mxn_quarterly_monthly_price": 8500,
        "recommended": False,
        "badge": "Best for getting started",
        "ad_spend_cap": "Up to $2,500 / mo managed ad spend",
        "mxn_ad_spend_cap": "Up to $20,000 MXN / mo managed ad spend",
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
        "mxn_monthly_price": 20800,
        "mxn_quarterly_monthly_price": 17680,
        "recommended": True,
        "badge": "Most Popular",
        "ad_spend_cap": "Up to $8,000 / mo managed ad spend",
        "mxn_ad_spend_cap": "Up to $64,000 MXN / mo managed ad spend",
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
        "mxn_monthly_price": 38400,
        "mxn_quarterly_monthly_price": 32640,
        "recommended": False,
        "badge": "Full-Stack Partner",
        "ad_spend_cap": "Up to $25,000 / mo managed ad spend",
        "mxn_ad_spend_cap": "Up to $200,000 MXN / mo managed ad spend",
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
        "mxn_price": "$19,200 MXN",
        "timeline": "2–3 weeks",
        "description": "Strategy, responsive design, custom code, technical SEO, and analytics setup—no ongoing retainer required.",
    },
    {
        "id": "ads-audit",
        "name": "Ads & Tracking Audit",
        "price": "$650",
        "mxn_price": "$5,200 MXN",
        "timeline": "5 business days",
        "description": "Deep audit of your Google/Meta accounts, wasted spend, conversion tracking gaps, and landing page friction.",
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
        "I founded Parra Digital to give small and mid-sized businesses the same engineering rigor, clean data infrastructure, and clear accountability normally reserved for enterprise teams.",
        "By day, I have spent 4+ years at Visa—first as an L5 Data Analyst building executive BI dashboards and full-stack automation platforms for SVP and CTO leadership, and now as an M&A Technology Integration Engineer leading technical due diligence, cloud architecture, and GenAI automation.",
        "Before Visa, I studied Computer Science at the University of Notre Dame (with a minor in Engineering Corporate Practice), shipped production web and Shopify workflows at Ombre, and built internal full-stack tools at IBM. Combined with native fluency in English and Spanish, I help businesses build websites that actually convert and ad campaigns backed by real numbers.",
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
        "answer": "Yes. I am natively bilingual in English and Spanish and write natural, culturally grounded copy and landing pages for both audiences—especially valuable across Texas, Monterrey, and cross-border markets.",
    },
    {
        "question": "How quickly can we get a new website or campaign live?",
        "answer": "Most Foundation websites and initial tracking setups launch within two weeks. Paid ad campaigns typically go live within 7 to 10 days after kickoff and tracking verification.",
    },
]

SERVICES_ES: List[Dict[str, Any]] = [
    {
        "id": "paid-ads",
        "title": "Publicidad en Google y Redes",
        "eyebrow": "Adquisición",
        "summary": "Campañas estructuradas en Google Search, Meta y retargeting enfocadas en costo por prospecto real, no en impresiones vacías.",
        "deliverables": [
            "Arquitectura de campañas e investigación de palabras clave y audiencias",
            "Redacción de anuncios, pruebas creativas y optimización semanal de pujas",
            "Seguimiento de conversiones del lado del servidor (GA4, Meta CAPI, Google Ads)",
        ],
    },
    {
        "id": "websites",
        "title": "Sitios Web de Alta Conversión",
        "eyebrow": "Ingeniería Web",
        "summary": "Sitios comerciales y landing pages rápidos, programados a medida con React y estándares modernos—sin plantillas pesadas.",
        "deliverables": [
            "Diseño UI mobile-first y jerarquía clara de mensajes",
            "Carga en menos de un segundo y base sólida de SEO técnico",
            "Formularios a medida, flujos de reserva e integraciones con CRM",
        ],
    },
    {
        "id": "analytics",
        "title": "Analítica y Atribución",
        "eyebrow": "Datos y BI",
        "summary": "Tableros claros y listos para tomar decisiones que conectan tu inversión publicitaria con consultas calificadas, citas e ingresos.",
        "deliverables": [
            "Tableros de KPIs a medida y resúmenes semanales automatizados",
            "Gobernanza de UTMs, seguimiento de llamadas y atribución de formularios",
            "Análisis de abandono en el embudo y pruebas A/B en landing pages",
        ],
    },
    {
        "id": "bilingual",
        "title": "Marketing Bilingüe (EN / ES)",
        "eyebrow": "Alcance de Mercado",
        "summary": "Campañas y landing pages nativas en inglés y español—sin traducciones literales forzadas—para llegar a audiencias bilingües de alto crecimiento.",
        "deliverables": [
            "Anuncios culturalmente naturales en español e inglés",
            "Landing pages localizadas y enrutamiento dedicado de prospectos",
            "Posicionamiento regional para Texas, Monterrey y mercados transfronterizos",
        ],
    },
    {
        "id": "automation",
        "title": "Automatización de Leads e IA",
        "eyebrow": "Operaciones",
        "summary": "Flujos backend prácticos que responden a cada prospecto en minutos, califican consultas automáticamente y eliminan tareas repetitivas.",
        "deliverables": [
            "Respuestas instantáneas por SMS/correo y agendado automático",
            "Sincronización con CRM (HubSpot, Airtable, Sheets o APIs propias)",
            "Clasificación inicial y borradores de respuesta asistidos por IA",
        ],
    },
    {
        "id": "local-seo",
        "title": "SEO Local y Auditorías de Conversión",
        "eyebrow": "Crecimiento Orgánico",
        "summary": "Fortalece tu visibilidad en buscadores y corrige fugas en tu sitio web antes de escalar la pauta para que cada clic rinda más.",
        "deliverables": [
            "Optimización de Google Business Profile y directorios locales",
            "Mejoras en Core Web Vitals y SEO técnico on-page",
            "Plan práctico de mejoras de conversión a 30 días",
        ],
    },
]

PRICING_TIERS_ES: List[Dict[str, Any]] = [
    {
        "id": "foundation",
        "name": "Base",
        "tagline": "Para negocios locales y emprendedores que buscan una presencia web sólida y su primer canal de adquisición paga.",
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
            "Sitio web responsivo a medida de 5 páginas o landing page de alta conversión",
            "Gestión de 1 canal de anuncios pagos (Google Search o Meta Ads)",
            "Configuración de GA4, píxeles de conversión y seguimiento de formularios",
            "Google Business Profile y base de SEO local",
            "Reporte mensual claro en lenguaje directo y revisión de 30 min",
            "Propiedad total del código de tu sitio, dominio y cuentas publicitarias",
        ],
    },
    {
        "id": "growth",
        "name": "Crecimiento",
        "tagline": "Para negocios de servicios en expansión listos para generar prospectos constantes, anuncios en dos canales y reportes en vivo.",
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
            "Todo lo del plan Base, más creación continua de landing pages optimizadas (CRO)",
            "Gestión de campañas en doble canal (Google Search + Meta Ads)",
            "Anuncios y versiones de landing page bilingües en inglés y español",
            "Tablero personalizado en vivo que conecta inversión con prospectos",
            "Captura automatizada de leads, sincronización CRM y respuesta inmediata por correo/SMS",
            "Llamadas quincenales de estrategia y optimización directamente con German",
        ],
    },
    {
        "id": "scale",
        "name": "Socio de Escala",
        "tagline": "Para equipos con múltiples ubicaciones o en rápida expansión que requieren ingeniería web a medida, pauta omnicanal y automatización con IA.",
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
            "Todo lo del plan Crecimiento, más ingeniería a medida en React / FastAPI / Shopify",
            "Medios pagos omnicanal (Google, Meta, LinkedIn o YouTube)",
            "Reportes ejecutivos de BI a medida y consolidación de datos vía SQL/API",
            "Calificación de prospectos con IA y automatización de flujos internos",
            "Pruebas dedicadas de conversión y expansión a múltiples mercados",
            "Llamadas semanales de asesoría y acceso directo prioritario por Slack",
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
        "description": "Estrategia, diseño responsivo, código a medida, SEO técnico y configuración de analítica—sin cuota mensual obligatoria.",
    },
    {
        "id": "ads-audit",
        "name": "Auditoría de Anuncios y Medición",
        "price": "$650",
        "mxn_price": "$5,200 MXN",
        "timeline": "5 días hábiles",
        "description": "Auditoría profunda de tus cuentas de Google/Meta, gasto desperdiciado, brechas de medición y fricciones en tu landing page.",
    },
    {
        "id": "bilingual-pack",
        "name": "Paquete de Lanzamiento Bilingüe",
        "price": "$950",
        "mxn_price": "$7,600 MXN",
        "timeline": "1 semana",
        "description": "Adaptación nativa de landing page en español e inglés más paquetes de anuncios localizados listos para lanzar.",
    },
]

PROCESS_STEPS_ES: List[Dict[str, Any]] = [
    {
        "step": "01",
        "title": "Auditoría y Línea Base",
        "description": "Revisamos tu sitio actual, propuesta de valor, economía unitaria y demanda en buscadores y redes para identificar el camino más rápido hacia prospectos calificados.",
    },
    {
        "step": "02",
        "title": "Construcción y Medición",
        "description": "Antes de invertir un solo dólar en tráfico, lanzamos landing pages rápidas y verificamos cada formulario, llamada y reserva en analítica.",
    },
    {
        "step": "03",
        "title": "Lanzamiento y Optimización",
        "description": "Las campañas salen en vivo con controles estrictos de palabras clave y audiencias. Cada semana recortamos gasto ineficiente y potenciamos lo que funciona.",
    },
    {
        "step": "04",
        "title": "Reportes y Escalamiento",
        "description": "Recibes reportes claros ligados a resultados reales de negocio—sin tecnicismos innecesarios—mientras automatizamos el seguimiento y probamos nuevas palancas de crecimiento.",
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
        "Fundé Parra Digital para ofrecer a pequeñas y medianas empresas el mismo rigor de ingeniería, infraestructura de datos limpia y transparencia que normalmente solo tienen los equipos corporativos.",
        "En mi carrera profesional llevo más de 4 años en Visa—primero como Analista de Datos L5 construyendo tableros ejecutivos de BI y plataformas full-stack de automatización para liderazgo SVP y CTO, y ahora como Ingeniero de Integración Tecnológica en M&A liderando due diligence técnico, arquitectura en la nube y automatización con IA generativa.",
        "Antes de Visa, estudié Ciencias de la Computación en la University of Notre Dame (con especialidad en Ingeniería y Práctica Corporativa), desarrollé flujos web y de Shopify en producción en Ombre y construí herramientas internas full-stack en IBM. Sumado a mi dominio nativo del inglés y el español, ayudo a empresas a crear sitios web que realmente convierten y campañas publicitarias respaldadas por números reales.",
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
        "question": "¿La inversión en anuncios está incluida en los precios mensuales?",
        "answer": "No—tu presupuesto publicitario se paga directamente a Google o Meta desde tu propia cuenta de anuncios. Así mantenemos precios transparentes sin comisiones ocultas sobre tu pauta.",
    },
    {
        "question": "¿Soy dueño de mi sitio web, dominio y cuentas publicitarias?",
        "answer": "100%. Cada sitio web, cuenta de analítica y cuenta publicitaria se configura a nombre de tu negocio desde el primer día. Si alguna vez dejamos de trabajar juntos, te quedas con todo.",
    },
    {
        "question": "¿Hay contratos a largo plazo?",
        "answer": "Los planes mensuales funcionan mes a mes con 30 días de aviso. La facturación trimestral incluye un 15% de descuento para equipos listos para comprometerse a un sprint de crecimiento de 90 días.",
    },
    {
        "question": "¿Pueden gestionar campañas tanto en inglés como en español?",
        "answer": "Sí. Soy bilingüe nativo en inglés y español y redacto anuncios y landing pages naturales y culturalmente acertados para ambas audiencias—especialmente valioso en Texas, Monterrey y mercados transfronterizos.",
    },
    {
        "question": "¿Qué tan rápido podemos lanzar un sitio web o campaña nueva?",
        "answer": "La mayoría de los sitios del plan Base y la configuración inicial de medición salen en vivo en unas dos semanas. Las campañas de anuncios pagos suelen lanzarse en 7 a 10 días tras el inicio y la verificación del seguimiento.",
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
