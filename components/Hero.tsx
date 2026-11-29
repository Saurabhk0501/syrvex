
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  Cloud,
  Bot,
  Layers3,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const technologies = [
  ".NET",
  "React",
  "Angular",
  "Next.js",
  "TypeScript",
  "SQL Server",
  "Azure",
  "Docker",
];

const capabilities = [
  "Scalable Architecture",
  "Modern UI/UX",
  "Secure Development",
];

const floatingCards = [
  {
    title: "Development",
    icon: Code2,
    color: "text-violet-400",
    position: "left-0 top-[15%]",
  },
  {
    title: "Cloud",
    icon: Cloud,
    color: "text-cyan-400",
    position: "right-0 top-[12%]",
  },
  {
    title: "Architecture",
    icon: Layers3,
    color: "text-blue-400",
    position: "bottom-[12%] left-0",
  },
  {
    title: "Automation",
    icon: Bot,
    color: "text-purple-400",
    position: "bottom-[8%] right-0",
  },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      {/* Background Effects */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0
                   -z-10 hero-glow grid-background"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40
                   top-0 -z-10 h-[450px] w-[450px]
                   rounded-full bg-violet-600/10 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40
                   bottom-0 -z-10 h-[450px] w-[450px]
                   rounded-full bg-cyan-500/10 blur-[120px]"
      />

      <div className="section-container">

        <div
          className="grid min-h-[650px] items-center
                     gap-12 py-20 lg:grid-cols-2 lg:py-24"
        >

          {/* LEFT CONTENT */}

          <motion.div
            initial={reduceMotion ? false : {
              opacity: 0,
              y: 25,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
            }}
            className="relative z-10"
          >

            {/* Availability */}

            <div
              className="mb-7 inline-flex items-center gap-2
                         rounded-full border border-emerald-500/20
                         bg-emerald-500/5 px-4 py-2"
            >
              <span
                className="h-2 w-2 rounded-full
                           bg-emerald-400"
              />

              <span
                className="text-xs font-medium
                           text-emerald-300 sm:text-sm"
              >
                Available for new projects
              </span>
            </div>

            {/* Main Heading */}

            <h1
              id="hero-title"
              className="text-5xl font-bold leading-[1.08]
                         tracking-tight sm:text-6xl
                         xl:text-7xl"
            >
              Engineering the

              <span
                className="mt-2 block bg-gradient-to-r
                           from-violet-400 via-purple-400
                           to-cyan-400 bg-clip-text
                           text-transparent"
              >
                Digital Future.
              </span>
            </h1>

            {/* Business Description */}

            <p
              className="mt-7 max-w-xl text-base
                         leading-relaxed text-slate-400
                         sm:text-lg"
            >
              We build scalable software, modern
              websites, and intelligent digital
              solutions designed to help businesses
              grow, innovate, and succeed.
            </p>

            {/* CTA Buttons */}

            <div
              className="mt-9 flex flex-col
                         gap-4 sm:flex-row"
            >
              <Link
                href="/#contact"
                className="btn-primary"
              >
                Start Your Project

                <ArrowUpRight size={20} />
              </Link>

              <Link
                href="/#services"
                className="btn-secondary"
              >
                Explore Services

                <ArrowRight size={19} />
              </Link>
            </div>

            {/* Development Capabilities */}

            <div className="mt-9 flex flex-wrap gap-4">
              {capabilities.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2
                             text-xs text-slate-400"
                >
                  <CheckCircle2
                    size={16}
                    className="text-emerald-400"
                    aria-hidden="true"
                  />

                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT BRAND VISUAL */}

          <div
            aria-hidden="true"
            className="relative mx-auto aspect-square
                       w-full max-w-[500px]"
          >

            {/* Background Glow */}

            <div
              className="absolute inset-[12%]
                         rounded-full bg-violet-600/20
                         blur-[80px]"
            />

            <div
              className="absolute inset-[25%]
                         rounded-full bg-cyan-500/10
                         blur-[60px]"
            />

            {/* Orbit Rings */}

            <div
              className="absolute inset-[8%]
                         rounded-full border
                         border-violet-500/15"
            />

            <div
              className="absolute inset-[17%]
                         rounded-full border
                         border-cyan-500/20"
            />

            <div
              className="absolute inset-[28%]
                         rounded-full border
                         border-white/10"
            />

            <motion.div
              animate={
                reduceMotion
                  ? { rotate: 0 }
                  : { rotate: 360 }
              }
              transition={{
                duration: 35,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "linear",
              }}
              className="absolute inset-[8%]
                         rounded-full border
                         border-dashed border-violet-400/30"
            >
              <span
                className="absolute left-1/2 top-0
                           h-3 w-3 rounded-full
                           bg-cyan-400
                           shadow-[0_0_20px_#06b6d4]"
              />
            </motion.div>

            {/* Main Logo */}

            <motion.div
              animate={
                reduceMotion
                  ? { y: 0 }
                  : { y: [0, -12, 0] }
              }
              transition={{
                duration: 5,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 flex
                         items-center justify-center"
            >
              <Image
                src="/brand/logo-icon.svg"
                alt=""
                width={300}
                height={300}
                priority
                unoptimized
                className="h-auto w-[58%]
                           drop-shadow-[0_0_35px_rgba(124,58,237,0.45)]"
              />
            </motion.div>

            {/* Floating Cards */}

            {floatingCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.div
                  key={card.title}
                  animate={
                    reduceMotion
                      ? { y: 0 }
                      : { y: [0, -8, 0] }
                  }
                  transition={{
                    duration: 4.5 + index,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "easeInOut",
                  }}
                  className={`absolute ${card.position}
                    flex items-center gap-2 rounded-xl
                    border border-white/10
                    bg-[#111827]/90 px-3 py-3
                    shadow-xl backdrop-blur-xl sm:px-4`}
                >
                  <Icon
                    size={20}
                    className={card.color}
                  />

                  <span
                    className="text-[10px] font-medium
                               text-slate-200 sm:text-xs"
                  >
                    {card.title}
                  </span>
                </motion.div>
              );
            })}

            {/* Security Icon */}

            <div
              className="absolute left-1/2 top-[3%]
                         -translate-x-1/2 text-slate-500"
            >
              <ShieldCheck size={24} />
            </div>

          </div>
        </div>

        {/* TECHNOLOGY STACK */}

        <div
          className="border-t border-white/10
                     py-9 text-center"
        >
          <p
            className="text-xs font-medium uppercase
                       tracking-[0.25em] text-slate-400"
          >
            Technologies we work with
          </p>

          <div
            className="mt-7 flex flex-wrap items-center
                       justify-center gap-x-10 gap-y-5"
          >
            {technologies.map((technology) => (
              <span
                key={technology}
                className="font-semibold text-slate-400
                           transition-colors hover:text-white
                           sm:text-lg"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
