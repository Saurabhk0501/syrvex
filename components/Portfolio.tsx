
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../lib/data/projects";
import ProjectDashboard from "./ProjectDashboard";

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-[#080D1B] py-24 lg:py-32"
    >

      <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[160px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[160px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">

        {/* Section Header */}

        <div className="mb-16 max-w-4xl">

          <div className="mb-5 flex items-center gap-3">

            <span className="h-px w-10 bg-violet-500" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
              Our Featured Projects
            </span>

          </div>

          <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">

            Engineering Ideas.

            <span className="mt-2 block bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Building Digital Products.
            </span>

          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 lg:text-lg">
            Explore our featured software projects and product
            concepts across multiple business domains,
            designed around modern engineering practices.
          </p>

        </div>

        {/* Portfolio Projects */}

        <div className="grid gap-8 lg:grid-cols-2">

          {projects.map((project) => (

            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#101625] transition-all duration-500 hover:border-violet-500/40 hover:shadow-2xl"
            >

              {/* Software Dashboard Preview */}

              <div
                className="overflow-hidden border-b border-white/10 p-5 sm:p-8"
                style={{
                  background: `linear-gradient(145deg, ${project.color}25, #080D1B)`,
                }}
              >

                <div className="transition-transform duration-500 group-hover:scale-[1.025]">

                  <ProjectDashboard project={project} />

                </div>

                <p className="mt-3 text-center text-[10px] tracking-wide text-slate-400">
                  Illustrative product preview · Sample data
                </p>

              </div>

              {/* Project Information */}

              <div className="flex flex-1 flex-col p-7 lg:p-8">

                <span
                  className="text-xs font-semibold uppercase tracking-[0.2em]"
                  style={{ color: project.color }}
                >
                  {project.category}
                </span>

                <h3 className="mt-3 text-3xl font-bold text-white">
                  {project.name}
                </h3>

                <p className="mt-2 text-base font-medium text-slate-300">
                  {project.title}
                </p>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                {/* Technology Stack */}

                <div className="mb-8 mt-6 flex flex-wrap gap-2">

                  {project.technologies.map((technology) => (

                    <span
                      key={technology}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                    >
                      {technology}
                    </span>

                  ))}

                </div>

                {/* Project CTA */}

                <div className="mt-auto border-t border-white/10 pt-5">

                  <Link
                    href={`/projects/${project.slug}`}
                    className="flex items-center justify-between text-sm font-semibold transition-colors hover:text-white"
                    style={{ color: project.color }}
                  >

                    View Project Details

                    <ArrowUpRight
                      size={20}
                      className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />

                  </Link>

                </div>

              </div>

            </article>

          ))}

        </div>

        {/* Portfolio CTA */}

        <div className="mt-14 text-center">

          <p className="mb-6 text-slate-400">
            Have a similar project in mind?
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-xl bg-violet-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
          >
            Let's Discuss Your Project

            <ArrowUpRight size={18} />

          </a>

        </div>

      </div>

    </section>
  );
}
