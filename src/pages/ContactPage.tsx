import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';

const FAQS = [
  {
    q: 'How does the 7-day easy return policy work?',
    a: 'All unworn NORA items with original tags may be returned or exchanged within 7 days of delivery with complimentary courier pickup.',
  },
  {
    q: 'How do NORA winter hoodies fit?',
    a: 'Our IceBreeze and WarmNest hoodies feature a tailored relaxed drape. Take your usual size for a clean silhouette or size up for heavy layering.',
  },
  {
    q: 'How do I care for HeatSole suede boots?',
    a: 'Use a dry suede brush after snowy walks and allow boots to air-dry naturally away from radiators.',
  },
];

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Sizing & Fit Advice');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || message.trim().length < 10) {
      setError('Please enter your name, a valid email address, and a brief message (at least 10 characters).');
      return;
    }
    setError(null);
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
      >
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-[#1E1410] text-[#FAF6F0] p-7 sm:p-9">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8B8]">Client Concierge</p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium">Contact NORA</h1>
            <p className="mt-3 text-sm text-[#D6C8B8] leading-relaxed">
              Questions about garment measurements, order status, or winter material care? Our atelier team responds within one business day.
            </p>

            <div className="mt-8 space-y-4 text-sm text-[#FAF6F0]/90">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#B87D4B] mt-0.5 shrink-0" />
                <span>42 Kronprinsensgade, 1114 Copenhagen, Denmark</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#B87D4B] shrink-0" />
                <span>concierge@nora-atelier.example</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#B87D4B] shrink-0" />
                <span className="tabular-nums">+45 33 14 82 90</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-[#B87D4B] shrink-0" />
                <span>Mon–Sat · 09:00 – 18:00 CET</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-[#FAF6F0] border border-[#1E1410]/10 p-7 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#1E1410]">Frequently Asked</h2>
            <div className="divide-y divide-[#1E1410]/10">
              {FAQS.map((item) => (
                <div key={item.q} className="py-3.5 first:pt-1 last:pb-0">
                  <h3 className="text-sm font-semibold text-[#1E1410]">{item.q}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C4D43]">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-[#FAF6F0] border border-[#1E1410]/10 p-7 sm:p-10">
          <h2 className="font-display text-3xl font-semibold text-[#1E1410]">Send a Note</h2>
          <p className="mt-2 text-sm text-[#5C4D43]">
            Share your inquiry below and a specialist will follow up directly.
          </p>

          {submitted ? (
            <div className="mt-8 rounded-2xl bg-[#EDE6DC] p-8 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-[#9A5B2A]" />
              <h3 className="mt-3 font-display text-2xl font-semibold text-[#1E1410]">Message Received</h3>
              <p className="mt-2 text-sm text-[#5C4D43]">
                Thank you for reaching out to NORA Concierge. We will reply shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 h-11 rounded-xl bg-[#1E1410] px-6 text-sm font-medium text-[#FAF6F0]"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#1E1410] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Clara Lindqvist"
                    className="h-11 w-full rounded-xl border border-[#1E1410]/20 bg-white/80 px-4 text-sm text-[#1E1410] focus:border-[#1E1410] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#1E1410] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="clara@domain.com"
                    className="h-11 w-full rounded-xl border border-[#1E1410]/20 bg-white/80 px-4 text-sm text-[#1E1410] focus:border-[#1E1410] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#1E1410] mb-1.5">
                  Subject
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#1E1410]/20 bg-white/80 px-4 text-sm text-[#1E1410] focus:border-[#1E1410] focus:outline-none"
                >
                  <option>Sizing & Fit Advice</option>
                  <option>Order & Shipping Inquiry</option>
                  <option>7-Day Return Request</option>
                  <option>Atelier Appointments</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#1E1410] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help with your winter wardrobe?"
                  className="w-full rounded-xl border border-[#1E1410]/20 bg-white/80 p-4 text-sm text-[#1E1410] focus:border-[#1E1410] focus:outline-none"
                />
              </div>

              {error && <p className="text-xs font-medium text-[#9B2C2C]">{error}</p>}

              <button
                type="submit"
                className="h-12 rounded-xl bg-[#1E1410] px-8 text-sm font-semibold text-[#FAF6F0] hover:bg-[#34241D] transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};
