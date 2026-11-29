
"use client";

import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Custom Software Development",
    image: "/images/services/software.webp",
    color: "#A78BFA",
    description:
      "Scalable, secure and reliable software engineered around your unique business requirements.",
    features: [
      "Enterprise Applications",
      "REST API Development",
      "Microservices Architecture",
      "Database Solutions",
    ],
  },
  {
    number: "02",
    title: "Web Development",
    image: "/images/services/web.webp",
    color: "#22D3EE",
    description:
      "Modern, responsive and high-performance digital experiences that strengthen your online presence.",
    features: [
      "Business Websites",
      "Full Stack Web Applications",
      "CMS Solutions",
      "Website Optimization",
    ],
  },
  {
    number: "03",
    title: "Mobile App Development",
    image: "/images/services/mobile.webp",
    color: "#60A5FA",
    description:
      "Intuitive mobile applications designed to connect your business with customers on the go.",
    features: [
      "Android & iOS Applications",
      "Cross-platform Development",
      "API Integration",
      "Mobile UI/UX",
    ],
  },
  {
    number: "04",
    title: "E-commerce & Shopify",
    image: "/images/services/ecommerce.webp",
    color: "#34D399",
    description:
      "Powerful digital commerce solutions designed to simplify shopping and support business growth.",
    features: [
      "Shopify Store Development",
      "Custom E-commerce Websites",
      "Payment Gateway Integration",
      "Inventory Management",
    ],
  },
  {
    number: "05",
    title: "AI & Business Automation",
    image: "/images/services/ai.webp",
    color: "#C084FC",
    description:
      "Intelligent automation solutions that streamline operations and improve business productivity.",
    features: [
      "AI-powered Applications",
      "Workflow Automation",
      "Intelligent Chatbots",
      "Business Process Integration",
    ],
  },
  {
    number: "06",
    title: "Cloud & DevOps",
    image: "/images/services/cloud.webp",
    color: "#38BDF8",
    description:
      "Reliable cloud infrastructure and automated delivery pipelines built for modern applications.",
    features: [
      "Azure & AWS Solutions",
      "CI/CD Pipelines",
      "Docker & Containers",
      "Cloud Migration",
    ],
  },
  {
    number: "07",
    title: "UI/UX Design",
    image: "/images/services/design.webp",
    color: "#F472B6",
    description:
      "Meaningful digital experiences that combine intuitive usability with modern visual design.",
    features: [
      "User Interface Design",
      "User Experience Design",
      "Interactive Prototyping",
      "Design Systems",
    ],
  },
  {
    number: "08",
    title: "IT Consulting & Support",
    image: "/images/services/consulting.webp",
    color: "#FBBF24",
    description:
      "Technology guidance and dependable technical support aligned with your business objectives.",
    features: [
      "Technology Consulting",
      "Solution Architecture",
      "Application Maintenance",
      "Technical Support",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#080D1B] py-24 lg:py-32"
    >
      {/* Background Decoration */}

      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[150px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">

        {/* Section Heading */}

        <div className="mb-16 max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-violet-500" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
              Our Expertise
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            Technology Solutions.
            <br />

            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Built for Real Impact.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 lg:text-lg">
            From innovative digital products to enterprise software,
            we deliver technology solutions designed around your
            business ambitions.
          </p>
        </div>

        {/* Services Grid */}

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-4">

          {services.map((service) => (
            <article
              key={service.number}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101625] transition-all duration-500 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-950/20"
            >

              {/* Realistic Service Photography */}

              <div className="relative h-52 w-full overflow-hidden">

                <Image
                  src={service.image}
                  alt={`${service.title} technology solution`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover brightness-90 transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#101625] via-[#080D1B]/10 to-black/20" />

                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-medium tracking-widest text-white backdrop-blur-md">
                  {service.number}
                </span>
              </div>

              {/* Card Content */}

              <div className="flex flex-1 flex-col px-6 pb-6 pt-3">

                <h3
                  className="min-h-[3.5rem] text-xl font-bold leading-snug text-white"
                >
                  {service.title}
                </h3>

                <p className="mt-3 min-h-[6rem] text-sm leading-7 text-slate-400">
                  {service.description}
                </p>

                <ul className="mb-7 mt-5 space-y-3">

                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <Check
                        size={15}
                        strokeWidth={2.5}
                        className="mt-0.5 shrink-0"
                        style={{ color: service.color }}
                      />

                      <span>{feature}</span>
                    </li>
                  ))}

                </ul>

                {/* Card Footer */}

                <div className="mt-auto border-t border-white/10 pt-5">

                  <a
                    href="#contact"
                    style={{ color: service.color }}
                    className="flex items-center justify-between gap-2 text-sm font-semibold"
                  >
                    Discuss Your Project

                    <ArrowUpRight
                      size={18}
                      className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </a>

                </div>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}
