import React from "react";
import {
  Github,
  Linkedin,
  Mail,
  ArrowDown,
  ArrowRight,
  Briefcase,
  Building2,
  MapPin,
  Download,
} from "lucide-react";
import Pavan from "../assets/Pavan.JPG";
import { calculateExperience } from "../utils/common";
import { PROFILE } from "../data/portfolio";

const Hero = () => {
  const experience = calculateExperience();

  return (
    <section
      id="hero"
      className="surface-ink-textured noise-overlay relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column — Editorial Intro */}
          <div className="order-2 space-y-8 lg:order-1 lg:col-span-7">
            <div className="hero-rise" style={{ animationDelay: "60ms" }}>
              <span className="eyebrow text-brass-light">
                {PROFILE.role} · {PROFILE.location}
              </span>
            </div>

            <div
              className="hero-rise space-y-5"
              style={{ animationDelay: "140ms" }}
            >
              <h1 className="font-display text-5xl font-semibold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl">
                {PROFILE.name}
              </h1>
              <p className="max-w-2xl text-xl font-light leading-relaxed text-slate-300 sm:text-2xl">
                Building{" "}
                <span className="font-normal text-white">
                  B2B ERP, CRM, HRM, and billing platforms
                </span>{" "}
                for healthcare, jewellery retail, and construction clients with
                React, Redux, and Django REST APIs.
              </p>
            </div>

            {/* Key facts with crisp Lucide icons */}
            <div
              className="hero-rise flex flex-wrap gap-x-6 gap-y-3 border-y border-white/10 py-5 text-sm text-slate-300"
              style={{ animationDelay: "220ms" }}
            >
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-brass-light" />
                <span>{experience} Years Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-brass-light" />
                <span>{PROFILE.company}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brass-light" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            {/* Actions & Socials */}
            <div
              className="hero-rise flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between lg:justify-start lg:gap-8"
              style={{ animationDelay: "300ms" }}
            >
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-brass-light px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ebd074]"
                >
                  <span>View Selected Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFilename}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-brass-light/60 hover:text-brass-light"
                >
                  <Download className="h-4 w-4" />
                  <span>Resume</span>
                </a>
              </div>

              <div className="flex items-center gap-2">
                {[
                  {
                    icon: Github,
                    href: PROFILE.github,
                    label: "GitHub Profile",
                  },
                  {
                    icon: Linkedin,
                    href: PROFILE.linkedin,
                    label: "LinkedIn Profile",
                  },
                  {
                    icon: Mail,
                    href: `mailto:${PROFILE.email}`,
                    label: "Send Email",
                  },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-colors duration-200 hover:border-brass-light hover:text-brass-light"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column — Editorial Framed Portrait */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <figure
              className="hero-rise relative w-full max-w-[320px] sm:max-w-[360px]"
              style={{ animationDelay: "180ms" }}
            >
              {/* Architectural offset hairline frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -right-4 h-full w-full rounded-2xl border border-brass-light/30"
              />
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-ink-soft shadow-2xl shadow-black/40">
                <img
                  src={Pavan}
                  alt={`${PROFILE.name} — ${PROFILE.role}`}
                  className="aspect-[4/5] w-full object-cover object-top"
                  loading="eager"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent px-5 pb-4 pt-12">
                  <figcaption className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-slate-200">
                    <span>{PROFILE.role}</span>
                    <span className="text-brass-light">Since 2024</span>
                  </figcaption>
                </div>
              </div>
            </figure>
          </div>
        </div>

        {/* Minimal scroll indicator */}
        <div className="mt-16 hidden items-center justify-between border-t border-white/10 pt-6 lg:flex">
          <span className="font-mono text-xs tracking-wider text-slate-400">
            ERP · CRM · HRM · BILLING SYSTEMS
          </span>
          <a
            href="#about"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-400 transition-colors hover:text-brass-light"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
