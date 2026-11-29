"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Code2,
  Globe,
  Smartphone,
  ShoppingCart,
  Bot,
  Cloud,
  Palette,
  Settings,
} from "lucide-react";

const services = [
  {
    title: "Software Development",
    description: "Custom business applications",
    icon: Code2,
    href: "/#software-development",
  },
  {
    title: "Web Development",
    description: "Modern and scalable websites",
    icon: Globe,
    href: "/#web-development",
  },
  {
    title: "Mobile App Development",
    description: "Mobile-first digital solutions",
    icon: Smartphone,
    href: "/#mobile-development",
  },
  {
    title: "E-commerce Development",
    description: "Shopify and online stores",
    icon: ShoppingCart,
    href: "/#ecommerce-development",
  },
  {
    title: "AI & Automation",
    description: "Intelligent business solutions",
    icon: Bot,
    href: "/#ai-automation",
  },
  {
    title: "Cloud & DevOps",
    description: "Reliable cloud infrastructure",
    icon: Cloud,
    href: "/#cloud-devops",
  },
  {
    title: "UI/UX Design",
    description: "User-focused digital experiences",
    icon: Palette,
    href: "/#ui-ux-design",
  },
  {
    title: "IT Consulting",
    description: "Technology and maintenance",
    icon: Settings,
    href: "/#it-consulting",
  },
];

const navigation = [
  { name: "Portfolio", href: "/#portfolio" },
  { name: "Our Process", href: "/#process" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);

  const closeMenus = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (
        !headerRef.current?.contains(event.target as Node)
      ) {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full border-b
        transition-all duration-300
        ${
          scrolled
            ? "border-white/10 bg-[#080D1B]/95 shadow-xl backdrop-blur-xl"
            : "border-white/5 bg-[#080D1B]"
        }`}
    >
      <div className="section-container">
        <div className="flex h-20 items-center justify-between">

          {/* BRAND LOGO */}

          <Link
            href="/"
            onClick={closeMenus}
            aria-label="SYRVEX Technologies Home"
            className="shrink-0"
          >
            <Image
              src="/brand/logo-dark.svg"
              alt="SYRVEX Technologies"
              width={205}
              height={54}
              priority
              className="h-auto w-[155px] sm:w-[190px]"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            <Link
              href="/"
              onClick={closeMenus}
              className="text-sm font-medium text-slate-300
                         transition-colors hover:text-white"
            >
              Home
            </Link>

            {/* SERVICES DROPDOWN */}

            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setServicesOpen((previous) => !previous)
                }
                aria-expanded={servicesOpen}
                aria-controls="desktop-services"
                className="flex items-center gap-1.5 text-sm
                           font-medium text-slate-300
                           transition-colors hover:text-white"
              >
                Services

                <ChevronDown
                  size={15}
                  className={`transition-transform
                    ${servicesOpen ? "rotate-180" : ""}`}
                />
              </button>

              {servicesOpen && (
                <div
                  id="desktop-services"
                  className="absolute left-1/2 top-full mt-6
                             w-[580px] -translate-x-1/2
                             rounded-2xl border border-white/10
                             bg-[#111827] p-4 shadow-2xl"
                >
                  <div className="grid grid-cols-2 gap-2">
                    {services.map((service) => {
                      const Icon = service.icon;

                      return (
                        <Link
                          key={service.title}
                          href={service.href}
                          onClick={closeMenus}
                          className="group flex items-start gap-3
                                     rounded-xl p-3 transition-colors
                                     hover:bg-white/5"
                        >
                          <div className="rounded-lg bg-violet-500/10 p-2">
                            <Icon
                              size={20}
                              className="text-violet-400"
                            />
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-white">
                              {service.title}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              {service.description}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="mt-3 border-t border-white/10 pt-3">
                    <Link
                      href="/#services"
                      onClick={closeMenus}
                      className="flex items-center justify-center
                                 gap-2 py-2 text-sm font-semibold
                                 text-violet-400 hover:text-violet-300"
                    >
                      Explore All Services
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={closeMenus}
                className="text-sm font-medium text-slate-300
                           transition-colors hover:text-white"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* DESKTOP CTA */}

          <Link
            href="/#contact"
            onClick={closeMenus}
            className="btn-primary hidden text-sm lg:inline-flex"
          >
            Get a Quote
            <ArrowUpRight size={17} />
          </Link>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            aria-label={
              mobileOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMobileOpen((previous) => !previous);
              setServicesOpen(false);
            }}
            className="rounded-xl border border-white/10
                       p-2.5 text-white hover:bg-white/5
                       lg:hidden"
          >
            {mobileOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>

        </div>
      </div>

      {/* MOBILE NAVIGATION */}

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-80px)] overflow-y-auto
                     border-t border-white/10 bg-[#080D1B]
                     px-5 py-5 lg:hidden"
        >
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              onClick={closeMenus}
              className="rounded-lg px-4 py-3 text-slate-300
                         hover:bg-white/5"
            >
              Home
            </Link>

            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="mobile-services"
              onClick={() =>
                setServicesOpen((previous) => !previous)
              }
              className="flex w-full items-center justify-between
                         rounded-lg px-4 py-3 text-slate-300
                         hover:bg-white/5"
            >
              Services

              <ChevronDown
                size={18}
                className={`transition-transform
                  ${servicesOpen ? "rotate-180" : ""}`}
              />
            </button>

            {servicesOpen && (
              <div
                id="mobile-services"
                className="ml-4 flex flex-col gap-1
                           border-l border-violet-500/30 pl-3"
              >
                {services.map((service) => {
                  const Icon = service.icon;

                  return (
                    <Link
                      key={service.title}
                      href={service.href}
                      onClick={closeMenus}
                      className="flex items-center gap-3
                                 rounded-lg px-3 py-3
                                 text-sm text-slate-400
                                 hover:bg-white/5 hover:text-white"
                    >
                      <Icon
                        size={18}
                        className="text-violet-400"
                      />

                      {service.title}
                    </Link>
                  );
                })}
              </div>
            )}

            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={closeMenus}
                className="rounded-lg px-4 py-3
                           text-slate-300 hover:bg-white/5"
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/#contact"
              onClick={closeMenus}
              className="btn-primary mt-4 w-full"
            >
              Get a Quote
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
