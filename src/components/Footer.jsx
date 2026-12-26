import React from "react";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { PROFILE } from "../data/portfolio";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-ink text-slate-300">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="space-y-4 md:col-span-5">
            <a href="#hero" className="inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-md border border-brass-light/50 bg-brass-light/10 font-mono text-xs font-semibold tracking-wider text-brass-light">
                PT
              </span>
              <span className="font-display text-xl font-semibold text-white">
                {PROFILE.name}
              </span>
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              React Developer building dependable industrial B2B SaaS platforms,
              ERP/CRM suites, and responsive web experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-brass-light">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {["Home", "About", "Projects", "Skills", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item === "Home" ? "hero" : item.toLowerCase()}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brass-light transition-colors hover:text-white"
                >
                  Resume (PDF)
                </a>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-brass-light">
              Connect
            </h3>
            <div className="mt-4 flex gap-3">
              {[
                {
                  icon: Github,
                  href: PROFILE.github,
                  label: "GitHub",
                },
                {
                  icon: Linkedin,
                  href: PROFILE.linkedin,
                  label: "LinkedIn",
                },
                {
                  icon: Mail,
                  href: `mailto:${PROFILE.email}`,
                  label: "Email",
                },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  data-testid={`footer-${label.toLowerCase()}`}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-brass-light hover:text-brass-light"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-400">
              {PROFILE.location} · Open to meaningful engineering work.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 font-mono uppercase tracking-widest text-slate-400 transition-colors hover:text-brass-light"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
