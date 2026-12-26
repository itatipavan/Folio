import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  ExternalLink,
  Github,
  Lock,
  X,
  CheckCircle2,
} from "lucide-react";
import { PROJECTS } from "../data/portfolio";
import Reveal from "./Reveal";

const FILTERS = ["All", "Enterprise SaaS", "Client & Personal"];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const filterCounts = useMemo(() => {
    return FILTERS.reduce((acc, filter) => {
      acc[filter] =
        filter === "All"
          ? PROJECTS.length
          : PROJECTS.filter((p) => p.category === filter).length;
      return acc;
    }, {});
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="surface-ink-textured noise-overlay relative py-24 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <span className="eyebrow text-brass-light">Selected Work</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              Featured Projects
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              Industrial B2B platforms, analytics dashboards, and responsive web
              applications shipped with React.js.
            </p>
          </Reveal>

          {/* Interactive Filter Tabs */}
          <Reveal delay={100}>
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/10 bg-ink-soft/80 p-1.5"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
                      isActive
                        ? "bg-brass-light text-ink shadow-sm"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <span>{filter}</span>
                    <span
                      className={`font-mono text-[11px] ${
                        isActive ? "text-ink/75" : "text-slate-500"
                      }`}
                    >
                      {filterCounts[filter]}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Projects Grid */}
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 60} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-ink-soft/75 transition-all duration-300 hover:-translate-y-1 hover:border-brass-light/40 hover:bg-ink-soft">
                {/* Media */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect details for ${project.title}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-ink text-left"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-ink/75 px-3 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-sm">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="rounded-full bg-brass-light px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">
                        Featured
                      </span>
                    )}
                  </div>
                </button>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5 text-brass-light">
                      <Calendar className="h-3.5 w-3.5" />
                      {project.date}
                    </span>
                    <span className="truncate">{project.company}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-white">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left transition-colors hover:text-brass-light"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mb-6 mt-5 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[11px] text-slate-400">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Card Actions */}
                  <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 text-sm font-medium text-brass-light transition-colors hover:text-white"
                    >
                      <span>View details</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-white"
                        aria-label={`Open live demo for ${project.title}`}
                      >
                        <span>Live site</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                        <Lock className="h-3 w-3" />
                        Internal
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <Reveal
          delay={100}
          className="mt-16 flex flex-col items-center justify-between gap-6 rounded-xl border border-white/10 bg-ink-soft/60 px-8 py-8 text-center sm:flex-row sm:text-left"
        >
          <div>
            <h3 className="font-display text-2xl font-semibold text-white">
              Have a project or role in mind?
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              I&apos;d love to hear about what you&apos;re building and how I can help.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brass-light px-6 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ebd074]"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
            aria-hidden="true"
          />

          {/* Modal Panel */}
          <div className="modal-in relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-ink-soft shadow-2xl">
            <div className="relative h-44 w-full overflow-hidden bg-ink sm:h-52">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-soft via-ink/25 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-ink/80 text-white backdrop-blur-sm transition-colors hover:border-brass-light hover:text-brass-light"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-3 left-6 right-6">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-200">
                  <span className="rounded-full bg-brass-light px-2.5 py-0.5 font-semibold text-ink">
                    {selectedProject.category}
                  </span>
                  <span>{selectedProject.date}</span>
                  <span>·</span>
                  <span>{selectedProject.company}</span>
                </div>
              </div>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-semibold text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {selectedProject.description}
                </p>
              </div>

              {/* Engineering Highlights */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-brass-light">
                  Key Highlights
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-light" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Full Stack */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400">
                  Technologies Used
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-brass-light px-6 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-slate-300">
                    <Lock className="h-4 w-4 text-brass-light" />
                    {selectedProject.accessNote || "Private platform"}
                  </span>
                )}

                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-brass-light hover:text-brass-light"
                  >
                    <Github className="h-4 w-4" />
                    <span>Source Code</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="ml-auto text-sm font-medium text-slate-400 transition-colors hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
