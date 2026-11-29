
import Image from "next/image";
import Link from "next/link";

import {
  Mail,
  MapPin,
  Globe,
  ArrowUpRight,
  Code2,
  ArrowUp,
} from "lucide-react";

// Quick Navigation Links

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/#about" },
  { name: "Our Services", href: "/#services" },
  { name: "Technologies", href: "/#technologies" },
  { name: "Industries", href: "/#industries" },
  { name: "Portfolio", href: "/#portfolio" },
  { name: "Our Process", href: "/#process" },
  { name: "Contact Us", href: "/#contact" },
];

// Service Links

const services = [
  {
    name: "Software Development",
    href: "/#software-development",
  },
  {
    name: "Web Development",
    href: "/#web-development",
  },
  {
    name: "Mobile App Development",
    href: "/#mobile-development",
  },
  {
    name: "E-commerce & Shopify",
    href: "/#ecommerce-development",
  },
  {
    name: "AI & Automation",
    href: "/#ai-automation",
  },
  {
    name: "Cloud & DevOps",
    href: "/#cloud-devops",
  },
  {
    name: "UI/UX Design",
    href: "/#ui-ux-design",
  },
  {
    name: "IT Consulting",
    href: "/#it-consulting",
  },
];

// Common Styles

const linkClass =
  "text-sm text-slate-400 transition-colors duration-200 hover:text-violet-400";

const socialClass =
  "flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition-all duration-300 hover:border-violet-500 hover:bg-violet-500/10 hover:text-violet-400";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      aria-label="Website footer"
      className="relative isolate overflow-hidden
                 border-t border-white/10 bg-[#080D1B]"
    >

      {/* Background Glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
                   -left-40 bottom-0 -z-10
                   h-[400px] w-[400px] rounded-full
                   bg-violet-600/10 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
                   -right-40 top-0 -z-10
                   h-[400px] w-[400px] rounded-full
                   bg-cyan-500/10 blur-[130px]"
      />

      {/* Footer CTA */}

      <div className="section-container py-12">

        <div
          className="relative overflow-hidden
                     rounded-3xl border border-violet-500/20
                     bg-gradient-to-r from-violet-600/10
                     to-cyan-500/5 p-7 md:p-10"
        >

          <div
            className="relative flex flex-col
                       items-start justify-between
                       gap-7 lg:flex-row lg:items-center"
          >

            <div>

              <p
                className="mb-3 text-xs font-semibold
                           uppercase tracking-widest
                           text-violet-400"
              >
                Have a Project in Mind?
              </p>

              <h2 className="text-3xl font-bold md:text-4xl">
                Let&apos;s Build Something Great.
              </h2>

              <p className="mt-3 max-w-xl text-slate-400">
                Turn your business ideas into digital
                reality with SYRVEX Technologies.
              </p>

            </div>

            <Link
              href="/#contact"
              className="btn-primary shrink-0"
            >
              Start Your Project

              <ArrowUpRight
                size={20}
                aria-hidden="true"
              />
            </Link>

          </div>

        </div>

      </div>

      {/* Main Footer */}

      <div className="section-container pb-14">

        <div
          className="grid grid-cols-1 gap-10
                     sm:grid-cols-2 lg:grid-cols-4"
        >

          {/* Company Information */}

          <div>

            <Link
              href="/"
              aria-label="SYRVEX Technologies Home"
              className="inline-block"
            >
              <Image
                src="/brand/logo-dark.svg"
                alt="SYRVEX Technologies"
                width={220}
                height={58}
                unoptimized
                className="h-auto w-[210px]"
              />
            </Link>

            <p
              className="mt-5 text-sm leading-relaxed
                         text-slate-400"
            >
              Engineering the Digital Future.
              We build scalable software, modern
              websites and intelligent digital
              solutions for ambitious businesses.
            </p>

            {/* Social & Repository Links */}

            <div className="mt-6 flex flex-wrap gap-3">

              <a
                href="https://github.com/Saurabhk0501/syrvex"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SYRVEX GitHub Repository"
                title="GitHub Repository"
                className={socialClass}
              >
                <Code2
                  size={20}
                  aria-hidden="true"
                />
              </a>

              <a
                href="mailto:hello@syrvex.co.in"
                aria-label="Email SYRVEX Technologies"
                title="Email Us"
                className={socialClass}
              >
                <Mail
                  size={20}
                  aria-hidden="true"
                />
              </a>

              <a
                href="https://syrvex.co.in"
                aria-label="SYRVEX Official Website"
                title="Official Website"
                className={socialClass}
              >
                <Globe
                  size={20}
                  aria-hidden="true"
                />
              </a>

            </div>

          </div>

          {/* Quick Links */}

          <nav aria-label="Footer quick links">

            <h3 className="mb-6 text-lg font-bold">
              Quick Links
            </h3>

            <ul className="space-y-3.5">

              {quickLinks.map((link) => (
                <li key={link.name}>

                  <Link
                    href={link.href}
                    className={linkClass}
                  >
                    {link.name}
                  </Link>

                </li>
              ))}

            </ul>

          </nav>

          {/* Service Links */}

          <nav aria-label="Footer service links">

            <h3 className="mb-6 text-lg font-bold">
              Our Services
            </h3>

            <ul className="space-y-3.5">

              {services.map((service) => (
                <li key={service.name}>

                  <Link
                    href={service.href}
                    className={linkClass}
                  >
                    {service.name}
                  </Link>

                </li>
              ))}

            </ul>

          </nav>

          {/* Contact Information */}

          <div>

            <h3 className="mb-6 text-lg font-bold">
              Get in Touch
            </h3>

            <div className="space-y-5">

              {/* Email */}

              <a
                href="mailto:hello@syrvex.co.in"
                className="group flex items-start gap-3"
              >

                <div
                  className="flex h-10 w-10 shrink-0
                             items-center justify-center
                             rounded-xl bg-violet-500/10"
                >
                  <Mail
                    size={19}
                    className="text-violet-400"
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0">

                  <p className="text-xs text-slate-500">
                    Email Address
                  </p>

                  <p
                    className="mt-1 break-all text-sm
                               text-slate-300
                               group-hover:text-violet-400"
                  >
                    hello@syrvex.co.in
                  </p>

                </div>

              </a>

              {/* Location */}

              <div className="flex items-start gap-3">

                <div
                  className="flex h-10 w-10 shrink-0
                             items-center justify-center
                             rounded-xl bg-cyan-500/10"
                >
                  <MapPin
                    size={19}
                    className="text-cyan-400"
                    aria-hidden="true"
                  />
                </div>

                <div>

                  <p className="text-xs text-slate-500">
                    Our Location
                  </p>

                  <p className="mt-1 text-sm text-slate-300">
                    Pune, Maharashtra, India
                  </p>

                </div>

              </div>

              {/* Website */}

              <a
                href="https://syrvex.co.in"
                className="group flex items-start gap-3"
              >

                <div
                  className="flex h-10 w-10 shrink-0
                             items-center justify-center
                             rounded-xl bg-blue-500/10"
                >
                  <Globe
                    size={19}
                    className="text-blue-400"
                    aria-hidden="true"
                  />
                </div>

                <div>

                  <p className="text-xs text-slate-500">
                    Official Website
                  </p>

                  <p
                    className="mt-1 text-sm text-slate-300
                               group-hover:text-violet-400"
                  >
                    syrvex.co.in
                  </p>

                </div>

              </a>

              {/* Availability */}

              <div
                className="inline-flex items-center gap-2
                           rounded-full border
                           border-emerald-500/20
                           bg-emerald-500/5 px-3 py-2"
              >

                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full
                             bg-emerald-400"
                />

                <span className="text-xs text-emerald-400">
                  Available for new projects
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Footer */}

      <div className="border-t border-white/10">

        <div
          className="section-container flex flex-col
                     items-center justify-between
                     gap-5 py-6 md:flex-row"
        >

          {/* Copyright */}

          <p
            className="text-center text-xs
                       leading-relaxed text-slate-500
                       md:text-left"
          >
            © {currentYear} SYRVEX Technologies.
            All rights reserved.
          </p>

          {/* Legal Navigation */}

          <div
            className="flex flex-wrap items-center
                       justify-center gap-5"
          >

            <Link
              href="/privacy-policy"
              className="text-xs text-slate-400
                         transition-colors
                         hover:text-violet-400"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-xs text-slate-400
                         transition-colors
                         hover:text-violet-400"
            >
              Terms & Conditions
            </Link>

            {/* Back To Top */}

            <Link
              href="/#home"
              aria-label="Back to top"
              title="Back to top"
              className="flex h-10 w-10 items-center
                         justify-center rounded-xl
                         border border-white/10
                         bg-white/5 text-violet-400
                         transition-colors
                         hover:border-violet-500
                         hover:bg-violet-500/10"
            >
              <ArrowUp
                size={19}
                aria-hidden="true"
              />
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}
