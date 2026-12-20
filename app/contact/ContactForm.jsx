"use client";

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import emailjs from 'emailjs-com';
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from "../../components/ui/select";

const ContactForm = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <FormContent />
    </Suspense>
  );
};

const FormContent = () => {
  const searchParams = useSearchParams();
  const service = searchParams.get('service');

  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: '',
    service: service || '',
    message: ''
  });

  useEffect(() => {
    if (service) {
      setFormData(prevState => ({
        ...prevState,
        service: service
      }));
    }
  }, [service]);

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

  const handleSelectChange = (value) => {
    setFormData({
      ...formData,
      service: value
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
      setFormData({
        firstname: '',
        lastname: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
      setStatus('success');
    })
    .catch((err) => {
      console.error('Contact form failed to send', err);
      setStatus('error');
    });
  };

  return (
    <form className="flex flex-col gap-6 p-10 bg-[#27272c] rounded-xl" onSubmit={handleSubmit}>
      <h1 className="text-4xl text-accent">{`Let's work together`}</h1>
      <p className="text-white/60">
        Whether you have a project in mind, need some expert advice, or just want to chat about the latest in tech and UI/UX design, I'm here to help. Feel free to reach out, and I'll get back to you as soon as possible!
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <label className="flex flex-col gap-2">
          <span className="text-sm text-white/60">First name</span>
          <Input type="text" name="firstname" autoComplete="given-name" value={formData.firstname} onChange={handleChange} />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm text-white/60">Last name</span>
          <Input type="text" name="lastname" autoComplete="family-name" value={formData.lastname} onChange={handleChange} />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm text-white/60">Email</span>
          <Input type="email" name="email" required autoComplete="email" value={formData.email} onChange={handleChange} />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm text-white/60">Phone (optional)</span>
          <Input type="tel" name="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} />
        </label>
      </div>
      <Select value={formData.service} onValueChange={handleSelectChange}>
        <SelectTrigger className="w-full" aria-label="Topic">
          <SelectValue placeholder="Select a service" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Select a service</SelectLabel>
            <SelectItem value="Web Development">Web Development</SelectItem>
            <SelectItem value="UI/UX">UI/UX</SelectItem>
            <SelectItem value="Technical Consulting">Technical Consulting</SelectItem>
            <SelectItem value="Product Management">Product Management</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <label className="flex flex-col gap-2">
        <span className="text-sm text-white/60">Message</span>
        <Textarea
          className="h-[200px]"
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
