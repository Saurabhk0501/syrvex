
import Link from "next/link";

import {
  ArrowUpRight,
  Target,
  Eye,
  Code2,
  ShieldCheck,
  Layers3,
  MessagesSquare,
  Lightbulb,
  Headphones,
  MapPin,
  Globe,
  type LucideIcon,
} from "lucide-react";

interface CompanyValue {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  background: string;
}

const values: CompanyValue[] = [
  {
    title: "Engineering Excellence",
    description:
      "Clean code, modern architecture and thoughtful engineering practices.",
    icon: Code2,
    color: "text-violet-400",
    background: "bg-violet-500/10",
  },
  {
    title: "Security First",
    description:
      "Security-conscious development practices throughout the project lifecycle.",
    icon: ShieldCheck,
    color: "text-emerald-400",
    background: "bg-emerald-500/10",
  },
  {
    title: "Scalable Solutions",
    description:
      "Flexible applications designed to evolve with your business requirements.",
    icon: Layers3,
    color: "text-cyan-400",
    background: "bg-cyan-500/10",
  },
  {
    title: "Transparent Communication",
    description:
      "Clear expectations, honest discussions and regular project updates.",
    icon: MessagesSquare,
    color: "text-blue-400",
    background: "bg-blue-500/10",
  },
  {
    title: "Innovation Driven",
    description:
      "Practical use of modern technologies to solve meaningful business problems.",
    icon: Lightbulb,
    color: "text-amber-400",
    background: "bg-amber-500/10",
  },
  {
    title: "Ongoing Support",
    description:
      "Maintenance and technical support tailored to agreed project requirements.",
    icon: Headphones,
    color: "text-pink-400",
    background: "bg-pink-500/10",
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden
                 border-y border-white/5 section-padding"
    >
      {/* Background Effects */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
                   -left-48 top-0 -z-10 h-[500px]
                   w-[500px] rounded-full
                   bg-violet-600/10 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
                   -right-48 bottom-0 -z-10 h-[450px]
                   w-[450px] rounded-full
                   bg-cyan-500/10 blur-[130px]"
      />

      <div className="section-container">

        {/* Company Introduction */}

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Left Content */}

          <div>

            <span
              className="inline-flex rounded-full
                         border border-violet-500/20
                         bg-violet-500/10 px-4 py-2
                         text-xs font-semibold uppercase
                         tracking-[0.2em] text-violet-400"
            >
              Who We Are
            </span>

            <h2
              id="about-title"
              className="mt-6 text-4xl font-bold
                         leading-tight tracking-tight
                         md:text-5xl lg:text-6xl"
            >
              Your Technology Partner for a

              <span
                className="mt-2 block bg-gradient-to-r
                           from-violet-400 to-cyan-400
                           bg-clip-text text-transparent"
              >
                Digital Tomorrow.
              </span>
            </h2>

            <p
              className="mt-6 text-base leading-relaxed
                         text-slate-400 md:text-lg"
            >
              SYRVEX Technologies is a technology-driven
              business focused on building scalable software,
              modern web applications, and meaningful
              digital experiences.
            </p>

            <p
              className="mt-4 text-base leading-relaxed
                         text-slate-400"
            >
              Our approach combines software engineering,
              thoughtful design, and practical innovation
              to help businesses transform their ideas
              into reliable digital solutions.
            </p>

            {/* Company Location */}

            <div className="mt-8 space-y-4">

              <div className="flex items-center gap-3">
                <MapPin
                  size={21}
                  className="text-cyan-400"
                  aria-hidden="true"
                />

                <span className="text-sm text-slate-300">
                  Based in Pune, Maharashtra, India
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Globe
                  size={21}
                  className="text-cyan-400"
                  aria-hidden="true"
                />

                <span className="text-sm text-slate-300">
                  Open to domestic and international projects
                </span>
              </div>

            </div>

            <Link
              href="/#contact"
              className="btn-primary mt-9"
            >
              Work With Us
              <ArrowUpRight size={19} />
            </Link>

          </div>

          {/* Mission and Vision */}

          <div className="grid gap-6">

            {/* Mission */}

            <article
              className="group rounded-3xl border
                         border-white/10 bg-[#111827]/80
                         p-7 transition-colors
                         hover:border-violet-500/40
                         md:p-9"
            >
              <div
                className="flex h-14 w-14 items-center
                           justify-center rounded-2xl
                           bg-violet-500/10"
              >
                <Target
                  size={29}
                  className="text-violet-400"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Our Mission
              </h3>

              <p className="mt-4 leading-relaxed text-slate-400">
                To deliver reliable, accessible and
                innovative technology solutions that
                solve real business challenges and
                create sustainable value for our customers.
              </p>
            </article>

            {/* Vision */}

            <article
              className="group rounded-3xl border
                         border-white/10 bg-[#111827]/80
                         p-7 transition-colors
                         hover:border-cyan-500/40
                         md:p-9"
            >
              <div
                className="flex h-14 w-14 items-center
                           justify-center rounded-2xl
                           bg-cyan-500/10"
              >
                <Eye
                  size={29}
                  className="text-cyan-400"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Our Vision
              </h3>

              <p className="mt-4 leading-relaxed text-slate-400">
                To become a trusted technology partner
                for ambitious businesses by combining
                engineering excellence, continuous
                learning and customer-focused innovation.
              </p>
            </article>

          </div>

        </div>

        {/* Why Choose Us */}

        <div className="mt-24">

          <div className="mx-auto max-w-3xl text-center">

            <span
              className="text-xs font-semibold uppercase
                         tracking-[0.2em] text-violet-400"
            >
              What Makes Us Different
            </span>

            <h2
              className="mt-5 text-4xl font-bold
                         tracking-tight md:text-5xl"
            >
              Why Choose

              <span className="text-violet-400">
                {" "}SYRVEX?
              </span>
            </h2>

            <p className="mt-5 leading-relaxed text-slate-400">
              Our development approach is built around
              quality, transparency, and long-term
              business value.
            </p>

          </div>

          {/* Company Values */}

          <div
            className="mt-12 grid grid-cols-1 gap-6
                       sm:grid-cols-2 lg:grid-cols-3"
          >
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="group rounded-2xl border
                             border-white/10
                             bg-[#111827]/80 p-7
                             transition-all duration-300
                             hover:-translate-y-1
                             hover:border-violet-500/40"
                >
                  <div
                    className={`flex h-12 w-12
                      items-center justify-center
                      rounded-xl ${value.background}`}
                  >
                    <Icon
                      size={25}
                      className={value.color}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 text-xl font-bold">
                    {value.title}
                  </h3>

                  <p
                    className="mt-3 text-sm leading-relaxed
                               text-slate-400"
                  >
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
