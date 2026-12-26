import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import { PROFILE } from "../data/portfolio";
import Reveal from "./Reveal";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', text: string }
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (field, value) => {
    let succeeded = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(value);
        succeeded = true;
      } catch {
        succeeded = false;
      }
    }

    if (!succeeded) {
      try {
        const temp = document.createElement("textarea");
        temp.value = value;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        succeeded = document.execCommand("copy");
        document.body.removeChild(temp);
      } catch {
        succeeded = false;
      }
    }

    if (succeeded) {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setStatus(null);

    emailjs
      .send(
        "service_5rl530t",
        "template_ix0u2ot",
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          message: formData.message.trim(),
        },
        "sQDmlVlBG6AsbKQOD",
      )
      .then(() => {
        setFormData({ name: "", email: "", message: "" });
        setStatus({
          type: "success",
          text: "Thanks for reaching out! Your message has been sent successfully.",
        });
      })
      .catch(() => {
        setStatus({
          type: "error",
          text: "Couldn't send your message right now. Please email me directly instead.",
        });
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    if (status) setStatus(null);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-ink/10 bg-[#F0ECE3] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column — Contact Details */}
          <Reveal className="space-y-8 lg:col-span-5">
            <div>
              <span className="eyebrow text-brass-dark">Contact</span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
                Let&apos;s build something meaningful together.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Open to discussing React development roles, B2B SaaS products,
                or freelance collaborations. Drop a note and I&apos;ll respond as
                soon as possible.
              </p>
            </div>

            <div className="space-y-4">
              {/* Screen-reader live announcement for copy feedback */}
              <span className="sr-only" aria-live="polite">
                {copiedField === "email"
                  ? "Email address copied to clipboard"
                  : copiedField === "phone"
                    ? "Phone number copied to clipboard"
                    : ""}
              </span>

              {/* Email Card with Copy Action */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-ink/10 bg-paper-pure p-5 shadow-sm transition-colors hover:border-brass/40">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-4"
                  data-testid="contact-mail"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brass/30 bg-paper-warm text-brass-dark">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-ink sm:text-base">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("email", PROFILE.email)}
                  aria-label={
                    copiedField === "email"
                      ? "Email address copied"
                      : "Copy email address"
                  }
                  className={`inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                    copiedField === "email"
                      ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                      : "border-ink/10 text-slate-500 hover:border-brass hover:text-brass-dark"
                  }`}
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Phone Card with Copy Action */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-ink/10 bg-paper-pure p-5 shadow-sm transition-colors hover:border-brass/40">
                <a
                  href={PROFILE.phoneHref}
                  className="flex min-w-0 items-center gap-4"
                  data-testid="contact-phone"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brass/30 bg-paper-warm text-brass-dark">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      Phone
                    </p>
                    <p className="truncate text-sm font-medium text-ink sm:text-base">
                      {PROFILE.phone}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("phone", PROFILE.phone)}
                  aria-label={
                    copiedField === "phone"
                      ? "Phone number copied"
                      : "Copy phone number"
                  }
                  className={`inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                    copiedField === "phone"
                      ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                      : "border-ink/10 text-slate-500 hover:border-brass hover:text-brass-dark"
                  }`}
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Location Card */}
              <div className="flex items-center gap-4 rounded-xl border border-ink/10 bg-paper-pure p-5 shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brass/30 bg-paper-warm text-brass-dark">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Location
                  </p>
                  <p className="text-sm font-medium text-ink sm:text-base">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column — Contact Form */}
          <Reveal delay={100} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-2xl border border-ink/10 bg-paper-pure p-7 shadow-sm sm:p-10"
              noValidate={false}
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-ink"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Alex Sharma"
                    required
                    data-testid="contact-name-input"
                    className="w-full rounded-lg border border-ink/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-brass focus:bg-white focus:outline-none focus:ring-2 focus:ring-brass/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-ink"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    required
                    data-testid="contact-email-input"
                    className="w-full rounded-lg border border-ink/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-brass focus:bg-white focus:outline-none focus:ring-2 focus:ring-brass/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-ink"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, timeline, or opportunity..."
                  required
                  data-testid="contact-message-input"
                  className="w-full resize-none rounded-lg border border-ink/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-brass focus:bg-white focus:outline-none focus:ring-2 focus:ring-brass/20"
                />
              </div>

              {status && (
                <div
                  role={status.type === "error" ? "alert" : "status"}
                  className={`toast-in flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm ${
                    status.type === "success"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-rose-200 bg-rose-50 text-rose-800"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                data-testid="contact-submit-btn"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:w-auto"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
