
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import {
  Code2,
  Globe,
  Smartphone,
  ShoppingCart,
  Bot,
  Cloud,
  Palette,
  Settings,
  ArrowUpRight,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";

interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  background: string;
  features: string[];
}

const services: Service[] = [
  {
    id: "software-development",
    title: "Custom Software Development",
    description:
      "Scalable and reliable software applications designed around your business requirements.",
    icon: Code2,
    color: "text-violet-400",
    background: "bg-violet-500/10",
    features: [
      "Enterprise Applications",
      "REST API Development",
      "Microservices Architecture",
      "Database Solutions",
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Modern, responsive and high-performance websites that strengthen your digital presence.",
    icon: Globe,
    color: "text-cyan-400",
    background: "bg-cyan-500/10",
    features: [
      "Business Websites",
      "Full Stack Web Applications",
      "CMS Solutions",
      "Website Optimization",
    ],
  },
  {
    id: "mobile-development",
    title: "Mobile App Development",
    description:
      "User-friendly mobile solutions that connect your business with customers on the go.",
    icon: Smartphone,
    color: "text-blue-400",
    background: "bg-blue-500/10",
    features: [
      "Android & iOS Applications",
      "Cross-platform Development",
      "API Integration",
      "Mobile UI/UX",
    ],
  },
  {
    id: "ecommerce-development",
    title: "E-commerce & Shopify",
    description:
      "Modern online stores designed to simplify shopping and support business growth.",
    icon: ShoppingCart,
    color: "text-emerald-400",
    background: "bg-emerald-500/10",
    features: [
      "Shopify Store Development",
      "Custom E-commerce Websites",
      "Payment Gateway Integration",
      "Inventory Management",
    ],
  },
  {
    id: "ai-automation",
    title: "AI & Business Automation",
    description:
      "Intelligent technology solutions that streamline repetitive tasks and business workflows.",
    icon: Bot,
    color: "text-purple-400",
    background: "bg-purple-500/10",
    features: [
      "AI API Integration",
      "Workflow Automation",
      "Intelligent Chatbots",
      "Business Process Automation",
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    description:
      "Reliable cloud infrastructure and streamlined deployment processes for modern applications.",
    icon: Cloud,
    color: "text-sky-400",
    background: "bg-sky-500/10",
    features: [
      "Azure & AWS Deployment",
      "CI/CD Pipelines",
      "Docker Containerization",
      "Application Monitoring",
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "Clean, intuitive and visually engaging digital experiences focused on usability.",
    icon: Palette,
    color: "text-pink-400",
    background: "bg-pink-500/10",
    features: [
      "User Interface Design",
      "Wireframing & Prototyping",
      "Responsive Design",
      "Design Systems",
    ],
  },
  {
    id: "it-consulting",
    title: "IT Consulting & Support",
    description:
      "Practical technical guidance and ongoing application support for your business.",
    icon: Settings,
    color: "text-amber-400",
    background: "bg-amber-500/10",
    features: [
      "Technical Consulting",
      "Software Maintenance",
      "Performance Optimization",
      "Application Modernization",
    ],
  },
];

export default function Services() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative isolate overflow-hidden
                 section-padding"
    >
      {/* Background Effects */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
                   -left-48 top-20 -z-10
                   h-[450px] w-[450px] rounded-full
                   bg-violet-600/10 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
                   -right-48 bottom-20 -z-10
                   h-[450px] w-[450px] rounded-full
                   bg-cyan-500/10 blur-[130px]"
      />

      <div className="section-container">

        {/* Section Header */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <span
            className="inline-flex rounded-full
                       border border-violet-500/20
                       bg-violet-500/10 px-4 py-2
                       text-xs font-semibold uppercase
                       tracking-[0.2em] text-violet-400"
          >
            Our Expertise
          </span>

          <h2
            id="services-title"
            className="mt-6 text-4xl font-bold
                       tracking-tight md:text-5xl
                       lg:text-6xl"
          >
            Technology Solutions

            <span
              className="mt-2 block bg-gradient-to-r
                         from-violet-400 to-cyan-400
                         bg-clip-text text-transparent"
            >
              Built for Your Business.
            </span>
          </h2>

          <p
            className="mx-auto mt-6 max-w-2xl
                       text-base leading-relaxed
                       text-slate-400 md:text-lg"
          >
            From concept to deployment, we turn
            business challenges into powerful
            digital solutions.
          </p>
        </motion.div>

        {/* Services Grid */}

        <div
          className="mt-16 grid grid-cols-1
                     gap-6 sm:grid-cols-2
                     lg:grid-cols-3 xl:grid-cols-4"
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                id={service.id}
                key={service.id}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 20 }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.1,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion
                    ? 0
                    : (index % 4) * 0.08,
                }}
                className="group relative flex
                           h-full flex-col
                           overflow-hidden rounded-2xl
                           border border-white/10
                           bg-[#111827]/80 p-6
                           transition-colors duration-300
                           hover:border-violet-500/40"
              >

                {/* Service Icon */}

                <div
                  className={`flex h-14 w-14
                    items-center justify-center
                    rounded-2xl ${service.background}`}
                >
                  <Icon
                    size={28}
                    className={service.color}
                    aria-hidden="true"
                  />
                </div>

                {/* Service Title */}

                <h3
                  className="mt-6 text-xl font-bold
                             leading-snug text-white"
                >
                  {service.title}
                </h3>

                {/* Service Description */}

                <p
                  className="mt-4 text-sm leading-relaxed
                             text-slate-400"
                >
                  {service.description}
                </p>

                {/* Service Features */}

                <ul className="my-6 space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start
                                 gap-2 text-xs
                                 leading-relaxed
                                 text-slate-300"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0
                                   text-emerald-400"
                        aria-hidden="true"
                      />

                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Service CTA */}

                <div
                  className="mt-auto border-t
                             border-white/10 pt-5"
                >
                  <Link
                    href="/#contact"
                    aria-label={`Discuss ${service.title}`}
                    className={`flex items-center
                      justify-between gap-2
                      text-sm font-semibold
                      ${service.color}`}
                  >
                    Discuss Your Project

                    <ArrowUpRight
                      size={18}
                      className="shrink-0
                                 transition-transform
                                 group-hover:-translate-y-1
                                 group-hover:translate-x-1"
                    />
                  </Link>
                </div>

              </motion.article>
            );
          })}
        </div>

        {/* Bottom Call To Action */}

        <div
          className="relative mt-14 overflow-hidden
                     rounded-3xl border border-violet-500/20
                     bg-[#111827] px-6 py-10
                     md:px-12 md:py-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute
                       right-0 top-0 h-64 w-64
                       rounded-full bg-violet-600/10
                       blur-[100px]"
          />

          <div
            className="relative flex flex-col
                       items-start justify-between
                       gap-8 lg:flex-row lg:items-center"
          >
            <div>
              <h3
                className="text-2xl font-bold
                           md:text-3xl"
              >
                Have a unique project in mind?
              </h3>

              <p
                className="mt-3 max-w-xl
                           leading-relaxed text-slate-400"
              >
                Tell us about your business requirements.
                We can help you explore the right
                technology solution for your project.
              </p>
            </div>

            <Link
              href="/#contact"
              className="btn-primary shrink-0"
            >
              Let&apos;s Discuss Your Project

              <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
