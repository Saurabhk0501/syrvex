
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDown,
  CheckCircle2,
  Monitor,
  Server,
  Database,
  ShieldCheck,
} from "lucide-react";

import { projects } from "../../../lib/data/projects";
import ProjectDashboard from "../../../components/ProjectDashboard";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

// Generate All Project Pages

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

// Dynamic SEO Metadata

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.name} - ${project.title}`,
    description: project.description,

    alternates: {
      canonical: `https://www.syrvex.co.in/projects/${project.slug}`,
    },

    openGraph: {
      title: `${project.name} | SYRVEX Technologies`,
      description: project.description,
      url: `https://www.syrvex.co.in/projects/${project.slug}`,
      type: "website",
    },
  };
}

export default async function ProjectDetails({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  const relatedProjects = projects.filter(
    (item) => item.slug !== project.slug
  );

  const architecture = [
    {
      title: "Presentation Layer",
      description: "Responsive Web Application",
      icon: Monitor,
    },
    {
      title: "Application Layer",
      description: "Business Services & REST APIs",
      icon: Server,
    },
    {
      title: "Security Layer",
      description: "Authentication & Authorization",
      icon: ShieldCheck,
    },
    {
      title: "Data Layer",
      description: "Database & Data Persistence",
      icon: Database,
    },
  ];

  return (
    <main className="min-h-screen bg-[#080D1B] text-white">

      {/* Project Navigation */}

      <header className="border-b border-white/10 bg-[#080D1B]">

        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 py-5 lg:px-12">

          <Link href="/">
            <Image
              src="/brand/logo-dark.svg"
              alt="SYRVEX Technologies"
              width={160}
              height={50}
              className="h-auto w-32 sm:w-40"
            />
          </Link>

          <Link
            href="/#portfolio"
            className="flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-white"
          >
            <ArrowLeft size={17} />

            Back to Portfolio
          </Link>

        </div>

      </header>

      {/* Project Hero */}

      <section className="relative overflow-hidden py-20 lg:py-28">

        <div
          className="pointer-events-none absolute -right-40 top-0 h-[600px] w-[600px] rounded-full opacity-15 blur-[160px]"
          style={{ backgroundColor: project.color }}
        />

        <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">

          <div className="grid items-center gap-12 xl:grid-cols-[0.8fr_1.2fr]">

            {/* Project Information */}

            <div>

              <span
                className="inline-flex rounded-full border border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest"
                style={{ color: project.color }}
              >
                {project.category}
              </span>

              <h1 className="mt-7 text-5xl font-bold leading-tight md:text-7xl">
                {project.name}
              </h1>

              <h2
                className="mt-5 text-xl font-semibold leading-relaxed md:text-2xl"
                style={{ color: project.color }}
              >
                {project.title}
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-400 lg:text-lg">
                {project.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">

                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300"
                  >
                    {technology}
                  </span>
                ))}

              </div>

              <Link
                href="/#contact"
                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-violet-600 px-7 py-4 text-sm font-semibold transition-colors hover:bg-violet-500"
              >
                Discuss a Similar Project

                <ArrowUpRight size={19} />
              </Link>

            </div>

            {/* Dashboard Preview */}

            <div
              className="rounded-3xl border border-white/10 p-4 sm:p-8"
              style={{
                background: `linear-gradient(145deg, ${project.color}25, #101625)`,
              }}
            >

              <ProjectDashboard project={project} />

              <p className="mt-5 text-center text-xs text-slate-400">
                Illustrative dashboard preview · Sample data
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Project Overview */}

      <section className="border-y border-white/10 bg-[#0B1020] py-20">

        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 lg:grid-cols-2 lg:px-12">

          <div>

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
              Project Overview
            </span>

            <h2 className="mt-5 text-3xl font-bold md:text-4xl">
              Built Around Business Requirements.
            </h2>

            <p className="mt-6 leading-8 text-slate-400">
              {project.description}
            </p>

            <p className="mt-5 leading-8 text-slate-400">
              The proposed solution focuses on modular
              software architecture, intuitive user
              experiences, structured data management
              and maintainable application development.
            </p>

          </div>

          {/* Business Objectives */}

          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-7 lg:p-9">

            <h3 className="text-2xl font-bold">
              Business Objectives
            </h3>

            <div className="mt-7 space-y-5">

              {[
                "Streamline everyday business operations",
                "Reduce repetitive manual processes",
                "Improve data accessibility and visibility",
                "Support scalable application development",
                "Enable informed business decisions",
              ].map((objective) => (

                <div
                  key={objective}
                  className="flex items-start gap-3"
                >

                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-emerald-400"
                  />

                  <span className="text-sm leading-6 text-slate-300">
                    {objective}
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* Key Features */}

      <section className="py-20 lg:py-28">

        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">

          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
            Proposed Capabilities
          </span>

          <h2 className="mt-5 text-3xl font-bold md:text-5xl">
            Key Features & Modules
          </h2>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {project.features.map((feature, index) => (

              <article
                key={feature}
                className="rounded-2xl border border-white/10 bg-[#101625] p-7 transition-colors hover:border-violet-500/40"
              >

                <span
                  className="text-sm font-semibold tracking-widest"
                  style={{ color: project.color }}
                >
                  {String(index + 1).padStart(2, "0")} /
                </span>

                <h3 className="mt-5 text-xl font-semibold">
                  {feature}
                </h3>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* Architecture */}

      <section className="border-y border-white/10 bg-[#0B1020] py-20 lg:py-28">

        <div className="mx-auto max-w-[1000px] px-6">

          <div className="text-center">

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
              Engineering Architecture
            </span>

            <h2 className="mt-5 text-3xl font-bold md:text-5xl">
              Proposed System Architecture
            </h2>

            <p className="mt-5 text-slate-400">
              A layered approach to building maintainable
              and scalable software.
            </p>

          </div>

          <div className="mx-auto mt-12 max-w-xl">

            {architecture.map((layer, index) => {

              const Icon = layer.icon;

              return (
                <div key={layer.title}>

                  <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-[#101625] p-6">

                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        color: project.color,
                        backgroundColor: `${project.color}20`,
                      }}
                    >
                      <Icon size={26} />
                    </div>

                    <div>

                      <h3 className="text-lg font-semibold">
                        {layer.title}
                      </h3>

                      <p className="mt-1 text-sm text-slate-400">
                        {layer.description}
                      </p>

                    </div>

                  </div>

                  {index < architecture.length - 1 && (
                    <div className="flex justify-center py-3 text-violet-400">
                      <ArrowDown size={22} />
                    </div>
                  )}

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* Technology Stack */}

      <section className="py-20">

        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">

          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
            Engineering Stack
          </span>

          <h2 className="mt-5 text-3xl font-bold md:text-4xl">
            Selected Technologies
          </h2>

          <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

            {project.technologies.map((technology) => (

              <div
                key={technology}
                className="flex min-h-24 items-center justify-center rounded-xl border border-white/10 bg-white/5 p-5 text-center font-semibold"
              >
                {technology}
              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Related Projects */}

      <section className="border-t border-white/10 bg-[#0B1020] py-20">

        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">

          <h2 className="text-3xl font-bold md:text-4xl">
            Explore Other Projects
          </h2>

          <div className="mt-9 grid gap-6 lg:grid-cols-3">

            {relatedProjects.map((item) => (

              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101625] transition-colors hover:border-violet-500/40"
              >

                <div
                  className="p-4"
                  style={{
                    background: `linear-gradient(145deg, ${item.color}20, #080D1B)`,
                  }}
                >
                  <ProjectDashboard project={item} />
                </div>

                <div className="p-6">

                  <span
                    className="text-xs font-semibold uppercase"
                    style={{ color: item.color }}
                  >
                    {item.category}
                  </span>

                  <h3 className="mt-3 text-2xl font-bold">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    {item.title}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5 text-sm text-violet-300">

                    View Project

                    <ArrowUpRight size={18} />

                  </div>

                </div>

              </Link>

            ))}

          </div>

        </div>

      </section>

      {/* Contact CTA */}

      <section className="px-6 py-24">

        <div className="mx-auto max-w-5xl rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-600/15 to-cyan-500/5 p-10 text-center md:p-16">

          <h2 className="text-3xl font-bold md:text-5xl">
            Have a Similar Project in Mind?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-slate-400">
            Let's explore how SYRVEX Technologies can
            help turn your business requirements into
            reliable digital solutions.
          </p>

          <Link
            href="/#contact"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-violet-600 px-8 py-4 text-sm font-semibold hover:bg-violet-500"
          >
            Start Your Project

            <ArrowUpRight size={19} />
          </Link>

        </div>

      </section>

      {/* Minimal Project Footer */}

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">

        © {new Date().getFullYear()} SYRVEX Technologies.
        All rights reserved.

      </footer>

    </main>
  );
}
