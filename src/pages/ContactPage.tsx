import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { TRANSLATIONS } from '../data/i18n';
import { COMPANY_INFO } from '../data/riioData';
import { ExpertiseSlug, Language } from '../types';

interface ContactPageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  initialType?: ExpertiseSlug | 'autre' | '';
}

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  type: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  type?: string;
  message?: string;
}

export function ContactPage({ lang, onChangeLang, initialType = '' }: ContactPageProps) {
  const t = TRANSLATIONS[lang];
  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    phone: '',
    type: initialType,
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<(FormState & { reference: string }) | null>(
    null
  );
  const [hasSubmitError, setHasSubmitError] = useState(false);

  useEffect(() => {
    if (initialType) {
      setForm((prev) => ({ ...prev, type: initialType }));
    }
  }, [initialType]);

  // Clear stale localized error text when switching language
  useEffect(() => {
    setErrors({});
    setHasSubmitError(false);
  }, [lang]);

  const validate = (data: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length <= 1) {
      nextErrors.name = t.contactPage.fields.nameError;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = t.contactPage.fields.emailError;
    }
    if (data.phone.trim().length <= 5) {
      nextErrors.phone = t.contactPage.fields.phoneError;
    }
    if (data.type.trim() === '') {
      nextErrors.type = t.contactPage.fields.typeError;
    }
    if (data.message.trim().length <= 5) {
      nextErrors.message = t.contactPage.fields.messageError;
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setHasSubmitError(true);
      setSubmittedData(null);
      return;
    }

    setHasSubmitError(false);
    const refCode = `RIIO-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setSubmittedData({ ...form, reference: refCode });
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field as keyof FormErrors];
        return copy;
      });
    }
  };

  const selectedTypeLabel =
    t.contactPage.projectTypes.find((opt) => opt.value === (submittedData?.type || form.type))
      ?.label || '';

  const mailtoHref = submittedData
    ? `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
        `[${submittedData.reference}] ${t.contactPage.mailSubjectPrefix} — ${selectedTypeLabel}`
      )}&body=${encodeURIComponent(
        `${t.contactPage.mailLabels.name} : ${submittedData.name}\n${
          t.contactPage.mailLabels.company
        } : ${submittedData.company || t.contactPage.mailLabels.companyEmpty}\n${
          t.contactPage.mailLabels.email
        } : ${submittedData.email}\n${t.contactPage.mailLabels.phone} : ${
          submittedData.phone
        }\n${t.contactPage.mailLabels.domain} : ${selectedTypeLabel}\n\n${
          t.contactPage.mailLabels.message
        } :\n${submittedData.message}`
      )}`
    : `mailto:${COMPANY_INFO.email}`;

  return (
    <>
      {/* HERO */}
      <section className="bg-surface tech-grid-bg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-brand-red inline-block shrink-0" />
              <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
                {t.contactPage.kicker}
              </span>
            </div>
            <LanguageSwitcher lang={lang} onChangeLang={onChangeLang} variant="light" />
          </div>
          <h1 className="font-display text-display-lg text-on-surface max-w-3xl text-balance">
            {t.contactPage.title}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl text-pretty">
            {t.contactPage.subtitle}
          </p>
        </div>
      </section>

      {/* CONTACT GRID */}
      <section
        id="formulaire-contact"
        className="bg-surface-container-low border-b border-outline-variant scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* OFFICIAL CONTACT INFO */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-surface border border-outline-variant p-8 flex flex-col gap-6">
              <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
                {t.contactPage.officialTitle}
              </span>

              <div className="flex flex-col gap-2 border-b border-outline-variant pb-5">
                <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                  {t.contactPage.phonesLabel}
                </span>
                {COMPANY_INFO.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="font-headline text-headline-sm text-on-surface hover:text-deep-red tabular-nums inline-flex items-center gap-2 transition-colors duration-150 self-start"
                  >
                    <Phone className="w-4 h-4 text-deep-red shrink-0" aria-hidden="true" />
                    <span dir="ltr">{phone.display}</span>
                  </a>
                ))}
              </div>

              <div className="flex flex-col gap-2 border-b border-outline-variant pb-5">
                <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                  {t.contactPage.emailLabel}
                </span>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-headline text-headline-sm text-on-surface hover:text-deep-red inline-flex items-center gap-2 break-all transition-colors duration-150 self-start"
                >
                  <Mail className="w-4 h-4 text-deep-red shrink-0" aria-hidden="true" />
                  <span dir="ltr">{COMPANY_INFO.email}</span>
                </a>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                  {t.contactPage.locationLabel}
                </span>
                <div className="font-body text-body-md text-on-surface inline-flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-deep-red shrink-0 mt-1" aria-hidden="true" />
                  <span>{t.contactPage.locationValue}</span>
                </div>
              </div>
            </div>

            <div className="bg-charcoal text-inverse-on-surface p-8 flex flex-col gap-3">
              <span className="font-mono text-mono-sm text-light-gray uppercase tracking-widest">
                {t.contactPage.websiteLabel}
              </span>
              <span className="font-headline text-headline-sm text-inverse-on-surface" dir="ltr">
                {COMPANY_INFO.website}
              </span>
              <p className="font-body text-body-sm text-light-gray">{t.motto}</p>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="lg:col-span-7">
            <div className="bg-surface border border-outline-variant p-8 md:p-10">
              <h2 className="font-headline text-headline-md text-on-surface mb-2">
                {t.contactPage.formTitle}
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant mb-8">
                {t.contactPage.formSubtitle}
              </p>

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-on-surface">
                      {t.contactPage.fields.nameLabel}
                    </span>
                    <input
                      id="field-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      placeholder={t.contactPage.fields.namePlaceholder}
                      className={`w-full bg-surface border px-4 py-3 rounded-sm font-body text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-charcoal ${
                        errors.name ? 'border-error' : 'border-outline-variant'
                      }`}
                    />
                    {errors.name && (
                      <span role="alert" className="font-body text-body-sm text-error">
                        {errors.name}
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-on-surface">
                      {t.contactPage.fields.companyLabel}
                    </span>
                    <input
                      id="field-company"
                      name="company"
                      type="text"
                      value={form.company}
                      onChange={(e) => handleFieldChange('company', e.target.value)}
                      placeholder={t.contactPage.fields.companyPlaceholder}
                      className="w-full bg-surface border border-outline-variant focus:border-charcoal focus:outline-none px-4 py-3 rounded-sm font-body text-body-md text-on-surface placeholder:text-outline"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-on-surface">
                      {t.contactPage.fields.emailLabel}
                    </span>
                    <input
                      id="field-email"
                      name="email"
                      type="email"
                      dir="ltr"
                      required
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      placeholder={t.contactPage.fields.emailPlaceholder}
                      className={`w-full bg-surface border px-4 py-3 rounded-sm font-body text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-charcoal ${
                        errors.email ? 'border-error' : 'border-outline-variant'
                      }`}
                    />
                    {errors.email && (
                      <span role="alert" className="font-body text-body-sm text-error">
                        {errors.email}
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-on-surface">
                      {t.contactPage.fields.phoneLabel}
                    </span>
                    <input
                      id="field-phone"
                      name="phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={form.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder={t.contactPage.fields.phonePlaceholder}
                      className={`w-full bg-surface border px-4 py-3 rounded-sm font-body text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-charcoal ${
                        errors.phone ? 'border-error' : 'border-outline-variant'
                      }`}
                    />
                    {errors.phone && (
                      <span role="alert" className="font-body text-body-sm text-error">
                        {errors.phone}
                      </span>
                    )}
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-on-surface">
                    {t.contactPage.fields.typeLabel}
                  </span>
                  <select
                    id="field-type"
                    name="type"
                    required
                    value={form.type}
                    onChange={(e) => handleFieldChange('type', e.target.value)}
                    aria-invalid={Boolean(errors.type)}
                    className={`w-full bg-surface border px-4 py-3 rounded-sm font-body text-body-md text-on-surface focus:outline-none focus:border-charcoal ${
                      errors.type ? 'border-error' : 'border-outline-variant'
                    }`}
                  >
                    {t.contactPage.projectTypes.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {errors.type && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      {errors.type}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-on-surface">
                    {t.contactPage.fields.messageLabel}
                  </span>
                  <textarea
                    id="field-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    placeholder={t.contactPage.fields.messagePlaceholder}
                    className={`w-full bg-surface border px-4 py-3 rounded-sm font-body text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-charcoal ${
                      errors.message ? 'border-error' : 'border-outline-variant'
                    }`}
                  />
                  {errors.message && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      {errors.message}
                    </span>
                  )}
                </label>

                {hasSubmitError && (
                  <div
                    role="status"
                    className="p-4 border border-error bg-error-container text-on-error-container rounded-sm font-body text-body-sm flex items-start gap-3"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{t.contactPage.submitErrorBanner}</span>
                  </div>
                )}

                {submittedData && (
                  <div
                    role="status"
                    className="p-5 border border-success bg-surface-container-low text-on-surface rounded-sm font-body text-body-sm flex flex-col gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-success shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-1">
                        <span className="font-headline font-semibold text-body-md text-on-surface">
                          {t.contactPage.successTitlePrefix} ({submittedData.reference})
                        </span>
                        <p className="text-on-surface-variant">
                          {t.contactPage.successBodyPrefix}{' '}
                          <strong className="text-on-surface">{selectedTypeLabel}</strong>{' '}
                          {t.contactPage.successBodyMiddle}{' '}
                          <a
                            href={COMPANY_INFO.phones[0].href}
                            dir="ltr"
                            className="underline font-medium text-on-surface tabular-nums inline-block"
                          >
                            {COMPANY_INFO.phones[0].display}
                          </a>
                          .
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 ps-8">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 bg-charcoal text-inverse-on-surface hover:bg-brand-red px-4 py-2 rounded-sm font-label text-label-md transition-colors duration-150"
                      >
                        <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t.contactPage.openMailButton}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedData(null);
                          setForm({
                            name: '',
                            company: '',
                            email: '',
                            phone: '',
                            type: '',
                            message: '',
                          });
                        }}
                        className="border border-outline-variant hover:border-charcoal px-4 py-2 rounded-sm font-label text-label-md text-on-surface transition-colors duration-150 cursor-pointer"
                      >
                        {t.contactPage.newRequestButton}
                      </button>
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-3 bg-primary-container text-on-primary-container hover:bg-primary px-8 py-4 rounded-sm font-label text-label-lg transition-colors duration-150 cursor-pointer"
                  >
                    <span>{t.contactPage.submitButton}</span>
                    <Send className="w-4 h-4 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
