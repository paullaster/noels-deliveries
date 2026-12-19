'use client';

import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { buildWhatsAppOrderUrl, COMPANY_PHONE_DISPLAY } from '@/lib/format';

const DESTINATIONS = [
  'Nairobi — Household / Scheduled Route',
  'Nairobi — School / Institution Wholesale',
  'Kenya — Upcountry Courier',
  'International Air Freight / Travel Pack',
] as const;

export function InquiryForm() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [destination, setDestination] = useState<string>(DESTINATIONS[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name or institution.');
      return;
    }
    if (contact.trim().length < 7) {
      setError('Please provide a valid phone number or email address.');
      return;
    }
    if (notes.trim().length < 5) {
      setError('Please share the items or quantities you would like quoted.');
      return;
    }

    setError(null);
    const formatted = [
      `Wholesale / Delivery Inquiry — Noels Fish Delivery`,
      `Name / Organization: ${name.trim()}`,
      `Contact: ${contact.trim()}`,
      `Route / Destination: ${destination}`,
      `Requested Items: ${notes.trim()}`,
    ].join('\n');
    setSubmittedText(formatted);
  };

  if (submittedText) {
    return (
      <div className="rounded-2xl border border-[#c4dcf2] bg-white p-6 shadow-[0_18px_36px_-24px_rgba(0,68,133,0.35)] sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#d80063]" />
          <div>
            <p className="font-mono text-xs font-semibold text-[#00529e]">
              Inquiry Prepared
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#08192b]">
              Ready for Direct Dispatch Desk Confirmation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3f5872]">
              Tap below to open your pre-filled inquiry with our Nairobi
              dispatch team on WhatsApp ({COMPANY_PHONE_DISPLAY}).
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={buildWhatsAppOrderUrl(submittedText)}
            target="_blank"
            rel="noopener noreferrer"
            className="pink-action inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors"
          >
            <span>Send on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedText(null);
              setNotes('');
            }}
            className="inline-flex h-11 items-center rounded-lg border border-[#c4dcf2] px-4 text-sm font-medium text-[#3f5872] hover:bg-[#f0f6fc] hover:text-[#08192b]"
          >
            Edit Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-[#c4dcf2] bg-white p-6 shadow-[0_18px_36px_-24px_rgba(0,68,133,0.35)] sm:p-8"
      noValidate
    >
      <div>
        <h3 className="font-display text-xl font-semibold text-[#09090b]">
          Request a Delivery or Wholesale Quote
        </h3>
        <p className="mt-1 text-sm text-[#52525b]">
          For scheduled routes, institutional supply, or international luggage &amp;
          air-cargo packaging.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inq-name"
            className="block text-xs font-medium text-[#52525b]"
          >
            Your Name or Organization
          </label>
          <input
            id="inq-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Makadara Academy / Wanjiku M."
            className="mt-1.5 h-11 w-full rounded-lg border border-[#e4e4e7] px-3.5 text-sm text-[#09090b] placeholder:text-[#71717a] focus:border-[#0066c4] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="inq-contact"
            className="block text-xs font-medium text-[#52525b]"
          >
            Phone, WhatsApp, or Email
          </label>
          <input
            id="inq-contact"
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="+254 7... or email"
            className="mt-1.5 h-11 w-full rounded-lg border border-[#e4e4e7] px-3.5 text-sm text-[#09090b] placeholder:text-[#71717a] focus:border-[#0066c4] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="inq-dest"
          className="block text-xs font-medium text-[#52525b]"
        >
          Delivery Route or Destination
        </label>
        <select
          id="inq-dest"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="mt-1.5 h-11 w-full rounded-lg border border-[#e4e4e7] bg-white px-3.5 text-sm text-[#09090b] focus:border-[#0066c4] focus:outline-none"
        >
          {DESTINATIONS.map((dest) => (
            <option key={dest} value={dest}>
              {dest}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="inq-notes"
          className="block text-xs font-medium text-[#52525b]"
        >
          Products &amp; Quantities Needed
        </label>
        <textarea
          id="inq-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. 10 packs crispy whole tilapia (large), 5kg fresh fillet, 2 Kienyeji chickens, vacuum-sealed..."
          className="mt-1.5 w-full rounded-lg border border-[#e4e4e7] p-3.5 text-sm text-[#09090b] placeholder:text-[#71717a] focus:border-[#0066c4] focus:outline-none"
        />
      </div>

      {error && (
        <p className="text-xs font-medium text-[#0057a8]" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="pink-action inline-flex h-11 w-full items-center justify-center rounded-lg px-6 text-sm font-semibold transition-colors"
      >
        Prepare Dispatch Inquiry
      </button>
    </form>
  );
}
