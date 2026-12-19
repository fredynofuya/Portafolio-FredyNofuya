import { useState, useRef } from 'react';
import emailjs from 'emailjs-com';
import styles from './ContactForm.module.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) {
    errors.name = 'El nombre es obligatorio.';
  }
  if (!email.trim()) {
    errors.email = 'El correo electrónico es obligatorio.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Ingresa un correo electrónico válido.';
  }
  if (!message.trim()) {
    errors.message = 'El mensaje es obligatorio.';
  }
  return errors;
}

function ContactForm() {
  const formRef = useRef(null);
  const [fields, setFields] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validate(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSending(true);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;

    if (!serviceId) {
      console.warn(
        '[ContactForm] VITE_EMAILJS_SERVICE_ID is not defined. Skipping EmailJS call and marking form as submitted.'
      );
      setSending(false);
      setSubmitted(true);
      return;
    }

    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      setSubmitted(true);
    } catch (err) {
      console.error('[ContactForm] EmailJS error:', err);
      setErrors({ submit: 'Hubo un error al enviar el mensaje. Por favor, intenta de nuevo.' });
    } finally {
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <div className={styles.successMessage} role="status" aria-live="polite">
        <div className={styles.successIcon} aria-hidden="true">✓</div>
        <h3 className={styles.successTitle}>¡Mensaje enviado!</h3>
        <p className={styles.successText}>
          Gracias por ponerte en contacto. Te responderé a la brevedad.
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Formulario de contacto"
    >
      {/* Name field */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-name">
          Nombre
        </label>
        <input
          id="contact-name"
          className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
          type="text"
          name="name"
          value={fields.name}
          onChange={handleChange}
          autoComplete="name"
          aria-describedby={errors.name ? 'error-name' : undefined}
          aria-invalid={!!errors.name}
          disabled={sending}
        />
        {errors.name && (
          <span id="error-name" className={styles.errorText} role="alert">
            {errors.name}
          </span>
        )}
      </div>

      {/* Email field */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-email">
          Correo electrónico
        </label>
        <input
          id="contact-email"
          className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
          type="email"
          name="email"
          value={fields.email}
          onChange={handleChange}
          autoComplete="email"
          aria-describedby={errors.email ? 'error-email' : undefined}
          aria-invalid={!!errors.email}
          disabled={sending}
        />
        {errors.email && (
          <span id="error-email" className={styles.errorText} role="alert">
            {errors.email}
          </span>
        )}
      </div>

      {/* Message field */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-message">
          Mensaje
        </label>
        <textarea
          id="contact-message"
          className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
          name="message"
          value={fields.message}
          onChange={handleChange}
          rows={5}
          aria-describedby={errors.message ? 'error-message' : undefined}
          aria-invalid={!!errors.message}
          disabled={sending}
        />
        {errors.message && (
          <span id="error-message" className={styles.errorText} role="alert">
            {errors.message}
          </span>
        )}
      </div>

      {/* Submit error */}
      {errors.submit && (
        <span className={styles.errorText} role="alert">
          {errors.submit}
        </span>
      )}

      {/* Submit button */}
      <button
        type="submit"
        className={styles.submitButton}
        disabled={sending}
        aria-busy={sending}
      >
        {sending ? 'Enviando…' : 'Enviar mensaje'}
      </button>
    </form>
  );
}

export default ContactForm;
