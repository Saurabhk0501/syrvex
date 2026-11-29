
import Link from "next/link";

import {
  HeartPulse,
  Landmark,
  Building2,
  ShoppingBag,
  GraduationCap,
  Building,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

interface Industry {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  background: string;
  solutions: string[];
}

const industries: Industry[] = [
  {
    title: "Healthcare",
    description:
      "Digital solutions designed to simplify healthcare operations and improve accessibility.",
    icon: HeartPulse,
    color: "text-cyan-400",
    background: "bg-cyan-500/10",
    solutions: [
      "Healthcare Management Systems",
      "Patient Portals",
      "Appointment Management",
    ],
  },
  {
    title: "Banking & FinTech",
    description:
      "Software solutions for financial operations, customer workflows and data management.",
    icon: Landmark,
    color: "text-violet-400",
    background: "bg-violet-500/10",
    solutions: [
      "Loan Management Systems",
      "Financial Dashboards",
      "Payment Integrations",
    ],
  },
  {
    title: "Real Estate",
    description:
      "Modern digital platforms for property management and real estate businesses.",
    icon: Building2,
    color: "text-blue-400",
    background: "bg-blue-500/10",
    solutions: [
      "Property Management",
      "Property Listing Platforms",
      "Resident Portals",
    ],
  },
  {
    title: "Retail & E-commerce",
    description:
      "Connected digital shopping experiences and business management solutions.",
    icon: ShoppingBag,
    color: "text-emerald-400",
    background: "bg-emerald-500/10",
    solutions: [
      "E-commerce Websites",
      "Inventory Management",
      "Order Management",
    ],
  },
  {
    title: "Education",
    description:
      "Accessible digital tools to support learning and institutional administration.",
    icon: GraduationCap,
    color: "text-amber-400",
    background: "bg-amber-500/10",
    solutions: [
      "Learning Platforms",
      "Student Management",
      "Educational Portals",
    ],
  },
  {
    title: "Small & Medium Businesses",
    description:
      "Practical and scalable technology solutions for growing businesses.",
    icon: Building,
    color: "text-pink-400",
    background: "bg-pink-500/10",
    solutions: [
      "Business Websites",
      "CRM Applications",
      "Workflow Automation",
    ],
  },
];

export default function Industries() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="relative isolate overflow-hidden
                 border-y border-white/5 section-padding"
    >
      <div className="section-container">

        {/* Section Header */}

        <div className="mx-auto max-w-3xl text-center">

          <span
            className="inline-flex rounded-full
                       border border-violet-500/20
                       bg-violet-500/10 px-4 py-2
                       text-xs font-semibold uppercase
                       tracking-[0.2em] text-violet-400"
          >
            Industry Solutions
          </span>

          <h2
            id="industries-title"
            className="mt-6 text-4xl font-bold
                       tracking-tight md:text-5xl"
          >
            Technology Across

            <span
              className="mt-2 block bg-gradient-to-r
                         from-violet-400 to-cyan-400
                         bg-clip-text text-transparent"
            >
              Industries.
            </span>
          </h2>

          <p
            className="mt-6 text-base leading-relaxed
                       text-slate-400 md:text-lg"
          >
            Explore how custom technology solutions
            can address the unique challenges of
            different business sectors.
          </p>

        </div>

        {/* Industry Cards */}

        <div
          className="mt-14 grid grid-cols-1
                     gap-6 sm:grid-cols-2
                     lg:grid-cols-3"
        >
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <article
                key={industry.title}
                className="group flex flex-col
                           rounded-2xl border
                           border-white/10
                           bg-[#111827]/80 p-7
                           transition-colors duration-300
                           hover:border-violet-500/40"
              >

                <div
                  className={`flex h-14 w-14
                    items-center justify-center
                    rounded-2xl ${industry.background}`}
                >
                  <Icon
                    size={28}
                    className={industry.color}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {industry.title}
                </h3>

                <p
                  className="mt-4 text-sm leading-relaxed
                             text-slate-400"
                >
                  {industry.description}
                </p>

                <ul className="my-6 space-y-3">
                  {industry.solutions.map((solution) => (
                    <li
                      key={solution}
                      className="flex items-center gap-3
                                 text-sm text-slate-300"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0
                                   rounded-full bg-violet-400"
                      />

                      {solution}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/#contact"
                  aria-label={`Discuss ${industry.title} solutions`}
                  className={`mt-auto flex items-center
                    justify-between border-t
                    border-white/10 pt-5
                    text-sm font-semibold ${industry.color}`}
                >
                  Discuss Your Requirements

                  <ArrowUpRight size={18} />
                </Link>

              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
