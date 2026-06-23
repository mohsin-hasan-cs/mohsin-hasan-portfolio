import { useState } from 'react';
import { PERSONAL, RESUME_URL, WEB3FORMS_KEY } from '../../data';
import { openResume } from '../../utils/resumeDownload';

function Toast({ status, onClose }) {
  if (status === 'idle' || status === 'sending') return null;

  const isSuccess = status === 'success';

  return (
    <div className={`toast toast--${status}`} role="alert" aria-live="polite">
      <div className="toast-icon">
        {isSuccess ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
          </svg>
        )}
      </div>
      <div className="toast-body">
        <p className="toast-title">{isSuccess ? 'Message sent!' : 'Something went wrong'}</p>
        <p className="toast-sub">
          {isSuccess
            ? "Thanks for reaching out — I'll get back to you soon."
            : 'Please try emailing me directly instead.'}
        </p>
      </div>
      <button className="toast-close" onClick={onClose} aria-label="Dismiss">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}

export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // If key not configured yet, fall back to mailto
    if (!WEB3FORMS_KEY || WEB3FORMS_KEY === 'YOUR_KEY_HERE') {
      const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
      const body    = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
      window.open(`mailto:${PERSONAL.email}?subject=${subject}&body=${body}`);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
      return;
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject:    `Portfolio contact from ${form.name}`,
          name:       form.name,
          email:      form.email,
          message:    form.message,
          botcheck:   '',
        }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }

    setTimeout(() => setStatus('idle'), 6000);
  };

  const handleResume = () => openResume(RESUME_URL);

  const isSending  = status === 'sending';
  const isDisabled = isSending || !form.name.trim() || !form.email.trim() || !form.message.trim();

  return (
    <>
      <Toast status={status} onClose={() => setStatus('idle')} />

      <section id="contact" className="section contact-section">
        <div className="section-header contact-header">
          <span className="section-eyebrow">What's next?</span>
          <h2 className="section-title contact-title">Let's build something great.</h2>
          <p className="contact-subtitle">
            I'm currently open to senior Angular roles. If you have a project or
            opportunity in mind — drop a message, I read every one.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-form-wrap card">
            <form onSubmit={handleSubmit} noValidate>
              {/* Honeypot for spam protection */}
              <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} />

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">NAME</label>
                  <input
                    id="contact-name" name="name" type="text"
                    className="form-input" placeholder="Your name"
                    value={form.name} onChange={handleChange}
                    required disabled={isSending}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">EMAIL</label>
                  <input
                    id="contact-email" name="email" type="email"
                    className="form-input" placeholder="you@company.com"
                    value={form.email} onChange={handleChange}
                    required disabled={isSending}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">MESSAGE</label>
                <textarea
                  id="contact-message" name="message"
                  className="form-input form-textarea"
                  placeholder="Tell me about the role or project..."
                  rows={5} value={form.message} onChange={handleChange}
                  required disabled={isSending}
                />
              </div>

              <div className="form-footer">
                <span className="form-alt-email">
                  Or email directly:{' '}
                  <a href={`mailto:${PERSONAL.email}`} className="form-email-link">
                    {PERSONAL.email}
                  </a>
                </span>
                <button type="submit" className="btn-send" disabled={isDisabled}>
                  {isSending ? (
                    <>
                      <span className="btn-spinner" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" />
                      </svg>
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          <div className="contact-aside">
            <div className="contact-links-card card">
              <h3 className="contact-links-title">Find me on</h3>
              <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
                </svg>
                <div>
                  <p className="contact-link-name">LinkedIn</p>
                  <p className="contact-link-sub">@mohsinhasan05</p>
                </div>
                <svg className="contact-link-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
              <a href={`mailto:${PERSONAL.email}`} className="contact-link-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6" />
                </svg>
                <div>
                  <p className="contact-link-name">Email</p>
                  <p className="contact-link-sub">{PERSONAL.email}</p>
                </div>
                <svg className="contact-link-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
            </div>

            <div className="resume-card card">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
              </svg>
              <div>
                <p className="resume-card-title">My Resume</p>
                <p className="resume-card-sub">Download my latest CV</p>
              </div>
              <button className="btn-resume-card" onClick={handleResume}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Download
              </button>
            </div>
          </div>
        </div>

        <div className="contact-footer">
          <div className="contact-footer-info">
            <span className="footer-location">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
              </svg>
              {PERSONAL.location} · Open to remote
            </span>
            <span className="footer-built">Designed &amp; built by {PERSONAL.name}</span>
          </div>
        </div>
      </section>
    </>
  );
}
