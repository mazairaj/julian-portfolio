"use client";

import React, { useState, useEffect, useRef } from 'react';
import emailjs from 'emailjs-com';
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";

// Simplified in the 2026-12 redesign: no phone or service fields (Services was retired).
// phone/service stay in the payload as empty strings so the existing EmailJS template keeps working.
const EMPTY = { firstname: '', lastname: '', email: '', phone: '', service: '', message: '' };

const ContactForm = () => {
  const [formData, setFormData] = useState(EMPTY);

  // idle | sending | success | error
  const [status, setStatus] = useState('idle');
  const statusRef = useRef(null);

  useEffect(() => {
    if (status === 'success' || status === 'error') statusRef.current?.focus();
  }, [status]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    emailjs.send(
      process.env.NEXT_PUBLIC_SERVICE_ID,
      process.env.NEXT_PUBLIC_TEMPLATE_ID,
      formData,
      process.env.NEXT_PUBLIC_USER_ID,
    ).then((response) => {
      setFormData(EMPTY);
      setStatus('success');
    })
    .catch((err) => {
      console.error('Contact form failed to send', err);
      setStatus('error');
    });
  };

  return (
    <form aria-labelledby="contact-form-title" className="flex flex-col gap-6 p-6 xl:p-10 bg-[#232329] rounded-xl border border-white/10" onSubmit={handleSubmit}>
      <h2 id="contact-form-title" className="text-lg font-semibold">Send a message</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <label className="flex flex-col gap-2">
          <span className="text-sm text-white/60">First name</span>
          <Input type="text" name="firstname" autoComplete="given-name" value={formData.firstname} onChange={handleChange} />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm text-white/60">Last name</span>
          <Input type="text" name="lastname" autoComplete="family-name" value={formData.lastname} onChange={handleChange} />
        </label>
        <label className="flex flex-col gap-2 md:col-span-2">
          <span className="text-sm text-white/60">Email</span>
          <Input type="email" name="email" required autoComplete="email" value={formData.email} onChange={handleChange} />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="text-sm text-white/60">Message</span>
        <Textarea
          className="h-[180px]"
          name="message"
          required
          value={formData.message}
          onChange={handleChange}
        />
      </label>
      <div className="flex flex-col xl:flex-row xl:items-center gap-4">
        <Button size="md" className="max-w-40" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </Button>
        <p
          ref={statusRef}
          tabIndex={-1}
          role="status"
          aria-live="polite"
          className={status === 'error' ? 'text-red-400' : 'text-accent'}
        >
          {status === 'success' && 'Thanks, your message is on its way. I\'ll reply by email.'}
          {status === 'error' && 'Something went wrong. Please email me directly at julian.mazaira@gmail.com.'}
        </p>
      </div>
    </form>
  );
};

export default ContactForm;
