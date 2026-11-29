
import Link from "next/link";

import {
  MessagesSquare,
  Layers3,
  Palette,
  Code2,
  ShieldCheck,
  Rocket,
  Headphones,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  deliverables: string[];
}

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Consultation",
    description:
      "We understand your business goals, challenges and project requirements.",
    icon: MessagesSquare,
    deliverables: [
      "Requirement Analysis",
      "Business Consultation",
    ],
  },
  {
    number: "02",
    title: "Planning & Architecture",
    description:
      "We define the project scope, technology stack and development roadmap.",
    icon: Layers3,
    deliverables: [
      "Technical Architecture",
      "Project Planning",
    ],
  },
  {
    number: "03",
    title: "UI/UX Design",
    description:
      "We create intuitive and engaging interfaces aligned with your brand.",
    icon: Palette,
    deliverables: [
      "Wireframes",
      "Interactive Prototypes",
    ],
  },
  {
    number: "04",
    title: "Software Development",
    description:
      "We transform approved designs into scalable and reliable applications.",
    icon: Code2,
    deliverables: [
      "Frontend & Backend",
      "Database Integration",
    ],
  },
  {
    number: "05",
    title: "Quality Assurance",
    description:
      "We test application functionality, security and performance before launch.",
    icon: ShieldCheck,
    deliverables: [
      "Functional Testing",
      "Security Review",
    ],
  },
  {
    number: "06",
    title: "Deployment & Launch",
    description:
      "We prepare the production environment and launch your digital product.",
    icon: Rocket,
    deliverables: [
      "Production Deployment",
      "Launch Verification",
    ],
  },
];

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="relative isolate overflow-hidden
                 section-padding border-y border-white/5"
    >
      {/* Background Effects */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
                   -left-40 top-20 -z-10
                   h-[450px] w-[450px] rounded-full
                   bg-violet-600/10 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
                   -right-40 bottom-20 -z-10
                   h-[450px] w-[450px] rounded-full
                   bg-cyan-500/10 blur-[130px]"
      />

      <div className="section-container">

        {/* Section Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span
            className="inline-flex rounded-full
                       border border-violet-500/20
                       bg-violet-500/10 px-4 py-2
                       text-xs font-semibold uppercase
                       tracking-[0.2em] text-violet-400"
          >
            How We Work
          </span>

          <h2
            id="process-title"
            className="mt-6 text-4xl font-bold
                       tracking-tight md:text-5xl"
          >
            From Idea to

            <span
              className="mt-2 block bg-gradient-to-r
                         from-violet-400 to-cyan-400
                         bg-clip-text text-transparent"
            >
              Digital Reality.
            </span>
          </h2>

          <p
            className="mt-6 text-base leading-relaxed
                       text-slate-400 md:text-lg"
          >
            A transparent, collaborative and structured
            development process designed to turn
            your business ideas into digital solutions.
          </p>

        </div>

        {/* Development Process Cards */}

        <ol
          className="mt-14 grid grid-cols-1
                     gap-6 sm:grid-cols-2
                     lg:grid-cols-3"
        >
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <li
                key={step.number}
                className="group relative flex flex-col
                           overflow-hidden rounded-2xl
                           border border-white/10
                           bg-[#111827]/80 p-7
                           transition-all duration-300
                           hover:border-violet-500/40
                           motion-safe:hover:-translate-y-1"
              >

                {/* Icon and Number */}

                <div className="flex items-center justify-between">

                  <div
                    className="flex h-14 w-14
                               items-center justify-center
                               rounded-2xl
                               bg-violet-500/10"
                  >
                    <Icon
                      size={28}
                      className="text-violet-400"
                      aria-hidden="true"
                    />
                  </div>

                  <span
                    aria-hidden="true"
                    className="text-4xl font-bold
                               text-slate-600"
                  >
                    {step.number}
                  </span>

                </div>

                {/* Step Content */}

                <h3 className="mt-6 text-xl font-bold">
                  {step.title}
                </h3>

                <p
                  className="mt-4 text-sm leading-relaxed
                             text-slate-400"
                >
                  {step.description}
                </p>

                {/* Deliverables */}

                <div className="mt-auto pt-6">

                  <div
                    className="flex flex-wrap gap-2
                               border-t border-white/10
                               pt-5"
                  >
                    {step.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg
                                   border border-white/10
                                   bg-white/5 px-3 py-2
                                   text-xs text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                </div>

              </li>
            );
          })}
        </ol>

        {/* Maintenance and Support */}

        <div
          className="mt-8 flex flex-col gap-6
                     rounded-2xl border border-cyan-500/20
                     bg-[#111827] p-7
                     sm:flex-row sm:items-center"
        >

          <div
            className="flex h-16 w-16 shrink-0
                       items-center justify-center
                       rounded-2xl bg-cyan-500/10"
          >
            <Headphones
              size={32}
              className="text-cyan-400"
              aria-hidden="true"
            />
          </div>

          <div className="flex-1">

            <p
              className="text-xs font-semibold
                         uppercase tracking-wider
                         text-cyan-400"
            >
              Phase 07
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              Ongoing Maintenance & Support
            </h3>

            <p className="mt-3 leading-relaxed text-slate-400">
              Application maintenance, technical support
              and continuous improvements according
              to your agreed support plan.
            </p>

          </div>

        </div>

        {/* Bottom CTA */}

        <div className="mt-12 text-center">

          <h3 className="text-2xl font-bold md:text-3xl">
            Ready to Build Something Great?
          </h3>

          <p className="mt-4 text-slate-400">
            Let&apos;s discuss your next digital project.
          </p>

          <Link
            href="/#contact"
            className="btn-primary mt-7"
          >
            Start Your Project

            <ArrowUpRight size={20} />
          </Link>

        </div>

      </div>

    </section>
  );
}
