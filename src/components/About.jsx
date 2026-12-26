import React from "react";
import { Code2, Server, Layers, Building2, Calendar, MapPin } from "lucide-react";
import { calculateExperience } from "../utils/common";
import { PROFILE, PROJECTS, TOTAL_SKILLS_COUNT } from "../data/portfolio";
import Reveal from "./Reveal";

const CAPABILITIES = [
  {
    number: "01",
    icon: Code2,
    title: "Frontend Engineering",
    description:
      "Building responsive, predictable interfaces in React.js, Redux, and Tailwind CSS — engineered for daily high-volume enterprise workflows.",
  },
  {
    number: "02",
    icon: Server,
    title: "Backend & API Integration",
    description:
      "Developing and consuming Django REST Framework APIs backed by MySQL with clean data contracts, validation, and role-based access control.",
  },
  {
    number: "03",
    icon: Layers,
    title: "End-to-End Business Systems",
    description:
      "Delivering modular ERP, CRM, HRM, billing, and reporting applications tailored for Ayurvedic Healthcare, Retail Jewellery, and Construction.",
  },
];

const About = () => {
  const experience = calculateExperience();

  const stats = [
    { value: `${experience}`, label: "Years Experience" },
    { value: `${PROJECTS.length}`, label: "Featured Projects" },
    { value: `${TOTAL_SKILLS_COUNT}`, label: "Core Skills & Tools" },
    { value: "3+", label: "Industries Served" },
  ];

  return (
    <section
      id="about"
      className="surface-paper-textured relative border-b border-ink/5 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Top Editorial Row */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow text-brass-dark">About</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
              Practical software built for real operations.
            </h2>
          </Reveal>

          <Reveal className="space-y-6 lg:col-span-7" delay={100}>
            <p className="text-lg leading-relaxed text-slate-700">
              I&apos;m a React Developer focused on industrial B2B SaaS platforms
              where accuracy, clarity, and reliability matter every day. From
              complex tax-aware billing workflows to multi-module ERP dashboards,
              I enjoy turning dense business requirements into interfaces teams
              can move through effortlessly.
            </p>

            {/* Current Role Card */}
            <div className="rounded-xl border border-ink/10 bg-paper-pure p-6 shadow-sm">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-brass-dark">
                    Current Role
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-ink">
                    {PROFILE.role}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="h-4 w-4 text-brass-dark" />
                      {PROFILE.company}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-brass-dark" />
                      {PROFILE.location}
                    </span>
                  </div>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-ink/10 bg-paper-warm px-3 py-1 font-mono text-xs text-slate-700">
                  <Calendar className="h-3.5 w-3.5 text-brass-dark" />
                  Mar 2024 – Present
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Contributing to enterprise ERP, CRM, HRM, billing, and auditing
                suites using React.js, Redux, Django REST Framework, and MySQL
                across multiple commercial verticals.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Capabilities Grid */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {CAPABILITIES.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.number} delay={index * 80} className="h-full">
                <article className="group flex h-full flex-col rounded-xl border border-ink/10 bg-paper-pure p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brass/50 hover:shadow-lg hover:shadow-ink/5">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-brass/30 bg-paper-warm text-brass-dark transition-colors duration-300 group-hover:bg-ink group-hover:text-brass-light">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-medium tracking-widest text-slate-400">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Stats Strip */}
        <Reveal
          delay={120}
          className="mt-16 grid grid-cols-2 divide-ink/10 overflow-hidden rounded-xl border border-ink/10 bg-paper-pure md:grid-cols-4 md:divide-x"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`px-6 py-8 text-center ${
                index >= 2 ? "border-t border-ink/10 md:border-t-0" : ""
              } ${index % 2 === 1 ? "border-l border-ink/10 md:border-l-0" : ""}`}
            >
              <div className="font-display text-4xl font-semibold tracking-tight text-ink">
                {stat.value}
              </div>
              <div className="mt-2 font-mono text-xs uppercase tracking-wider text-slate-500">
                {stat.label}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default About;
