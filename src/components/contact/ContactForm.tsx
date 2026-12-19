'use client';

import { useState, type FormEvent } from 'react';
import { siteConfig } from '@/config/site';
import { services } from '@/content/services';
import { BUDGET_RANGES, contactSchema } from '@/lib/contact-schema';
import styles from './ContactForm.module.scss';

interface FormState {
  name: string;
  email: string;
  company: string;
  country: string;
  timezone: string;
  service: string;
  budgetRange: string;
  message: string;
  website: string; // honeypot
}

const initialState: FormState = {
  name: '',
  email: '',
  company: '',
  country: '',
  timezone: '',
  service: '',
  budgetRange: '',
  message: '',
  website: '',
};

const TIMEZONE_OPTIONS = [
  'Flexible / Email only',
  'UTC / GMT (London, Lisbon)',
  'CET (UTC+1, Central Europe)',
  'EST / EDT (North America East)',
  'CST / CDT (North America Central)',
  'PST / PDT (North America West)',
  'IST (UTC+5:30, India)',
  'GST (UTC+4, Dubai)',
  'SGT / AEST (Asia-Pacific)',
] as const;

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});
    setSubmitted(false);

    const clientCheck = contactSchema.safeParse(form);
    if (!clientCheck.success) {
      const errors: Record<string, string> = {};
      for (const issue of clientCheck.error.issues) {
        const key = issue.path[0];
        if (typeof key === 'string' && !errors[key]) {
          errors[key] = issue.message;
        }
      }
      setFieldErrors(errors);
      setFormError('Please check the highlighted fields below.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setFormError(result.error ?? `Unable to send right now. Please email ${siteConfig.email}.`);
        return;
      }

      setSubmitted(true);
      setForm(initialState);
    } catch {
      setFormError(`Network error. Please try again or email ${siteConfig.email} directly.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {formError && (
        <div role="alert" className={styles.form__error}>
          {formError}
        </div>
      )}

      {submitted && (
        <div role="status" aria-live="polite" className={styles.form__status}>
          <p>
            Thank you. Your enquiry has been sent and a confirmation copy has been emailed to you.
            We reply within 1 business day.
          </p>
        </div>
      )}

      {/* Honeypot field */}
      <div className={styles.form__honeypot} aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className={styles.form__row}>
        <div className={styles.form__field}>
          <label htmlFor="contact-name" className={styles.form__label}>
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={styles.form__input}
          />
          {fieldErrors.name && (
            <span id="contact-name-error" className={styles['form__field-error']}>
              {fieldErrors.name}
            </span>
          )}
        </div>

        <div className={styles.form__field}>
          <label htmlFor="contact-email" className={styles.form__label}>
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={styles.form__input}
          />
          {fieldErrors.email && (
            <span id="contact-email-error" className={styles['form__field-error']}>
              {fieldErrors.email}
            </span>
          )}
        </div>
      </div>

      <div className={styles.form__row}>
        <div className={styles.form__field}>
          <label htmlFor="contact-company" className={styles.form__label}>
            Company (optional)
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className={styles.form__input}
          />
        </div>

        <div className={styles.form__field}>
          <label htmlFor="contact-country" className={styles.form__label}>
            Country (optional)
          </label>
          <input
            id="contact-country"
            name="country"
            type="text"
            autoComplete="country-name"
            placeholder="e.g. Australia, Germany, Singapore"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            className={styles.form__input}
          />
        </div>
      </div>

      <div className={styles.form__row}>
        <div className={styles.form__field}>
          <label htmlFor="contact-service" className={styles.form__label}>
            Service
          </label>
          <select
            id="contact-service"
            name="service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className={styles.form__select}
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Multiple / Not sure yet">Multiple / Not sure yet</option>
          </select>
        </div>

        <div className={styles.form__field}>
          <label htmlFor="contact-budget" className={styles.form__label}>
            Budget range
          </label>
          <select
            id="contact-budget"
            name="budgetRange"
            value={form.budgetRange}
            onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
            className={styles.form__select}
          >
            <option value="">Select a budget range</option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.form__field}>
        <label htmlFor="contact-timezone" className={styles.form__label}>
          Preferred call time zone
        </label>
        <select
          id="contact-timezone"
          name="timezone"
          value={form.timezone}
          onChange={(e) => setForm({ ...form, timezone: e.target.value })}
          className={styles.form__select}
        >
          <option value="">Select a time zone</option>
          {TIMEZONE_OPTIONS.map((tz) => (
            <option key={tz} value={tz}>
              {tz}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.form__field}>
        <label htmlFor="contact-message" className={styles.form__label}>
          Project details <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
          placeholder="Tell us what you are looking to build or improve, and your target timeline."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={styles.form__textarea}
        />
        {fieldErrors.message && (
          <span id="contact-message-error" className={styles['form__field-error']}>
            {fieldErrors.message}
          </span>
        )}
      </div>

      <button type="submit" disabled={submitting} className={styles.form__submit}>
        {submitting ? 'Sending...' : 'Send Enquiry'}
      </button>
    </form>
  );
}
