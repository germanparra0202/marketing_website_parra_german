import React, { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Pricing from './components/Pricing.jsx';
import Process from './components/Process.jsx';
import AboutFounder from './components/AboutFounder.jsx';
import Faq from './components/Faq.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import { FALLBACK_CATALOG_BY_LANG } from './data/fallbackCatalog.js';
import { UI_COPY } from './data/translations.js';

const LANG_STORAGE_KEY = 'parra-digital-lang';
const THEME_STORAGE_KEY = 'color-scheme';

function getInitialLang() {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
  return 'en';
}

function getInitialThemeOverride() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors
  }
  return null;
}

function getSystemPrefersDark() {
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    return false;
  }
}

function applyThemeToDocument(override) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (override === 'light' || override === 'dark') {
    if (meta) meta.setAttribute('content', override);
    document.documentElement.dataset.theme = override;
  } else {
    if (meta) meta.setAttribute('content', 'light dark');
    delete document.documentElement.dataset.theme;
  }
}

function getCountryQueryParam() {
  try {
    const params = new URLSearchParams(window.location.search);
    const country = params.get('country') || params.get('region') || '';
    return country.trim().toUpperCase();
  } catch {
    return '';
  }
}

export default function App() {
  const [lang, setLang] = useState(getInitialLang);
  const [themeOverride, setThemeOverride] = useState(getInitialThemeOverride);
  const [systemDark, setSystemDark] = useState(getSystemPrefersDark);
  const [catalogsByLang, setCatalogsByLang] = useState(FALLBACK_CATALOG_BY_LANG);
  const [isMexicoVisitor, setIsMexicoVisitor] = useState(
    () => getCountryQueryParam() === 'MX'
  );
  const [currencyOverride, setCurrencyOverride] = useState(null);
  const fetchedLangsRef = useRef(new Set());

  const [selectedTier, setSelectedTier] = useState('growth');
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [selectedServiceIds, setSelectedServiceIds] = useState([
    'paid-ads',
    'websites',
  ]);

  const isDark = themeOverride ? themeOverride === 'dark' : systemDark;
  const catalog = catalogsByLang[lang] || FALLBACK_CATALOG_BY_LANG.en;
  const copy = UI_COPY[lang] || UI_COPY.en;
  const currency = currencyOverride ?? (lang === 'es' && isMexicoVisitor ? 'MXN' : 'USD');

  useEffect(() => {
    applyThemeToDocument(themeOverride);
  }, [themeOverride]);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (event) => {
      setSystemDark(event.matches);
    };
    const handleStorageChange = (event) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      const next =
        event.newValue === 'light' || event.newValue === 'dark'
          ? event.newValue
          : null;
      setThemeOverride(next);
    };
    mq.addEventListener('change', handleMediaChange);
    window.addEventListener('storage', handleStorageChange);
    return () => {
      mq.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = copy.metaTitle;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', copy.metaDescription);
    }
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang, copy.metaTitle, copy.metaDescription]);

  useEffect(() => {
    if (fetchedLangsRef.current.has(lang)) return;
    let active = true;
    const countryParam = getCountryQueryParam();
    const query = new URLSearchParams({ lang });
    if (countryParam) {
      query.set('country', countryParam);
    }
    fetch(`/api/catalog?${query.toString()}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.services)) {
          fetchedLangsRef.current.add(lang);
          setCatalogsByLang((prev) => ({
            ...prev,
            [lang]: data,
          }));
          if (typeof data.geo?.is_mexico === 'boolean') {
            setIsMexicoVisitor(data.geo.is_mexico);
          }
        }
      })
      .catch(() => {
        // Fallback catalog already active for resilience
      });
    return () => {
      active = false;
    };
  }, [lang]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'es' : 'en'));
  };

  const handleToggleTheme = () => {
    const target = isDark ? 'light' : 'dark';
    const currentSystem = getSystemPrefersDark() ? 'dark' : 'light';
    if (target === currentSystem) {
      setThemeOverride(null);
      try {
        window.localStorage.removeItem(THEME_STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    } else {
      setThemeOverride(target);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, target);
      } catch {
        // Ignore storage errors
      }
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectTier = (tierId, cycle) => {
    setSelectedTier(tierId);
    if (cycle) setBillingCycle(cycle);
    scrollToContact();
  };

  const handleSelectService = (serviceId) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev : [...prev, serviceId]
    );
    scrollToContact();
  };

  const handleToggleService = (serviceId) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((item) => item !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleRequestAudit = () => {
    setSelectedTier('ads-audit');
    setBillingCycle('one-time');
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-accent focus:text-on-accent focus:text-sm focus:font-semibold"
      >
        {copy.skipToContent}
      </a>

      <Navbar
        brandName={catalog.profile.brand_name}
        copy={copy.navbar}
        isDark={isDark}
        onToggleLang={handleToggleLang}
        onToggleTheme={handleToggleTheme}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero
          copy={copy.hero}
          currency={currency}
          onRequestAudit={handleRequestAudit}
          onSelectOffer={handleSelectTier}
        />
        <Services
          services={catalog.services}
          copy={copy.services}
          onSelectService={handleSelectService}
        />
        <Pricing
          tiers={catalog.pricing_tiers}
          oneTimePackages={catalog.one_time_packages}
          billingCycle={billingCycle}
          currency={currency}
          copy={copy.pricing}
          onBillingChange={setBillingCycle}
          onCurrencyChange={setCurrencyOverride}
          onSelectTier={handleSelectTier}
        />
        <Process steps={catalog.process_steps} copy={copy.process} />
        <AboutFounder profile={catalog.profile} copy={copy.about} />
        <Faq faqs={catalog.faqs} copy={copy.faq} />
        <ContactSection
          lang={lang}
          currency={currency}
          copy={copy.contact}
          profile={catalog.profile}
          tiers={catalog.pricing_tiers}
          oneTimePackages={catalog.one_time_packages}
          services={catalog.services}
          selectedTier={selectedTier}
          billingCycle={billingCycle}
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onTierChange={setSelectedTier}
          onBillingChange={setBillingCycle}
        />
      </main>

      <Footer profile={catalog.profile} copy={copy.footer} />
    </div>
  );
}
