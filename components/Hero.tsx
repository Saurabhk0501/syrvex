
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
} from "lucide-react";

const capabilities = [
  {
    number: "01",
    title: "Software Engineering",
    description: "Reliable enterprise applications",
  },
  {
    number: "02",
    title: "Digital Innovation",
    description: "Modern digital experiences",
  },
  {
    number: "03",
    title: "Cloud Solutions",
    description: "Scalable infrastructure",
  },
  {
    number: "04",
    title: "Business Automation",
    description: "Intelligent digital workflows",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden bg-[#080D1B]"
    >
      {/* Cinematic Background Image */}

      <div className="absolute inset-0 -z-20">

        <Image
          src="/images/hero/hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

      </div>

      {/* Dark Cinematic Overlays */}

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080D1B] via-[#080D1B]/90 to-[#080D1B]/35" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#080D1B] via-transparent to-[#080D1B]/40" />

      <div className="absolute inset-0 -z-10 bg-[#080D1B]/20" />

      {/* Ambient Brand Lighting */}

      <div className="pointer-events-none absolute -left-48 top-24 -z-10 h-[500px] w-[500px] rounded-full bg-violet-600/15 blur-[180px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[180px]" />

      {/* Main Container */}

      <div className="relative mx-auto w-full max-w-[1440px] px-6 pb-12 pt-36 lg:px-12 lg:pt-44">

        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">

          {/* Hero Content */}

          <div className="max-w-4xl">

            {/* Availability Badge */}

            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-2 backdrop-blur-md">

              <span className="relative flex h-2 w-2">

                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />

              </span>

              <span className="text-xs font-medium tracking-wide text-emerald-300">
                Available for new projects
              </span>

            </div>

            {/* Company Identity */}

            <div className="mt-8 flex items-center gap-3">

              <span className="h-px w-10 bg-violet-400" />

              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-300">
                SYRVEX Technologies
              </span>

            </div>

            {/* Main Headline */}

            <h1 className="mt-6 text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-[88px]">

              Engineering the

              <span className="mt-2 block bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Digital Future.
              </span>

            </h1>

            {/* Hero Description */}

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg lg:text-xl">

              We build scalable software, intelligent digital
              products and modern technology solutions that
              help businesses innovate, grow and move forward.

            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 lg:text-base">

              From enterprise applications to cloud-powered
              digital experiences, we turn complex business
              requirements into meaningful technology solutions.

            </p>

            {/* Primary Actions */}

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">

              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-violet-600/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-violet-600/40 motion-reduce:transform-none"
              >

                Start Your Project

                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />

              </a>

              <a
                href="#portfolio"
                className="group inline-flex items-center justify-center gap-3 rounded-xl border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-violet-400/50 hover:bg-white/10"
              >

                Explore Our Work

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />

              </a>

            </div>

            {/* Core Technology Labels */}

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">

              {[
                "Enterprise Software",
                "Web & Mobile",
                "AI & Automation",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-slate-400"
                >

                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />

                  {item}

                </div>

              ))}

            </div>

          </div>

          {/* Premium Brand Feature */}

          <div className="relative hidden min-h-[420px] items-center justify-center lg:flex">

            <div className="absolute h-[300px] w-[300px] rounded-full bg-violet-500/10 blur-[100px]" />

            <div className="relative w-full max-w-[380px] rounded-3xl border border-white/10 bg-[#080D1B]/45 p-12 text-center shadow-2xl backdrop-blur-xl">

              <div className="absolute left-0 right-0 top-0 mx-auto h-px w-2/3 bg-gradient-to-r from-transparent via-violet-400 to-transparent" />

              <Image
                src="/brand/logo-icon.svg"
                alt="SYRVEX Technologies brand symbol"
                width={200}
                height={200}
                className="mx-auto h-auto w-44 drop-shadow-[0_0_35px_rgba(139,92,246,0.4)]"
              />

              <p className="mt-8 text-2xl font-bold tracking-[0.25em] text-white">
                SYRVEX
              </p>

              <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.4em] text-slate-400">
                Technologies
              </p>

              <div className="my-7 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              <p className="text-sm leading-6 text-slate-300">
                Engineering the Digital Future.
              </p>

              <div className="mt-5 flex items-center justify-center gap-2">

                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />

                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />

                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />

              </div>

            </div>

          </div>

        </div>

        {/* Business Capabilities */}

        <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/15 pt-9 lg:mt-24 lg:grid-cols-4">

          {capabilities.map((capability) => (

            <div key={capability.number}>

              <span className="text-xs font-semibold tracking-widest text-violet-400">
                {capability.number} /
              </span>

              <h2 className="mt-3 text-base font-semibold text-white lg:text-lg">
                {capability.title}
              </h2>

              <p className="mt-2 text-xs leading-6 text-slate-400 lg:text-sm">
                {capability.description}
              </p>

            </div>

          ))}

        </div>

        {/* Scroll Indicator */}

        <div className="mt-12 hidden justify-center lg:flex">

          <a
            href="#services"
            aria-label="Explore our services"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-400 transition-colors hover:border-violet-400 hover:text-white"
          >
            <ArrowDown size={19} />
          </a>

        </div>

      </div>

    </section>
  );
}
