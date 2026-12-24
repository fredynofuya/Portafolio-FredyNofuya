import { useState, useRef } from 'react';
import emailjs from 'emailjs-com';
import { useLang } from '../../context/LanguageContext.jsx';
import { t } from '../../data/translations.js';
import styles from './ContactForm.module.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ContactForm() {
  const formRef = useRef(null);
  const { lang } = useLang();
  const f = t.contact.form;

  const [fields, setFields]   = useState({ name: '', email: '', message: '' });
  const [errors, setErrors]   = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  function validate({ name, email, message }) {
    const errs = {};
    if (!name.trim())                        errs.name    = f.errName[lang];
    if (!email.trim())                       errs.email   = f.errEmail[lang];
    else if (!EMAIL_REGEX.test(email))       errs.email   = f.errEmailFmt[lang];
    if (!message.trim())                     errs.message = f.errMessage[lang];
    return errs;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(fields);
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }

    setSending(true);
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;

    if (!serviceId) {
      setSending(false);
      setSubmitted(true);
      return;
    }

    try {
      await emailjs.sendForm(serviceId, import.meta.env.VITE_EMAILJS_TEMPLATE_ID, formRef.current, import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
      setSubmitted(true);
    } catch (err) {
      console.error('[ContactForm] EmailJS error:', err);
      setErrors({ submit: f.errSubmit[lang] });
    } finally {
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <div className={styles.successMessage} role="status" aria-live="polite">
        <div className={styles.successIcon} aria-hidden="true">✓</div>
        <h3 className={styles.successTitle}>{f.successTitle[lang]}</h3>
        <p className={styles.successText}>{f.successText[lang]}</p>
      </div>
    );
  }

  return (
    <form ref={formRef} className={styles.form} onSubmit={handleSubmit} noValidate aria-label={t.contact.title[lang]}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-name">{f.name[lang]}</label>
        <input
          id="contact-name"
          className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
          type="text" name="name" value={fields.name} onChange={handleChange}
          autoComplete="name"
          aria-describedby={errors.name ? 'error-name' : undefined}
          aria-invalid={!!errors.name} disabled={sending}
        />
        {errors.name && <span id="error-name" className={styles.errorText} role="alert">{errors.name}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-email">{f.email[lang]}</label>
        <input
          id="contact-email"
          className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
          type="email" name="email" value={fields.email} onChange={handleChange}
          autoComplete="email"
          aria-describedby={errors.email ? 'error-email' : undefined}
          aria-invalid={!!errors.email} disabled={sending}
        />
        {errors.email && <span id="error-email" className={styles.errorText} role="alert">{errors.email}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-message">{f.message[lang]}</label>
        <textarea
          id="contact-message"
          className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
          name="message" value={fields.message} onChange={handleChange} rows={5}
          aria-describedby={errors.message ? 'error-message' : undefined}
          aria-invalid={!!errors.message} disabled={sending}
        />
        {errors.message && <span id="error-message" className={styles.errorText} role="alert">{errors.message}</span>}
      </div>

      {errors.submit && <span className={styles.errorText} role="alert">{errors.submit}</span>}

      <button type="submit" className={styles.submitButton} disabled={sending} aria-busy={sending}>
        {sending ? f.sending[lang] : f.submit[lang]}
      </button>
    </form>
  );
}

export default ContactForm;
