"use client";

import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";

// Simplified in the 2026-12 redesign: no phone or service fields (Services was retired).
// phone/service stay in the payload as empty strings so the existing EmailJS template keeps working.
const EMPTY = { firstname: '', lastname: '', email: '', phone: '', service: '', message: '' };

const EMAIL = 'julian.mazaira@gmail.com';
const SERVICE_ID = process.env.NEXT_PUBLIC_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_USER_ID;
const CONFIGURED = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

// Spam friction (audit 2026-12-22). The EmailJS dashboard settings (allowed origins,
// rate limit) are the real boundary; these only stop simple bots and repeat clicks.
const MIN_FILL_MS = 3000; // faster than this from page load is treated as a bot
const THROTTLE_MS = 30000; // one successful send per browser every 30 seconds
const LAST_SENT_KEY = 'contact:lastSent';
const LIMITS = { firstname: 80, lastname: 80, email: 254, message: 5000 };

const readLastSent = () => {
  try { return Number(window.localStorage.getItem(LAST_SENT_KEY)) || 0; } catch { return 0; }
};
const writeLastSent = () => {
  try { window.localStorage.setItem(LAST_SENT_KEY, String(Date.now())); } catch { /* storage blocked */ }
};

const EmailLink = () => (
  <a href={`mailto:${EMAIL}`} className="underline underline-offset-4 hover:text-accent transition-colors break-all">
    {EMAIL}
  </a>
);

const ContactForm = () => {
  const [formData, setFormData] = useState(EMPTY);
  const [company, setCompany] = useState(''); // honeypot, hidden from people

  // idle | sending | success | error | throttled
  const [status, setStatus] = useState('idle');
  const statusRef = useRef(null);
  const loadedAt = useRef(0);

  useEffect(() => { loadedAt.current = Date.now(); }, []);

  useEffect(() => {
    if (status !== 'idle' && status !== 'sending') statusRef.current?.focus();
  }, [status]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    e.target.setCustomValidity('');
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    // Bots: pretend it worked and send nothing.
    if (company || Date.now() - loadedAt.current < MIN_FILL_MS) {
      setFormData(EMPTY);
      setStatus('success');
      return;
    }

    if (Date.now() - readLastSent() < THROTTLE_MS) {
      setStatus('throttled');
      return;
    }

    const params = Object.fromEntries(
      Object.entries(formData).map(([k, v]) => [k, v.trim().slice(0, LIMITS[k] ?? 0)])
    );
    if (!params.email || !params.message) {
      // Whitespace-only input passes native `required`; flag it the same way.
      const field = e.currentTarget.elements[params.email ? 'message' : 'email'];
      field.setCustomValidity('Please fill out this field.');
      field.reportValidity();
      return;
    }

    setStatus('sending');
    emailjs.send(SERVICE_ID, TEMPLATE_ID, params, {
      publicKey: PUBLIC_KEY,
      blockHeadless: true,
    }).then(() => {
      writeLastSent();
      setFormData(EMPTY);
      setStatus('success');
    })
    .catch((err) => {
      console.error('Contact form failed to send', err);
      setStatus(err?.status === 429 ? 'throttled' : 'error');
    });
  };

  if (!CONFIGURED) {
    return (
      <div className="flex flex-col gap-4 p-6 xl:p-10 bg-[#232329] rounded-xl border border-white/10">
        <h2 className="text-lg font-semibold">Send a message</h2>
        <p className="text-white/80">
          The form isn&apos;t available right now. Please email me at <EmailLink />.
        </p>
      </div>
    );
  }

  return (
    <form aria-labelledby="contact-form-title" className="flex flex-col gap-6 p-6 xl:p-10 bg-[#232329] rounded-xl border border-white/10" onSubmit={handleSubmit}>
      <h2 id="contact-form-title" className="text-lg font-semibold">Send a message</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <label className="flex flex-col gap-2">
          <span className="text-sm text-white/60">First name (optional)</span>
          <Input type="text" name="firstname" autoComplete="given-name" maxLength={LIMITS.firstname} value={formData.firstname} onChange={handleChange} />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm text-white/60">Last name (optional)</span>
          <Input type="text" name="lastname" autoComplete="family-name" maxLength={LIMITS.lastname} value={formData.lastname} onChange={handleChange} />
        </label>
        <label className="flex flex-col gap-2 md:col-span-2">
          <span className="text-sm text-white/60">Email</span>
          <Input type="email" name="email" required autoComplete="email" maxLength={LIMITS.email} value={formData.email} onChange={handleChange} />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="text-sm text-white/60">Message</span>
        <Textarea
          className="h-[180px]"
          name="message"
          required
          maxLength={LIMITS.message}
          value={formData.message}
          onChange={handleChange}
        />
      </label>
      {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
        </label>
      </div>
      <div className="flex flex-col xl:flex-row xl:items-center gap-4">
        <Button size="md" className="max-w-40" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </Button>
        <p
          ref={statusRef}
          tabIndex={-1}
          role="status"
          aria-live="polite"
          className={status === 'success' ? 'text-accent' : 'text-red-400'}
        >
          {status === 'success' && 'Thanks, your message is on its way. I\'ll reply by email.'}
          {status === 'error' && <>Something went wrong. Please email me directly at <EmailLink />.</>}
          {status === 'throttled' && 'You just sent a message. Please wait a moment before sending another.'}
        </p>
      </div>
    </form>
  );
};

export default ContactForm;
