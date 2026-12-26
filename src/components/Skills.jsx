import React, { useEffect, useRef, useState } from "react";
import { Code2, Database, Briefcase, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolio";
import { calculateExperience } from "../utils/common";
import Reveal from "./Reveal";

const CATEGORY_ICONS = {
  frontend: Code2,
  backend: Database,
  concepts: Briefcase,
  domain: Briefcase,
  tools: Wrench,
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [barsVisible, setBarsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setBarsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setBarsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const visibleCategories =
    activeCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="surface-paper-textured relative border-b border-ink/5 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <span className="eyebrow text-brass-dark">Technical Expertise</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
              Skills &amp; Technologies
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Focused on the tools and architectures needed to ship maintainable
              enterprise B2B SaaS products.
            </p>
          </Reveal>

          {/* Filter Pills */}
          <Reveal delay={100}>
            <div
              role="tablist"
              aria-label="Filter skill categories"
              className="inline-flex flex-wrap gap-1.5 rounded-full border border-ink/10 bg-paper-pure p-1.5 shadow-sm"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "all"}
                onClick={() => setActiveCategory("all")}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  activeCategory === "all"
                    ? "bg-ink text-white"
                    : "text-slate-600 hover:text-ink"
                }`}
              >
                All Areas
              </button>
              {SKILL_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                      isActive
                        ? "bg-ink text-white"
                        : "text-slate-600 hover:text-ink"
                    }`}
                  >
                    {cat.shortLabel}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Category Cards */}
        <div
          className={`mt-14 grid gap-6 ${
            visibleCategories.length === 1
              ? "max-w-2xl grid-cols-1"
              : "md:grid-cols-2"
          }`}
        >
          {visibleCategories.map((group, catIndex) => {
            const Icon = CATEGORY_ICONS[group.id] || Code2;
            return (
              <Reveal key={group.id} delay={catIndex * 70} className="h-full">
                <article className="flex h-full flex-col rounded-xl border border-ink/10 bg-paper-pure p-7 shadow-sm transition-colors duration-300 hover:border-brass/40 sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brass/30 bg-paper-warm text-brass-dark">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-ink">
                        {group.category}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  {/* Properly contrasted animated proficiency bars */}
                  <ul className="mt-7 space-y-5">
                    {group.skills.map((skill, skillIndex) => (
                      <li key={skill.name}>
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <span className="text-sm font-medium text-ink">
                            {skill.name}
                          </span>
                          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                            <span>{skill.tier}</span>
                            <span className="font-semibold text-brass-dark">
                              {skill.level}%
                            </span>
                          </span>
                        </div>
                        <div
                          className="h-2 w-full overflow-hidden rounded-full bg-paper-warm"
                          role="progressbar"
                          aria-valuenow={skill.level}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${skill.name} proficiency`}
                        >
                          <div
                            className="h-full rounded-full bg-ink transition-all duration-1000 ease-out"
                            style={{
                              width: barsVisible ? `${skill.level}%` : "0%",
                              transitionDelay: `${skillIndex * 70}ms`,
                              background:
                                skill.tier === "Core"
                                  ? "linear-gradient(90deg, #0F172A 0%, #9A7616 100%)"
                                  : "#334155",
                            }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Focused Domain Callout */}
        <Reveal delay={120}>
          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-ink/10 bg-ink px-7 py-6 text-white sm:flex-row sm:items-center sm:px-9">
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brass-light/15 text-brass-light">
                <Briefcase className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-white">
                  Specialized in Industrial B2B SaaS
                </p>
                <p className="text-sm text-slate-300">
                  {calculateExperience()} years building complex ERP, CRM, HRM,
                  and Billing Systems end to end.
                </p>
              </div>
            </div>
            <span className="rounded-full border border-brass-light/30 bg-brass-light/10 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-brass-light">
              React · Redux · Django
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;
