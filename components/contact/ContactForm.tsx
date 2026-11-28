'use client';

import React, { useState } from 'react';
import { CheckCircle2, Loader2, Send, AlertCircle } from 'lucide-react';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '', // anti-spam field (hidden from real users)
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/cms/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to send message.');
      }

      setStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        honeypot: '',
      });
    } catch (err: any) {
      console.error('Contact submission error:', err);
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please try again or reach out via direct email.');
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-6 shadow-xs">
      <div className="space-y-1">
        <h2 className="text-xl font-bold text-foreground uppercase tracking-tight">
          Send a Direct Message
        </h2>
        <p className="text-xs text-foreground-muted">
          Inquiries are received directly in the CMS inbox. Responses sent within 24 hours.
        </p>
      </div>

      {status === 'success' ? (
        <div className="p-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-950 dark:text-emerald-200 space-y-3">
          <div className="flex items-center gap-2 font-bold text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>Message Sent Successfully</span>
          </div>
          <p className="text-xs leading-relaxed text-emerald-900 dark:text-emerald-300">
            Thank you for reaching out. Muhammad Maruf has received your inquiry and will follow up promptly via email.
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs font-mono text-white transition-colors cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Honeypot anti-spam field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-honeypot">Website</label>
            <input
              type="text"
              id="contact-honeypot"
              name="honeypot"
              value={formData.honeypot}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="text-xs font-mono text-foreground font-semibold uppercase">
                Your Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Alex Henderson"
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-subtle border border-border text-foreground placeholder:text-foreground-subtle text-xs focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="text-xs font-mono text-foreground font-semibold uppercase">
                Your Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="alex@company.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-subtle border border-border text-foreground placeholder:text-foreground-subtle text-xs focus:outline-none focus:border-accent transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-subject" className="text-xs font-mono text-foreground font-semibold uppercase">
              Subject <span className="text-rose-500">*</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              value={formData.subject}
              onChange={handleChange}
              placeholder="e.g. Frontend Leadership Role / Contract Project"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-subtle border border-border text-foreground placeholder:text-foreground-subtle text-xs focus:outline-none focus:border-accent transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="text-xs font-mono text-foreground font-semibold uppercase">
              Message <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              value={formData.message}
              onChange={handleChange}
              placeholder="Describe the opportunity, role requirements, project scope, or questions..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-subtle border border-border text-foreground placeholder:text-foreground-subtle text-xs focus:outline-none focus:border-accent transition-colors resize-none"
            />
          </div>

          {status === 'error' && (
            <div className="p-3 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            id="contact-submit-btn"
            className="w-full py-3.5 px-4 rounded-xl bg-primary hover:opacity-90 text-primary-foreground font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-opacity disabled:opacity-50 shadow-xs cursor-pointer"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Transmitting Inquiry...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4 text-accent" />
                <span>Send Message Directly</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
