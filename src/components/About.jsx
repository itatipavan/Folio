import React from "react";
import {
  Code2,
  Server,
  Layers,
  Building2,
  Calendar,
  MapPin,
  GraduationCap,
  FileText,
  Download,
} from "lucide-react";
import { calculateExperience } from "../utils/common";
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  TOTAL_SKILLS_COUNT,
} from "../data/portfolio";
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
      "Integrating Django REST APIs backed by MySQL with clean validation, error handling, and role-based access control (Admin, Manager, Staff).",
  },
  {
    number: "03",
    icon: Layers,
    title: "End-to-End Business Systems",
    description:
      "Delivering modular ERP, CRM, HRM, billing, and reporting dashboards tailored for Ayurvedic Healthcare, Retail Jewellery, and Construction.",
  },
];

const About = () => {
  const experience = calculateExperience();

  const stats = [
    { value: `${experience}`, label: "Years Experience" },
    { value: `${PROJECTS.length}`, label: "Featured Projects" },
    { value: `${TOTAL_SKILLS_COUNT}`, label: "Skills & Concepts" },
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
          <Reveal className="space-y-6 lg:col-span-5">
            <div>
              <span className="eyebrow text-brass-dark">About</span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
                Practical software built for real operations.
              </h2>
            </div>

            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              React Developer with {experience} years of experience building B2B
              ERP, CRM, HRM, and billing platforms for healthcare, jewellery
              retail, and construction clients — focused on role-based access
              control, real-time calculations, and data-heavy dashboards.
            </p>

            {/* Resume Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink-soft"
              >
                <FileText className="h-4 w-4 text-brass-light" />
                <span>View Resume</span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper-pure px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-brass hover:text-brass-dark"
              >
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </a>
            </div>
          </Reveal>

          {/* Experience Timeline + Education */}
          <Reveal className="space-y-6 lg:col-span-7" delay={100}>
            {/* Experience Card */}
            <div className="rounded-xl border border-ink/10 bg-paper-pure p-6 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-brass-dark">
                    Professional Experience
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
                    <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                      <Building2 className="h-4 w-4 text-brass-dark" />
                      {PROFILE.company}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-brass-dark" />
                      {PROFILE.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-6">
                {EXPERIENCE.map((item) => (
                  <div
                    key={item.id}
                    className="relative border-l-2 border-ink/10 pl-5"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[5px] top-1.5 h-2 w-2 rounded-full ${
                        item.current ? "bg-brass" : "bg-slate-300"
                      }`}
                    />
                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="font-display text-xl font-semibold text-ink">
                        {item.role}
                      </h3>
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-ink/10 bg-paper-warm px-3 py-0.5 font-mono text-[11px] text-slate-700">
                        <Calendar className="h-3 w-3 text-brass-dark" />
                        {item.period}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                      {item.highlights.map((h) => (
                        <li key={h.label}>
                          <span className="font-medium text-ink">
                            {h.label}:
                          </span>{" "}
                          {h.detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Card */}
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-col gap-3 rounded-xl border border-ink/10 bg-paper-pure p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-7"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brass/30 bg-paper-warm text-brass-dark">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-brass-dark">
                      Education
                    </p>
                    <h3 className="mt-0.5 text-base font-semibold text-ink">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {edu.institution}, {edu.location}
                    </p>
                  </div>
                </div>
                <span className="w-fit rounded-full border border-ink/10 bg-paper-warm px-3 py-1 font-mono text-[11px] text-slate-700">
                  {edu.period}
                </span>
              </div>
            ))}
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
