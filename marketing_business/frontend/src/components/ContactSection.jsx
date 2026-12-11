import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, CheckCircle2, AlertCircle, Send, ChevronDown } from 'lucide-react';

const BUDGET_OPTIONS = [
  'Not running ads yet',
  'Under $1,500 / mo',
  '$1,500 – $3,000 / mo',
  '$3,000 – $8,000 / mo',
  '$8,000+ / mo',
];

const LANGUAGE_OPTIONS = ['English', 'Español', 'Bilingual (EN/ES)'];

export default function ContactSection({
  profile,
  tiers,
  oneTimePackages,
  services,
  selectedTier,
  billingCycle,
  selectedServices,
  onToggleService,
  onTierChange,
  onBillingChange,
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    website: '',
    monthly_ad_budget: '$1,500 – $3,000 / mo',
    preferred_language: 'English',
    message: '',
  });
  const [fieldInvalid, setFieldInvalid] = useState({
    name: false,
    email: false,
    message: false,
  });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [responseInfo, setResponseInfo] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    // Keep accessibility aria-invalid synced cleanly on mount
    setFieldInvalid({ name: false, email: false, message: false });
  }, []);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name in fieldInvalid) {
      setFieldInvalid((prev) => ({ ...prev, [name]: !e.target.validity.valid }));
    }
  };

  const handleFieldBlur = (e) => {
    const { name } = e.target;
    if (name in fieldInvalid) {
      setFieldInvalid((prev) => ({
        ...prev,
        [name]: e.target.matches(':user-invalid') || !e.target.validity.valid,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    const formEl = e.currentTarget;
    if (!formEl.checkValidity()) {
      const invalidNames = ['name', 'email', 'message'].reduce((acc, key) => {
        const el = formEl.elements.namedItem(key);
        acc[key] = el ? !el.validity.valid : false;
        return acc;
      }, {});
      setFieldInvalid(invalidNames);
      const firstInvalid = formEl.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    setStatus('loading');
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          selected_tier: selectedTier,
          billing_cycle: billingCycle,
          services: selectedServices,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const detail = Array.isArray(data?.detail)
          ? data.detail[0]?.msg
          : data?.detail;
        throw new Error(detail || 'Unable to submit your inquiry right now.');
      }

      setResponseInfo(data);
      setStatus('success');
      setForm({
        name: '',
        email: '',
        company: '',
        website: '',
        monthly_ad_budget: '$1,500 – $3,000 / mo',
        preferred_language: 'English',
        message: '',
      });
      setFieldInvalid({ name: false, email: false, message: false });
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err.message || 'Could not reach the backend server. Please try again.'
      );
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-subtle/50">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left contact details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-2.5">
              Start a Conversation
            </p>
            <h2 className="section-heading font-bold text-ink mb-4">
              Tell me what you&apos;re trying to grow.
            </h2>
            <p className="text-base text-ink-muted max-w-[46ch] mb-8">
              Share your current website, goals, or ad questions. I&apos;ll reply within
              one business day with honest recommendations—no pushy sales decks.
            </p>

            <div className="space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3.5 p-4 rounded-xl bg-surface border border-hairline hover:border-ink/25 transition-colors"
              >
                <div className="p-2 rounded-lg bg-subtle text-accent">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
                    Email
                  </p>
                  <p className="text-sm font-medium text-ink truncate">{profile.email}</p>
                </div>
              </a>

              <a
                href={profile.phone_href}
                className="flex items-center gap-3.5 p-4 rounded-xl bg-surface border border-hairline hover:border-ink/25 transition-colors"
              >
                <div className="p-2 rounded-lg bg-subtle text-accent">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
                    Phone
                  </p>
                  <p className="text-sm font-medium text-ink tabular-nums">
                    {profile.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-4 rounded-xl bg-surface border border-hairline">
                <div className="p-2 rounded-lg bg-subtle text-accent">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
                    Based In
                  </p>
                  <p className="text-sm font-medium text-ink">
                    {profile.location} · Serving clients nationwide
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-6">
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface border border-hairline text-xs font-medium text-ink-muted hover:text-ink transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface border border-hairline text-xs font-medium text-ink-muted hover:text-ink transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right inquiry form */}
          <div className="lg:col-span-7">
            <div className="bg-surface border border-hairline rounded-2xl p-6 sm:p-8 shadow-card">
              {status === 'success' && responseInfo ? (
                <div role="status" className="py-6 space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-accent-soft text-accent flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-ink">
                    Inquiry received
                  </h3>
                  <p className="text-sm text-ink-muted max-w-[48ch]">
                    {responseInfo.message}
                  </p>
                  <div className="inline-block px-3.5 py-2 rounded-lg bg-subtle border border-hairline text-xs font-medium text-ink tabular-nums">
                    Reference ID: <strong className="text-accent">{responseInfo.reference_code}</strong>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setResponseInfo(null);
                      }}
                      className="text-sm font-medium text-accent hover:underline"
                    >
                      Send another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {status === 'error' && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Your name *
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        autoComplete="name"
                        value={form.name}
                        onChange={handleFieldChange}
                        onBlur={handleFieldBlur}
                        aria-invalid={fieldInvalid.name ? 'true' : 'false'}
                        aria-describedby={fieldInvalid.name ? 'name-error' : undefined}
                        placeholder="Alex Rivera"
                        className="field-input w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none"
                      />
                      <span
                        id="name-error"
                        className={`field-error text-xs text-red-700 mt-1 ${
                          fieldInvalid.name ? '!block' : ''
                        }`}
                      >
                        Please enter your name (at least 2 characters).
                      </span>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Work email *
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={handleFieldChange}
                        onBlur={handleFieldBlur}
                        aria-invalid={fieldInvalid.email ? 'true' : 'false'}
                        aria-describedby={fieldInvalid.email ? 'email-error' : undefined}
                        placeholder="alex@company.com"
                        className="field-input w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none"
                      />
                      <span
                        id="email-error"
                        className={`field-error text-xs text-red-700 mt-1 ${
                          fieldInvalid.email ? '!block' : ''
                        }`}
                      >
                        Please enter a valid email address.
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-company"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Company / business
                      </label>
                      <input
                        id="inquiry-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={form.company}
                        onChange={handleFieldChange}
                        placeholder="Hill Country Dental"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-website"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Current website (optional)
                      </label>
                      <input
                        id="inquiry-website"
                        name="website"
                        type="text"
                        value={form.website}
                        onChange={handleFieldChange}
                        placeholder="https://yourbusiness.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Tier & Billing */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-tier"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Tier or package of interest
                      </label>
                      <div className="relative">
                        <select
                          id="inquiry-tier"
                          value={selectedTier}
                          onChange={(e) => {
                            const val = e.target.value;
                            const isOneTime = oneTimePackages.some((p) => p.id === val);
                            onTierChange(val);
                            if (isOneTime) {
                              onBillingChange('one-time');
                            } else if (billingCycle === 'one-time') {
                              onBillingChange('monthly');
                            }
                          }}
                          className="appearance-none w-full pl-3.5 pr-10 py-2.5 rounded-lg bg-canvas border border-hairline text-sm text-ink focus:border-accent focus:outline-none"
                        >
                          <optgroup label="Monthly / Quarterly Retainers">
                            {tiers.map((t) => (
                              <option key={t.id} value={t.id}>
                                {t.name} (${t.monthly_price.toLocaleString()}/mo)
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="One-Time Projects">
                            {oneTimePackages.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.name} ({p.price})
                              </option>
                            ))}
                          </optgroup>
                          <option value="custom">Not sure yet / Free Audit</option>
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          className="w-4 h-4 text-ink-soft pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-budget"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Estimated monthly ad spend
                      </label>
                      <div className="relative">
                        <select
                          id="inquiry-budget"
                          name="monthly_ad_budget"
                          value={form.monthly_ad_budget}
                          onChange={handleFieldChange}
                          className="appearance-none w-full pl-3.5 pr-10 py-2.5 rounded-lg bg-canvas border border-hairline text-sm text-ink focus:border-accent focus:outline-none"
                        >
                          {BUDGET_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          className="w-4 h-4 text-ink-soft pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Services checkboxes */}
                  <fieldset>
                    <legend className="text-xs font-semibold text-ink mb-2">
                      Services needed
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {services.map((svc) => {
                        const checked = selectedServices.includes(svc.title);
                        return (
                          <label
                            key={svc.id}
                            className={`cursor-pointer select-none px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                              checked
                                ? 'bg-accent-soft border-accent text-accent'
                                : 'bg-canvas border-hairline text-ink-muted hover:text-ink'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => onToggleService(svc.title)}
                              className="sr-only"
                            />
                            {svc.title}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Preferred language */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-language"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Preferred language
                      </label>
                      <div className="relative">
                        <select
                          id="inquiry-language"
                          name="preferred_language"
                          value={form.preferred_language}
                          onChange={handleFieldChange}
                          className="appearance-none w-full pl-3.5 pr-10 py-2.5 rounded-lg bg-canvas border border-hairline text-sm text-ink focus:border-accent focus:outline-none"
                        >
                          {LANGUAGE_OPTIONS.map((lang) => (
                            <option key={lang} value={lang}>
                              {lang}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          className="w-4 h-4 text-ink-soft pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-billing"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Engagement cadence
                      </label>
                      <div className="relative">
                        <select
                          id="inquiry-billing"
                          value={billingCycle}
                          onChange={(e) => onBillingChange(e.target.value)}
                          className="appearance-none w-full pl-3.5 pr-10 py-2.5 rounded-lg bg-canvas border border-hairline text-sm text-ink focus:border-accent focus:outline-none"
                        >
                          <option value="monthly">Monthly retainer</option>
                          <option value="quarterly">Quarterly (Save 15%)</option>
                          <option value="one-time">One-time project</option>
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          className="w-4 h-4 text-ink-soft pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold text-ink mb-1.5"
                    >
                      What are your goals over the next 90 days? *
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      rows={4}
                      required
                      minLength={10}
                      value={form.message}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      aria-invalid={fieldInvalid.message ? 'true' : 'false'}
                      aria-describedby={fieldInvalid.message ? 'message-error' : undefined}
                      placeholder="Tell me a bit about your business, current site or campaigns, and what success looks like..."
                      className="field-input w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none resize-y"
                    />
                    <span
                      id="message-error"
                      className={`field-error text-xs text-red-700 mt-1 ${
                        fieldInvalid.message ? '!block' : ''
                      }`}
                    >
                      Please share at least a brief sentence (10+ characters).
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-3 px-5 rounded-lg bg-accent hover:bg-accent-dark disabled:opacity-60 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    {status === 'loading' ? (
                      <span>Sending inquiry...</span>
                    ) : (
                      <>
                        <span>Request Consultation</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
