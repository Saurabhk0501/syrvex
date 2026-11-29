
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const industries = [
  {
    number: "01",
    title: "Healthcare",
    subtitle: "Digital Healthcare Solutions",
    image: "/images/industries/healthcare.webp",
    description:
      "Technology solutions designed to simplify healthcare operations, improve patient experiences and support secure data management.",
    features: [
      "Hospital Management",
      "Patient Portals",
      "Healthcare Analytics",
    ],
  },
  {
    number: "02",
    title: "Banking & FinTech",
    subtitle: "Secure Financial Technology",
    image: "/images/industries/banking.webp",
    description:
      "Reliable financial technology solutions focused on operational efficiency, secure transactions and digital experiences.",
    features: [
      "Loan Management",
      "Payment Integration",
      "Financial Automation",
    ],
  },
  {
    number: "03",
    title: "Real Estate",
    subtitle: "Intelligent Property Solutions",
    image: "/images/industries/realestate.webp",
    description:
      "Modern digital platforms designed to streamline property operations and improve tenant and customer experiences.",
    features: [
      "Property Management",
      "Resident Portals",
      "Real Estate Platforms",
    ],
  },
  {
    number: "04",
    title: "Retail & E-commerce",
    subtitle: "Connected Commerce",
    image: "/images/industries/retail.webp",
    description:
      "Digital commerce platforms that connect customers, products, inventory and business operations.",
    features: [
      "Online Stores",
      "Inventory Management",
      "Order Management",
    ],
  },
  {
    number: "05",
    title: "Education",
    subtitle: "Digital Learning Solutions",
    image: "/images/industries/education.webp",
    description:
      "Accessible digital learning platforms designed to support educational institutions, educators and students.",
    features: [
      "Learning Platforms",
      "Student Portals",
      "Education Management",
    ],
  },
  {
    number: "06",
    title: "Small & Medium Businesses",
    subtitle: "Business Digital Transformation",
    image: "/images/industries/business.webp",
    description:
      "Flexible technology solutions that help growing businesses simplify workflows and strengthen their digital presence.",
    features: [
      "Business Websites",
      "Workflow Automation",
      "Custom CRM Solutions",
    ],
  },
];

export default function Industries() {
  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-[#0B1020] py-24 lg:py-32"
    >
      {/* Ambient Background */}

      <div className="pointer-events-none absolute -left-48 top-24 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[160px]" />

      <div className="pointer-events-none absolute -right-48 bottom-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[160px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">

        {/* Section Heading */}

        <div className="mb-16 max-w-4xl">

          <div className="mb-5 flex items-center gap-3">

            <span className="h-px w-10 bg-violet-500" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
              Industries We Serve
            </span>

          </div>

          <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">

            Industry Expertise.

            <span className="mt-2 block bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Technology Without Limits.
            </span>

          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 lg:text-lg">
            Every industry has unique challenges.
            We design technology solutions around
            business requirements, industry workflows
            and long-term digital growth.
          </p>

        </div>

        {/* Industry Photography Grid */}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

          {industries.map((industry) => (

            <article
              key={industry.number}
              className="group relative flex min-h-[460px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-[#101625] transition-all duration-500 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-950/30"
            >

              {/* Full Background Photography */}

              <Image
                src={industry.image}
                alt={`${industry.title} industry illustration`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Cinematic Overlay */}

              <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B] via-[#080D1B]/90 to-black/10" />

              <div className="absolute inset-0 bg-gradient-to-r from-[#080D1B]/30 to-transparent" />

              {/* Industry Number */}

              <div className="absolute left-6 top-6">

                <span className="rounded-full border border-white/20 bg-black/30 px-4 py-2 text-xs font-medium tracking-widest text-white backdrop-blur-lg">
                  {industry.number} / INDUSTRY
                </span>

              </div>

              {/* Industry Content */}

              <div className="relative z-10 p-7 lg:p-8">

                <span className="text-xs font-semibold uppercase tracking-widest text-violet-300">
                  {industry.subtitle}
                </span>

                <h3 className="mt-3 text-2xl font-bold leading-tight text-white lg:text-3xl">
                  {industry.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {industry.description}
                </p>

                {/* Related Solutions */}

                <div className="mt-5 flex flex-wrap gap-2">

                  {industry.features.map((feature) => (

                    <span
                      key={feature}
                      className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-slate-200 backdrop-blur-sm"
                    >
                      {feature}
                    </span>

                  ))}

                </div>

                {/* CTA */}

                <div className="mt-7 border-t border-white/15 pt-5">

                  <a
                    href="#contact"
                    className="flex items-center justify-between text-sm font-semibold text-violet-300 transition-colors hover:text-white"
                  >

                    Discuss Industry Solutions

                    <ArrowUpRight
                      size={19}
                      className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />

                  </a>

                </div>

              </div>

            </article>

          ))}

        </div>

        {/* Industry CTA */}

        <div className="mt-14 flex flex-col justify-between gap-7 rounded-2xl border border-white/10 bg-gradient-to-r from-violet-500/10 to-cyan-500/5 p-8 md:flex-row md:items-center lg:p-10">

          <div>

            <h3 className="text-2xl font-bold text-white">
              Don't See Your Industry?
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
              We can explore custom technology solutions
              based on your specific business challenges
              and requirements.
            </p>

          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-violet-600 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
          >

            Let's Discuss Your Business

            <ArrowUpRight size={18} />

          </a>

        </div>

      </div>

    </section>
  );
}
