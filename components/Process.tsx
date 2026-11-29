
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Discovery & Consultation",
    description:
      "We understand your business goals, challenges, target audience and functional requirements.",
    deliverables: [
      "Requirement Analysis",
      "Business Consultation",
      "Project Scope",
    ],
  },
  {
    number: "02",
    title: "Strategy & Planning",
    description:
      "We define the technical architecture, select suitable technologies and establish a structured development roadmap.",
    deliverables: [
      "Technical Architecture",
      "Technology Selection",
      "Project Roadmap",
    ],
  },
  {
    number: "03",
    title: "UI/UX & Prototyping",
    description:
      "We translate business requirements into intuitive interfaces and meaningful digital experiences.",
    deliverables: [
      "Wireframes",
      "Visual Design",
      "Interactive Prototypes",
    ],
  },
  {
    number: "04",
    title: "Software Development",
    description:
      "We build maintainable, scalable and reliable applications using modern software engineering practices.",
    deliverables: [
      "Frontend Development",
      "Backend & API Development",
      "Database Integration",
    ],
  },
  {
    number: "05",
    title: "Testing & Quality Assurance",
    description:
      "We validate application functionality, usability, performance and security against agreed requirements.",
    deliverables: [
      "Functional Testing",
      "Performance Testing",
      "Security Validation",
    ],
  },
  {
    number: "06",
    title: "Deployment & Support",
    description:
      "We prepare your application for production, support the release process and provide agreed ongoing maintenance.",
    deliverables: [
      "Production Deployment",
      "Application Monitoring",
      "Maintenance & Support",
    ],
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#0B1020] py-24 lg:py-32"
    >
      {/* Ambient Background */}

      <div className="pointer-events-none absolute -left-48 top-20 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[160px]" />

      <div className="pointer-events-none absolute -right-48 bottom-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[160px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">

        {/* Section Heading */}

        <div className="mb-16 max-w-4xl">

          <div className="mb-5 flex items-center gap-3">

            <span className="h-px w-10 bg-violet-500" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
              How We Work
            </span>

          </div>

          <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">

            From Your Vision.

            <span className="mt-2 block bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              To Digital Reality.
            </span>

          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 lg:text-lg">

            A structured, transparent and collaborative
            engineering approach that takes your ideas
            from initial discovery to production-ready
            digital solutions.

          </p>

        </div>

        {/* Main Split Layout */}

        <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* Professional Engineering Photography */}

          <div className="lg:sticky lg:top-28">

            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10">

              <Image
                src="/images/process/development.webp"
                alt="Illustrative software engineering collaboration and project planning"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B] via-[#080D1B]/20 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-10">

                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-300">
                  Our Engineering Approach
                </span>

                <h3 className="mt-4 text-3xl font-bold leading-tight text-white lg:text-4xl">

                  Plan with Purpose.
                  <br />
                  Build with Precision.

                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-300">

                  Thoughtful planning, modern engineering
                  and continuous collaboration throughout
                  the development lifecycle.

                </p>

              </div>

            </div>

            {/* Process Principles */}

            <div className="mt-6 grid grid-cols-2 gap-4">

              {[
                "Agile Development",
                "Continuous Feedback",
                "Quality Engineering",
                "Transparent Delivery",
              ].map((principle) => (

                <div
                  key={principle}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4"
                >

                  <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-400" />

                  <span className="text-xs font-medium text-slate-300 sm:text-sm">
                    {principle}
                  </span>

                </div>

              ))}

            </div>

          </div>

          {/* Development Timeline */}

          <ol className="relative space-y-0">

            {processSteps.map((step, index) => (

              <li
                key={step.number}
                className="group relative grid grid-cols-[48px_1fr] gap-5 sm:grid-cols-[64px_1fr] sm:gap-7"
              >

                {/* Timeline Connector */}

                {index !== processSteps.length - 1 && (

                  <div className="absolute bottom-0 left-6 top-12 w-px bg-gradient-to-b from-violet-500/50 to-white/10 sm:left-8" />

                )}

                {/* Step Number */}

                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-violet-500/30 bg-[#101625] text-sm font-bold text-violet-300 transition-all duration-300 group-hover:border-violet-400 group-hover:bg-violet-600 group-hover:text-white sm:h-16 sm:w-16 sm:text-lg">

                  {step.number}

                </div>

                {/* Timeline Content */}

                <div className="pb-12">

                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-violet-400">
                    Phase {step.number}
                  </span>

                  <h3 className="mt-2 text-xl font-bold text-white transition-colors group-hover:text-violet-300 sm:text-2xl">

                    {step.title}

                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">

                    {step.description}

                  </p>

                  {/* Phase Deliverables */}

                  <div className="mt-5 flex flex-wrap gap-2">

                    {step.deliverables.map((deliverable) => (

                      <span
                        key={deliverable}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                      >

                        {deliverable}

                      </span>

                    ))}

                  </div>

                  <div className="mt-7 h-px bg-white/10" />

                </div>

              </li>

            ))}

          </ol>

        </div>

        {/* Process CTA */}

        <div className="mt-12 flex flex-col items-start justify-between gap-7 rounded-3xl border border-violet-500/20 bg-gradient-to-r from-violet-600/10 to-cyan-500/5 p-8 md:flex-row md:items-center lg:p-12">

          <div>

            <h3 className="text-2xl font-bold text-white lg:text-3xl">

              Every Great Product Starts With a Conversation.

            </h3>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">

              Tell us about your business goals and let's
              explore the right technology solution for
              your requirements.

            </p>

          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-violet-600 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
          >

            Start Your Project

            <ArrowUpRight size={19} />

          </a>

        </div>

      </div>

    </section>
  );
}
