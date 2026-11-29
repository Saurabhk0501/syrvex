
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  MapPin,
  Globe,
} from "lucide-react";

const companyLinks = [
  { name: "About Us", href: "/#about" },
  { name: "Our Services", href: "/#services" },
  { name: "Technologies", href: "/#technologies" },
  { name: "Industries", href: "/#industries" },
  { name: "Our Projects", href: "/#portfolio" },
  { name: "Our Process", href: "/#process" },
  { name: "Contact Us", href: "/#contact" },
];

const services = [
  "Custom Software Development",
  "Web Development",
  "Mobile App Development",
  "E-commerce & Shopify",
  "AI & Business Automation",
  "Cloud & DevOps",
  "UI/UX Design",
  "IT Consulting & Support",
];

const projects = [
  { name: "LoanFlow", href: "/projects/loanflow" },
  { name: "MediTrack", href: "/projects/meditrack" },
  { name: "PropertyHub", href: "/projects/propertyhub" },
  { name: "ShopStream", href: "/projects/shopstream" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050914]">

      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-violet-600/10 blur-[150px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">

        {/* Premium CTA */}

        <div className="flex flex-col justify-between gap-8 border-b border-white/10 py-14 md:flex-row md:items-center lg:py-20">

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
              Ready to Get Started?
            </span>

            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl lg:text-5xl">
              Let's Build the Future.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              Your next digital transformation starts here.
            </p>
          </div>

          <Link
            href="/#contact"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-violet-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
          >
            Start Your Project
            <ArrowUpRight size={19} />
          </Link>

        </div>

        {/* Main Footer */}

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr_0.8fr]">

          {/* Company Information */}

          <div>
            <Link href="/">
              <Image
                src="/brand/logo-dark.svg"
                alt="SYRVEX Technologies"
                width={200}
                height={65}
                className="h-auto w-48"
              />
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
              SYRVEX Technologies delivers modern software,
              digital products and technology solutions
              designed around your business requirements.
            </p>

            <p className="mt-5 text-sm font-semibold text-violet-400">
              Engineering the Digital Future.
            </p>

            <div className="mt-7 space-y-4">

              <a
                href="mailto:hello@syrvex.co.in"
                className="flex items-center gap-3 text-sm text-slate-400 hover:text-white"
              >
                <Mail size={17} className="shrink-0 text-violet-400" />
                hello@syrvex.co.in
              </a>

              <div className="flex items-center gap-3 text-sm text-slate-400">
                <MapPin size={17} className="shrink-0 text-violet-400" />
                Pune, Maharashtra, India
              </div>

              <a
                href="https://www.syrvex.co.in"
                className="flex items-center gap-3 text-sm text-slate-400 hover:text-white"
              >
                <Globe size={17} className="shrink-0 text-violet-400" />
                www.syrvex.co.in
              </a>

            </div>
          </div>

          {/* Company Links */}

          <div>

            <h3 className="mb-6 text-base font-bold text-white">
              Company
            </h3>

            <ul className="space-y-4">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-violet-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

          </div>

          {/* Services */}

          <div>

            <h3 className="mb-6 text-base font-bold text-white">
              Our Services
            </h3>

            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="/#services"
                    className="text-sm text-slate-400 transition-colors hover:text-violet-300"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>

          </div>

          {/* Featured Projects */}

          <div>

            <h3 className="mb-6 text-base font-bold text-white">
              Featured Projects
            </h3>

            <ul className="space-y-4">
              {projects.map((project) => (
                <li key={project.name}>
                  <Link
                    href={project.href}
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-violet-300"
                  >
                    {project.name}
                    <ArrowUpRight size={13} />
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mb-5 mt-9 text-base font-bold text-white">
              Legal
            </h3>

            <div className="space-y-4">
              <Link
                href="/privacy-policy"
                className="block text-sm text-slate-400 hover:text-white"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms"
                className="block text-sm text-slate-400 hover:text-white"
              >
                Terms & Conditions
              </Link>
            </div>

          </div>

        </div>

        {/* Brand Wordmark */}

        <div
          aria-hidden="true"
          className="select-none overflow-hidden border-t border-white/5 py-5 text-center text-[15vw] font-black leading-none tracking-tight text-white/[0.035] lg:text-[160px]"
        >
          SYRVEX
        </div>

        {/* Copyright */}

        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 md:flex-row">

          <p className="text-center text-xs text-slate-500 md:text-left">
            © {new Date().getFullYear()} SYRVEX Technologies.
            All rights reserved.
          </p>

          <p className="text-xs text-slate-500">
            Designed & Engineered in India.
          </p>

          <Link
            href="/#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition-colors hover:border-violet-500 hover:text-white"
          >
            <ArrowUp size={18} />
          </Link>

        </div>

      </div>

    </footer>
  );
}
