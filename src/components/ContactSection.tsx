"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BRAND } from "@/data/brand";
import {
  EVENT_TYPES,
  SERVICE_OPTIONS,
  buildEnquiryDispatchLinks,
  enquirySchema,
} from "@/lib/validation";
import { setupSectionReveals } from "@/lib/reveal";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { MagneticButton } from "./MagneticButton";

interface ContactSectionProps {
  preselectedServices: string[];
  onClearPreselected?: () => void;
}

interface SubmitResult {
  ok: boolean;
  referenceId?: string;
  emailDispatched?: boolean;
  message: string;
  whatsappHref?: string;
  mailtoHref?: string;
}

export function ContactSection({
  preselectedServices,
}: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const fullNameRef = useRef<HTMLInputElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [eventType, setEventType] = useState<string>(EVENT_TYPES[0]);
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [servicesRequired, setServicesRequired] = useState<string[]>([
    "Wedding Decoration",
  ]);
  const [additionalRequirements, setAdditionalRequirements] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<SubmitResult | null>(null);

  useEffect(() => {
    if (preselectedServices.length > 0) {
      setServicesRequired((prev) =>
        Array.from(new Set([...prev, ...preselectedServices]))
      );
    }
  }, [preselectedServices]);

  useEffect(() => {
    return setupSectionReveals(
      sectionRef.current,
      [{ selector: ".contact-reveal", y: 24, stagger: 0.08 }],
      reducedMotion
    );
  }, [reducedMotion]);

  const toggleService = (service: string) => {
    setServicesRequired((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.servicesRequired;
      return next;
    });
  };

  const handleFocusForm = () => {
    fullNameRef.current?.focus();
    fullNameRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitResult(null);

    const payload = {
      fullName,
      phone,
      email,
      eventType,
      eventDate,
      eventLocation,
      servicesRequired,
      additionalRequirements,
    };

    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!errors[key]) errors[key] = issue.message;
      }
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const json = (await response.json()) as SubmitResult & {
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        const fallbackLinks = !json.fieldErrors
          ? buildEnquiryDispatchLinks(parsed.data, json.referenceId)
          : null;
        setSubmitResult({
          ok: false,
          referenceId: json.referenceId,
          whatsappHref: json.whatsappHref || fallbackLinks?.whatsappHref,
          mailtoHref: json.mailtoHref || fallbackLinks?.mailtoHref,
          message:
            json.message ||
            "Unable to process your enquiry right now. Please tap WhatsApp or Email below to send your details directly.",
        });
        return;
      }

      setSubmitResult(json);
      setFullName("");
      setPhone("");
      setEmail("");
      setEventDate("");
      setEventLocation("");
      setAdditionalRequirements("");
    } catch {
      const fallbackLinks = buildEnquiryDispatchLinks(parsed.data);
      setSubmitResult({
        ok: false,
        whatsappHref: fallbackLinks.whatsappHref,
        mailtoHref: fallbackLinks.mailtoHref,
        message:
          "Network error while contacting the booking server. Tap WhatsApp or Email below to send your completed enquiry immediately.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-gold/20 bg-gradient-to-b from-obsidian to-midnight py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left: Direct Contact Channels & Action Buttons */}
          <div className="lg:col-span-5">
            <div className="contact-reveal flex items-center gap-3">
              <span className="text-[11px] font-bold tracking-[0.28em] text-gold uppercase">
                Contact &amp; Booking
              </span>
              <span className="h-[1px] w-16 bg-gold/60" />
            </div>

            <h2 className="contact-reveal mt-4 font-display text-4xl leading-[1.02] font-semibold text-ivory sm:text-5xl">
              LET&apos;S MAKE YOUR NEXT EVENT
              <span className="mt-1 block italic text-gold">
                UNFORGETTABLE.
              </span>
            </h2>

            <p className="contact-reveal mt-5 text-base leading-relaxed text-ivory/80">
              Tell us what you&apos;re celebrating. Let&apos;s create something
              extraordinary together.
            </p>

            {/* 4 Primary Action Buttons */}
            <div className="contact-reveal mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <MagneticButton
                href={`tel:${BRAND.phones[0].raw}`}
                cursorLabel="CALL"
                className="rounded-full bg-gold px-5 py-3.5 text-xs font-bold tracking-[0.16em] text-midnight uppercase hover:bg-champagne"
              >
                <Phone className="mr-2 h-4 w-4" />
                <span>CALL NOW</span>
              </MagneticButton>

              <MagneticButton
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                cursorLabel="CHAT"
                className="rounded-full border border-gold bg-midnight px-5 py-3.5 text-xs font-bold tracking-[0.16em] text-gold uppercase hover:bg-gold hover:text-midnight"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                <span>WHATSAPP US</span>
              </MagneticButton>

              <button
                type="button"
                onClick={handleFocusForm}
                className="inline-flex items-center justify-center rounded-full border border-champagne/35 bg-obsidian px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-champagne uppercase transition-colors hover:border-gold hover:text-gold"
              >
                <Send className="mr-2 h-4 w-4 text-gold" />
                <span>SEND AN ENQUIRY</span>
              </button>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-champagne/35 bg-obsidian px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-champagne uppercase transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram className="mr-2 h-4 w-4 text-gold" />
                <span>FOLLOW ON INSTAGRAM</span>
              </a>
            </div>

            {/* Direct Contact Details Panel */}
            <div className="contact-reveal mt-10 space-y-5 rounded-3xl border border-gold/20 bg-midnight/85 p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.22em] text-gold uppercase">
                    Phone &amp; WhatsApp
                  </p>
                  <div className="mt-1 flex flex-col gap-1 text-base font-medium text-ivory">
                    {BRAND.phones.map((phone) => (
                      <a
                        key={phone.raw}
                        href={`tel:${phone.raw}`}
                        className="transition-colors hover:text-gold"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-ivory/10 pt-5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.22em] text-gold uppercase">
                    Email Address
                  </p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="mt-1 block text-base font-medium break-all text-ivory transition-colors hover:text-gold"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-ivory/10 pt-5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
                  <Instagram className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.22em] text-gold uppercase">
                    Instagram
                  </p>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-base font-medium text-ivory transition-colors hover:text-gold"
                  >
                    {BRAND.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-ivory/10 pt-5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.22em] text-gold uppercase">
                    Service Locations
                  </p>
                  <p className="mt-1 text-base font-medium text-ivory">
                    Karnataka | Kerala
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Structured Event Enquiry Form */}
          <div className="contact-reveal lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-gold/25 bg-midnight p-6 shadow-2xl sm:p-10"
            >
              <div className="mb-8 border-b border-gold/15 pb-5">
                <span className="text-[11px] font-bold tracking-[0.24em] text-gold uppercase">
                  Plan Your Celebration
                </span>
                <h3 className="mt-1 font-display text-3xl font-semibold text-ivory">
                  Event Enquiry Form
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-[11px] font-semibold tracking-[0.18em] text-champagne uppercase"
                  >
                    Full Name *
                  </label>
                  <input
                    ref={fullNameRef}
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-xl border border-gold/25 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs text-orange">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-[11px] font-semibold tracking-[0.18em] text-champagne uppercase"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-2 w-full rounded-xl border border-gold/25 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-xs text-orange">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[11px] font-semibold tracking-[0.18em] text-champagne uppercase"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-gold/25 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-orange">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                {/* Event Type */}
                <div>
                  <label
                    htmlFor="eventType"
                    className="block text-[11px] font-semibold tracking-[0.18em] text-champagne uppercase"
                  >
                    Event Type *
                  </label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-gold/25 bg-obsidian px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.eventType && (
                    <p className="mt-1.5 text-xs text-orange">
                      {fieldErrors.eventType}
                    </p>
                  )}
                </div>

                {/* Event Date */}
                <div>
                  <label
                    htmlFor="eventDate"
                    className="block text-[11px] font-semibold tracking-[0.18em] text-champagne uppercase"
                  >
                    Event Date *
                  </label>
                  <input
                    id="eventDate"
                    name="eventDate"
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-gold/25 bg-obsidian px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                  />
                  {fieldErrors.eventDate && (
                    <p className="mt-1.5 text-xs text-orange">
                      {fieldErrors.eventDate}
                    </p>
                  )}
                </div>

                {/* Event Location */}
                <div>
                  <label
                    htmlFor="eventLocation"
                    className="block text-[11px] font-semibold tracking-[0.18em] text-champagne uppercase"
                  >
                    Event Location *
                  </label>
                  <input
                    id="eventLocation"
                    name="eventLocation"
                    type="text"
                    required
                    value={eventLocation}
                    onChange={(e) => setEventLocation(e.target.value)}
                    placeholder="City & Venue (Karnataka / Kerala)"
                    className="mt-2 w-full rounded-xl border border-gold/25 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
                  />
                  {fieldErrors.eventLocation && (
                    <p className="mt-1.5 text-xs text-orange">
                      {fieldErrors.eventLocation}
                    </p>
                  )}
                </div>
              </div>

              {/* Services Required Multi-Select */}
              <div className="mt-6">
                <span className="block text-[11px] font-semibold tracking-[0.18em] text-champagne uppercase">
                  Services Required * (Select all that apply)
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((service) => {
                    const checked = servicesRequired.includes(service);
                    return (
                      <button
                        key={service}
                        type="button"
                        onClick={() => toggleService(service)}
                        aria-pressed={checked}
                        className={`rounded-full px-3.5 py-2 text-xs font-medium transition-all duration-200 ${
                          checked
                            ? "border border-gold bg-gold text-midnight font-semibold"
                            : "border border-gold/25 bg-obsidian text-ivory/80 hover:border-gold/60 hover:text-champagne"
                        }`}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
                {fieldErrors.servicesRequired && (
                  <p className="mt-2 text-xs text-orange">
                    {fieldErrors.servicesRequired}
                  </p>
                )}
              </div>

              {/* Additional Requirements */}
              <div className="mt-6">
                <label
                  htmlFor="additionalRequirements"
                  className="block text-[11px] font-semibold tracking-[0.18em] text-champagne uppercase"
                >
                  Additional Requirements
                </label>
                <textarea
                  id="additionalRequirements"
                  name="additionalRequirements"
                  rows={4}
                  value={additionalRequirements}
                  onChange={(e) => setAdditionalRequirements(e.target.value)}
                  placeholder="Share estimated guest count, theme preferences, preferred SFX cues, or live food counter selections..."
                  className="mt-2 w-full rounded-xl border border-gold/25 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
                />
              </div>

              {/* Submit Feedback Banner */}
              {submitResult && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-6 rounded-2xl border p-4 text-sm ${
                    submitResult.ok
                      ? "border-gold/50 bg-gold/10 text-champagne"
                      : "border-orange/60 bg-burgundy/40 text-ivory"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {submitResult.ok ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
                    )}
                    <div className="space-y-3">
                      <p className="leading-relaxed">{submitResult.message}</p>
                      {(submitResult.whatsappHref ||
                        submitResult.mailtoHref) && (
                          <div className="flex flex-wrap gap-2.5">
                            {submitResult.whatsappHref && (
                              <a
                                href={submitResult.whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-[11px] font-bold tracking-[0.14em] text-midnight uppercase hover:bg-champagne"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                                <span>Send via WhatsApp Now</span>
                              </a>
                            )}
                            {submitResult.mailtoHref && (
                              <a
                                href={submitResult.mailtoHref}
                                className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-champagne uppercase hover:bg-gold/15"
                              >
                                <Mail className="h-3.5 w-3.5" />
                                <span>Open Email Draft</span>
                              </a>
                            )}
                          </div>
                        )}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8">
                <MagneticButton
                  type="submit"
                  disabled={submitting}
                  cursorLabel="SEND"
                  className="w-full rounded-full bg-gold px-8 py-4 text-xs font-bold tracking-[0.2em] text-midnight uppercase shadow-[0_12px_32px_rgba(239,175,50,0.25)] hover:bg-champagne disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      <span>Submitting Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      <span>SUBMIT EVENT ENQUIRY</span>
                    </>
                  )}
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
