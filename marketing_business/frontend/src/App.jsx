import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Pricing from './components/Pricing.jsx';
import Process from './components/Process.jsx';
import AboutFounder from './components/AboutFounder.jsx';
import Faq from './components/Faq.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import { FALLBACK_CATALOG } from './data/fallbackCatalog.js';

export default function App() {
  const [catalog, setCatalog] = useState(FALLBACK_CATALOG);
  const [selectedTier, setSelectedTier] = useState('growth');
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [selectedServices, setSelectedServices] = useState([
    'Paid Search & Social Ads',
    'High-Converting Websites',
  ]);

  useEffect(() => {
    let active = true;
    fetch('/api/catalog')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.services)) {
          setCatalog(data);
        }
      })
      .catch(() => {
        // Fallback catalog already active for resilience
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectTier = (tierId, cycle) => {
    setSelectedTier(tierId);
    if (cycle) setBillingCycle(cycle);
    scrollToContact();
  };

  const handleSelectService = (serviceTitle) => {
    setSelectedServices((prev) =>
      prev.includes(serviceTitle) ? prev : [...prev, serviceTitle]
    );
    scrollToContact();
  };

  const handleToggleService = (serviceTitle) => {
    setSelectedServices((prev) =>
      prev.includes(serviceTitle)
        ? prev.filter((item) => item !== serviceTitle)
        : [...prev, serviceTitle]
    );
  };

  const handleRequestAudit = () => {
    setSelectedTier('ads-audit');
    setBillingCycle('one-time');
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar brandName={catalog.profile.brand_name} />

      <main className="flex-1">
        <Hero onRequestAudit={handleRequestAudit} />
        <Services
          services={catalog.services}
          onSelectService={handleSelectService}
        />
        <Pricing
          tiers={catalog.pricing_tiers}
          oneTimePackages={catalog.one_time_packages}
          billingCycle={billingCycle}
          onBillingChange={setBillingCycle}
          onSelectTier={handleSelectTier}
        />
        <Process steps={catalog.process_steps} />
        <AboutFounder profile={catalog.profile} />
        <Faq faqs={catalog.faqs} />
        <ContactSection
          profile={catalog.profile}
          tiers={catalog.pricing_tiers}
          oneTimePackages={catalog.one_time_packages}
          services={catalog.services}
          selectedTier={selectedTier}
          billingCycle={billingCycle}
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          onTierChange={setSelectedTier}
          onBillingChange={setBillingCycle}
        />
      </main>

      <Footer profile={catalog.profile} />
    </div>
  );
}
