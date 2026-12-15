import React, { useEffect, useRef, useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  CheckCircle2,
  AlertCircle,
  Send,
  ChevronDown,
} from 'lucide-react';

export default function ContactSection({
  lang,
  currency = 'USD',
  copy,
  profile,
  tiers,
  oneTimePackages,
  services,
  selectedTier,
  billingCycle,
  selectedServiceIds,
  onToggleService,
  onTierChange,
  onBillingChange,
}) {
  const isMxn = currency === 'MXN';
  const activeBudgetOptions = isMxn ? copy.mxnBudgetOptions : copy.budgetOptions;
  const userTouchedPrefLangRef = useRef(false);
  const [budgetIndex, setBudgetIndex] = useState(2);
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    website: '',
    preferred_language: lang === 'es' ? 'Español' : 'English',
    message: '',
    honeypot: '',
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
    setFieldInvalid({ name: false, email: false, message: false });
  }, []);

  useEffect(() => {
    if (!userTouchedPrefLangRef.current) {
      setForm((prev) => ({
        ...prev,
        preferred_language: lang === 'es' ? 'Español' : 'English',
      }));
    }
  }, [lang]);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    if (name === 'preferred_language') {
      userTouchedPrefLangRef.current = true;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name in fieldInvalid && fieldInvalid[name] && e.target.validity.valid) {
      setFieldInvalid((prev) => ({ ...prev, [name]: false }));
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

    const selectedServiceTitles = services
      .filter((svc) => selectedServiceIds.includes(svc.id))
      .map((svc) => svc.title);

    const selectedBudgetValue =
      activeBudgetOptions[budgetIndex]?.value || activeBudgetOptions[0]?.value || '';

    setStatus('loading');
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          monthly_ad_budget: selectedBudgetValue,
          currency,
          selected_tier: selectedTier,
          billing_cycle: billingCycle,
          services: selectedServiceTitles,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const detail = Array.isArray(data?.detail)
          ? data.detail[0]?.msg
          : data?.detail;
        throw new Error(detail || copy.fallbackSubmitError);
      }

      setResponseInfo(data);
      setStatus('success');
      userTouchedPrefLangRef.current = false;
      setBudgetIndex(2);
      setForm({
        name: '',
        email: '',
        company: '',
        website: '',
        preferred_language: lang === 'es' ? 'Español' : 'English',
        message: '',
        honeypot: '',
      });
      setFieldInvalid({ name: false, email: false, message: false });
    } catch (err) {
      setStatus('error');
      setErrorMessage(err.message || copy.fallbackNetworkError);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-subtle/50">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left contact details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-2.5">
              {copy.eyebrow}
            </p>
            <h2 className="section-heading font-bold text-ink mb-4">
              {copy.heading}
            </h2>
            <p className="text-base text-ink-muted max-w-[46ch] mb-8">
              {copy.subheading}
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
                    {copy.emailLabel}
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
                    {copy.phoneLabel}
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
                    {copy.basedInLabel}
                  </p>
                  <p className="text-sm font-medium text-ink">
                    {profile.location} · {copy.servingSuffix}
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

            <div className="mt-8 pt-6 border-t border-hairline">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft mb-3">
                {copy.nextStepsTitle}
              </p>
              <ol className="space-y-2 text-xs text-ink-muted">
                {copy.nextSteps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="font-display font-bold text-accent tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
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
                    {copy.successHeading}
                  </h3>
                  <p className="text-sm text-ink-muted max-w-[48ch]">
                    {copy.successMessage}
                  </p>
                  <div className="inline-block px-3.5 py-2 rounded-lg bg-subtle border border-hairline text-xs font-medium text-ink tabular-nums">
                    {copy.referenceIdLabel}{' '}
                    <strong className="text-accent">{responseInfo.reference_code}</strong>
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
                      {copy.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  action="/api/inquiries"
                  method="POST"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="inquiry-hp">Leave this field empty</label>
                    <input
                      id="inquiry-hp"
                      name="honeypot"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.honeypot}
                      onChange={handleFieldChange}
                    />
                  </div>
                  {status === 'error' && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-danger-bg border border-danger-border text-danger-text text-sm"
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
                        {copy.nameLabel}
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
                        placeholder={copy.namePlaceholder}
                        className="field-input w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-hairline text-base sm:text-sm text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none"
                      />
                      <span
                        id="name-error"
                        className={`field-error text-xs text-danger mt-1 ${
                          fieldInvalid.name ? '!block' : ''
                        }`}
                      >
                        {copy.nameError}
                      </span>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        {copy.workEmailLabel}
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={handleFieldChange}
                        onBlur={handleFieldBlur}
                        aria-invalid={fieldInvalid.email ? 'true' : 'false'}
                        aria-describedby={fieldInvalid.email ? 'email-error' : undefined}
                        placeholder={copy.workEmailPlaceholder}
                        className="field-input w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-hairline text-base sm:text-sm text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none"
                      />
                      <span
                        id="email-error"
                        className={`field-error text-xs text-danger mt-1 ${
                          fieldInvalid.email ? '!block' : ''
                        }`}
                      >
                        {copy.workEmailError}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-company"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        {copy.companyLabel}
                      </label>
                      <input
                        id="inquiry-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={form.company}
                        onChange={handleFieldChange}
                        placeholder={copy.companyPlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-hairline text-base sm:text-sm text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-website"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        {copy.websiteLabel}
                      </label>
                      <input
                        id="inquiry-website"
                        name="website"
                        type="text"
                        inputMode="url"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        value={form.website}
                        onChange={handleFieldChange}
                        placeholder={copy.websitePlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-hairline text-base sm:text-sm text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none"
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
                        {copy.tierLabel}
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
                          className="appearance-none w-full pl-3.5 pr-10 py-2.5 rounded-lg bg-canvas border border-hairline text-base sm:text-sm text-ink focus:border-accent focus:outline-none"
                        >
                          <optgroup label={copy.retainersGroup}>
                            {tiers.map((t) => {
                              const displayMonthly = isMxn
                                ? t.mxn_monthly_price ?? Math.round(t.monthly_price * 8)
                                : t.monthly_price;
                              return (
                                <option key={t.id} value={t.id}>
                                  {t.name} (${displayMonthly.toLocaleString()}
                                  {isMxn ? ' MXN' : ''}
                                  {copy.perMonthShort})
                                </option>
                              );
                            })}
                          </optgroup>
                          <optgroup label={copy.oneTimeGroup}>
                            {oneTimePackages.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.name} ({isMxn ? p.mxn_price || p.price : p.price})
                              </option>
                            ))}
                          </optgroup>
                          <option value="custom">{copy.customTierOption}</option>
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
                        {copy.budgetLabel}
                      </label>
                      <div className="relative">
                        <select
                          id="inquiry-budget"
                          name="monthly_ad_budget"
                          value={budgetIndex}
                          onChange={(e) => setBudgetIndex(Number(e.target.value))}
                          className="appearance-none w-full pl-3.5 pr-10 py-2.5 rounded-lg bg-canvas border border-hairline text-base sm:text-sm text-ink focus:border-accent focus:outline-none"
                        >
                          {activeBudgetOptions.map((opt, idx) => (
                            <option key={opt.value} value={idx}>
                              {opt.label}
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
                      {copy.servicesLegend}
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {services.map((svc) => {
                        const checked = selectedServiceIds.includes(svc.id);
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
                              onChange={() => onToggleService(svc.id)}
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
                        {copy.preferredLanguageLabel}
                      </label>
                      <div className="relative">
                        <select
                          id="inquiry-language"
                          name="preferred_language"
                          value={form.preferred_language}
                          onChange={handleFieldChange}
                          className="appearance-none w-full pl-3.5 pr-10 py-2.5 rounded-lg bg-canvas border border-hairline text-base sm:text-sm text-ink focus:border-accent focus:outline-none"
                        >
                          {copy.languageOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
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
                        {copy.cadenceLabel}
                      </label>
                      <div className="relative">
                        <select
                          id="inquiry-billing"
                          value={billingCycle}
                          onChange={(e) => onBillingChange(e.target.value)}
                          className="appearance-none w-full pl-3.5 pr-10 py-2.5 rounded-lg bg-canvas border border-hairline text-base sm:text-sm text-ink focus:border-accent focus:outline-none"
                        >
                          <option value="monthly">{copy.cadenceOptions.monthly}</option>
                          <option value="quarterly">
                            {copy.cadenceOptions.quarterly}
                          </option>
                          <option value="one-time">
                            {copy.cadenceOptions['one-time']}
                          </option>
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
                      {copy.messageLabel}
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
                      placeholder={copy.messagePlaceholder}
                      className="field-input w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-hairline text-base sm:text-sm text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none resize-y"
                    />
                    <span
                      id="message-error"
                      className={`field-error text-xs text-danger mt-1 ${
                        fieldInvalid.message ? '!block' : ''
                      }`}
                    >
                      {copy.messageError}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-3 px-5 rounded-lg bg-accent hover:bg-accent-dark disabled:opacity-60 text-on-accent text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    {status === 'loading' ? (
                      <span>{copy.submitting}</span>
                    ) : (
                      <>
                        <span>{copy.submitCta}</span>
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
