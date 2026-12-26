import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, FileText } from "lucide-react";
import { PROFILE } from "../data/portfolio";

const NAV_ITEMS = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const updateOnScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0);

      // Highlight Contact when scrolled to the bottom of the page
      if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) {
        setActiveSection("contact");
        return;
      }

      const sectionIds = NAV_ITEMS.map((item) => item.href.slice(1));
      let current = "hero";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    updateOnScroll();
    window.addEventListener("scroll", updateOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateOnScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink/90 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8"
      >
        <div className="flex h-20 items-center justify-between">
          {/* Brand */}
          <a
            href="#hero"
            className="group flex items-center gap-3 rounded-lg"
            aria-label={`${PROFILE.name} — Back to top`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-md border border-brass-light/50 bg-brass-light/10 font-mono text-xs font-semibold tracking-wider text-brass-light transition-colors duration-300 group-hover:bg-brass-light group-hover:text-ink">
              PT
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-white">
              {PROFILE.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const id = item.href.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-brass-light"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute bottom-0.5 left-4 right-4 h-px bg-brass-light transition-transform duration-300 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-white"
            >
              <FileText className="h-4 w-4 text-brass-light" />
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-brass-light/40 bg-brass-light/10 px-4 py-2 text-sm font-medium text-brass-light transition-all duration-200 hover:border-brass-light hover:bg-brass-light hover:text-ink"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-white/15 p-2 text-slate-200 transition-colors hover:border-brass-light/50 hover:text-brass-light md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Reading progress indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full bg-transparent"
      >
        <div
          className="h-full origin-left bg-brass-light transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 top-20 z-40 bg-black/50 backdrop-blur-xs md:hidden"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-nav-menu"
            className="relative z-50 border-t border-white/10 bg-ink-soft/95 backdrop-blur-md md:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-5 py-4">
              {NAV_ITEMS.map((item) => {
                const id = item.href.slice(1);
                const isActive = activeSection === id;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-brass-light/15 text-brass-light"
                        : "text-slate-200 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span>{item.name}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-brass-light" />
                    )}
                  </a>
                );
              })}
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-brass-light/60 hover:text-brass-light"
              >
                <FileText className="h-4 w-4 text-brass-light" />
                <span>View Resume (PDF)</span>
              </a>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-brass-light px-4 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </>
      )}
    </header>
  );
};

export default Navbar;
