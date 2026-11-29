
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Website Terms and Conditions of SYRVEX Technologies.",
};

const sections = [
  {
    title: "1. Introduction",
    content:
      "These terms describe the conditions for using the SYRVEX Technologies website. Separate written agreements may apply to individual software development and consulting projects.",
  },
  {
    title: "2. Services",
    content:
      "SYRVEX Technologies offers software development, web development, digital solutions and related technology services, subject to agreed project scope and availability.",
  },
  {
    title: "3. Project Enquiries",
    content:
      "Submitting an enquiry does not create a binding development agreement or guarantee acceptance of a project.",
  },
  {
    title: "4. Quotations and Pricing",
    content:
      "Final pricing, deliverables, payment schedules and timelines will be defined in a mutually agreed written proposal or service agreement.",
  },
  {
    title: "5. Payments and Cancellation",
    content:
      "Payment obligations, cancellation conditions and refund arrangements will be specified in the applicable project agreement, subject to applicable law.",
  },
  {
    title: "6. Intellectual Property",
    content:
      "Ownership and licensing of project deliverables, source code and third-party components will be governed by the applicable project agreement and relevant licenses.",
  },
  {
    title: "7. Portfolio Content",
    content:
      "Portfolio content may include concept designs, demonstration interfaces and ongoing development projects. Such materials do not necessarily represent completed client engagements.",
  },
  {
    title: "8. Acceptable Website Use",
    content:
      "Users must not misuse this website, distribute malicious software, attempt unauthorized access or interfere with website operation.",
  },
  {
    title: "9. Website Availability",
    content:
      "Website content and availability may change. We aim to maintain accurate and reliable information but do not guarantee uninterrupted website operation.",
  },
  {
    title: "10. Third-Party Links",
    content:
      "External websites and services are governed by their own terms and policies.",
  },
  {
    title: "11. Applicable Rights",
    content:
      "Nothing in these website terms is intended to exclude rights or obligations that cannot lawfully be excluded under applicable law.",
  },
  {
    title: "12. Contact Information",
    content:
      "For questions about these terms or our services, contact hello@syrvex.co.in.",
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen hero-glow">

      <div className="section-container py-16">

        <Link
          href="/"
          className="inline-flex items-center gap-2
                     text-sm text-violet-400 hover:text-violet-300"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="mx-auto mt-12 max-w-4xl">

          <FileText
            size={42}
            className="text-violet-400"
          />

          <h1 className="mt-6 text-4xl font-bold md:text-6xl">
            Terms &amp; Conditions
          </h1>

          <p className="mt-4 text-slate-400">
            SYRVEX Technologies
          </p>

          <div className="mt-10 space-y-8 rounded-3xl
                          border border-white/10 bg-[#111827] p-6 md:p-10">

            {sections.map((section) => (
              <section key={section.title}>

                <h2 className="text-xl font-bold text-white">
                  {section.title}
                </h2>

                <p className="mt-4 leading-relaxed text-slate-400">
                  {section.content}
                </p>

              </section>
            ))}

          </div>

          <p className="mt-8 text-center text-sm text-slate-500">
            © {new Date().getFullYear()} SYRVEX Technologies
          </p>

        </div>

      </div>

    </main>
  );
}
