
"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";

const categories = [
  "All Projects",
  "FinTech",
  "Healthcare",
  "Real Estate",
  "E-commerce",
] as const;

type Category = (typeof categories)[number];

const projects = [
  {
    id: 1,
    name: "LoanFlow",
    category: "FinTech",
    industry: "Banking & FinTech",
    description:
      "Loan management and repayment tracking platform.",
    image: "/projects/loanflow.png",
    status: "In Development",
    technologies: [".NET", "Angular", "SQL Server"],
  },
  {
    id: 2,
    name: "MediTrack",
    category: "Healthcare",
    industry: "Healthcare",
    description:
      "Patient and healthcare operations management.",
    image: "/projects/meditrack.png",
    status: "Concept Project",
    technologies: [".NET", "React", "SQL Server"],
  },
  {
    id: 3,
    name: "PropertyHub",
    category: "Real Estate",
    industry: "Real Estate",
    description:
      "Property and resident management platform.",
    image: "/projects/propertyhub.png",
    status: "Concept Project",
    technologies: ["ASP.NET Core", "React", "SQL Server"],
  },
  {
    id: 4,
    name: "ShopStream",
    category: "E-commerce",
    industry: "Retail & E-commerce",
    description:
      "E-commerce and order management platform.",
    image: "/projects/shopstream.png",
    status: "Concept Project",
    technologies: ["Next.js", ".NET", "SQL Server"],
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] =
    useState<Category>("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) =>
            project.category === activeCategory
        );

  return (
    <section
      id="portfolio"
      className="section-padding relative overflow-hidden"
    >
      <div className="section-container">

        {/* Section Header */}

        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase
                           tracking-[0.2em] text-violet-400">
            Our Work
          </span>

          <h2 className="mt-6 text-4xl font-bold
                         tracking-tight md:text-5xl">
            Ideas Transformed Into

            <span className="mt-2 block bg-gradient-to-r
                             from-violet-400 to-cyan-400
                             bg-clip-text text-transparent">
              Digital Solutions.
            </span>
          </h2>

          <p className="mt-5 text-lg text-slate-400">
            Explore our software concepts and
            ongoing development initiatives.
          </p>
        </div>

        {/* Category Filters */}

        <div className="mt-10 flex flex-wrap
                        justify-center gap-3">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-2.5
                text-sm font-medium transition-colors
                ${
                  activeCategory === category
                    ? "border-violet-500 bg-violet-600 text-white"
                    : "border-white/10 bg-[#111827] text-slate-400 hover:text-white"
                }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Project Cards */}

        <div className="mt-12 grid grid-cols-1
                        gap-6 md:grid-cols-2">

          {filteredProjects.map((project) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="group overflow-hidden
                         rounded-3xl border border-white/10
                         bg-[#111827]
                         transition-colors duration-300
                         hover:border-violet-500/40"
            >

              {/* Project Image */}

              <div className="relative aspect-[16/10]
                              overflow-hidden bg-[#1e293b]">

                <Image
                  src={project.image}
                  alt={`${project.name} dashboard concept preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform
                             duration-500
                             motion-safe:group-hover:scale-105"
                />

                <span className="absolute bottom-3 right-3
                                 rounded-lg bg-black/70
                                 px-3 py-1.5 text-xs
                                 text-white">
                  Concept Preview
                </span>

              </div>

              {/* Project Details */}

              <div className="p-6 md:p-7">

                <p className="text-sm text-slate-300">
                  {project.industry}
                </p>

                <h3 className="mt-3 text-2xl font-bold
                               text-white">
                  {project.name}
                </h3>

                <p className="mt-3 text-base
                              leading-relaxed text-slate-400">
                  {project.description}
                </p>

                {/* Project Status */}

                <div className="mt-4">
                  <span
                    className={`rounded-full px-3 py-1.5
                      text-xs font-semibold
                      ${
                        project.status === "In Development"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-white/5 text-slate-300"
                      }`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Divider */}

                <div className="my-6 h-px
                                bg-white/10" />

                {/* Technologies */}

                <p className="text-sm font-medium
                              text-violet-400">
                  {project.technologies.join(" • ")}
                </p>

              </div>

            </motion.article>
          ))}

        </div>

      </div>
    </section>
  );
}
