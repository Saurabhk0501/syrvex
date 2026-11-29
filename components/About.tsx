
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const strengths = [
  {
    number: "01",
    title: "Engineering Excellence",
    description:
      "Clean code, modern architecture and thoughtful engineering practices.",
  },
  {
    number: "02",
    title: "Security First",
    description:
      "Security-conscious development practices throughout the project lifecycle.",
  },
  {
    number: "03",
    title: "Scalable Solutions",
    description:
      "Flexible applications designed to evolve with your business requirements.",
  },
  {
    number: "04",
    title: "Transparent Communication",
    description:
      "Clear expectations, honest discussions and regular project updates.",
  },
  {
    number: "05",
    title: "Innovation Driven",
    description:
      "Practical use of modern technologies to solve meaningful business problems.",
  },
  {
    number: "06",
    title: "Ongoing Support",
    description:
      "Maintenance and technical support tailored to agreed project requirements.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0B1020] py-24 lg:py-32"
    >
      {/* Ambient Background */}

      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[160px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[160px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">

        {/* Main About Section */}

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Realistic Corporate Photography */}

          <div className="relative">

            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 sm:aspect-[5/4] lg:aspect-[4/5]">

              <Image
                src="/images/about/team.webp"
                alt="Illustrative technology team collaborating in a modern workspace"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B] via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-8">

                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-300">
                  Technology With Purpose
                </span>

                <h3 className="mt-3 text-2xl font-bold text-white md:text-3xl">
                  Building the Future,
                  <br />
                  One Solution at a Time.
                </h3>

              </div>

            </div>

            {/* Decorative Brand Detail */}

            <div className="absolute -bottom-5 -right-4 hidden h-28 w-28 rounded-2xl border border-violet-500/30 bg-violet-500/10 backdrop-blur-xl sm:flex sm:items-center sm:justify-center">

              <Image
                src="/brand/logo-icon.svg"
                alt="SYRVEX"
                width={65}
                height={65}
              />

            </div>

          </div>

          {/* Company Introduction */}

          <div>

            <div className="mb-6 flex items-center gap-3">

              <span className="h-px w-10 bg-violet-500" />

              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
                About SYRVEX Technologies
              </span>

            </div>

            <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl xl:text-6xl">

              Engineering Excellence.

              <span className="mt-2 block bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Real Business Impact.
              </span>

            </h2>

            <p className="mt-7 text-base leading-8 text-slate-400 lg:text-lg">
              SYRVEX Technologies is a technology solutions
              company focused on building reliable, scalable
              and meaningful digital products for modern
              businesses.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-400">
              We combine modern software engineering,
              thoughtful design and business-focused
              technology to help organizations solve
              complex challenges and create better
              digital experiences.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-400">
              From enterprise applications and web platforms
              to cloud infrastructure and business automation,
              our approach is centered on quality,
              transparency and long-term value.
            </p>

            {/* Business Focus */}

            <div className="mt-9 grid grid-cols-2 gap-5 border-y border-white/10 py-7">

              <div>
                <p className="text-3xl font-bold text-violet-400">
                  End-to-End
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  Technology Solutions
                </p>
              </div>

              <div className="border-l border-white/10 pl-5">
                <p className="text-3xl font-bold text-cyan-400">
                  Business First
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  Engineering Approach
                </p>
              </div>

            </div>

            <a
              href="#contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-violet-600 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
            >
              Let's Build Something Together

              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

          </div>

        </div>

        {/* Why Choose SYRVEX */}

        <div className="mt-28 lg:mt-36">

          <div className="mb-14 max-w-3xl">

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
              Why Choose SYRVEX
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-white md:text-5xl">
              More Than Development.

              <span className="mt-2 block text-slate-400">
                A Technology Partner.
              </span>
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-400">
              Our engineering principles are designed
              to support sustainable digital growth.
            </p>

          </div>

          {/* Minimal Numbered Values */}

          <div className="grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">

            {strengths.map((strength) => (

              <article
                key={strength.number}
                className="group border-t border-white/10 py-8 transition-colors hover:border-violet-500"
              >

                <span className="text-sm font-semibold tracking-widest text-violet-400">
                  {strength.number} /
                </span>

                <h3 className="mt-5 text-xl font-bold text-white transition-colors group-hover:text-violet-300">
                  {strength.title}
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-7 text-slate-400">
                  {strength.description}
                </p>

              </article>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}
