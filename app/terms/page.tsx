
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions of SYRVEX Technologies.",
};

const sections = [
  {
    title: "1. Introduction",
    content:
      "These terms govern the use of the SYRVEX Technologies website and its related services.",
  },
  {
    title: "2. Our Services",
    content:
      "SYRVEX Technologies offers software development, web development, e-commerce solutions, automation and IT consulting, subject to agreed project requirements.",
  },
  {
    title: "3. Project Enquiries",
    content:
      "Submitting a project enquiry does not create a binding agreement or guarantee project acceptance.",
  },
  {
    title: "4. Pricing and Quotations",
    content:
      "Project pricing, deliverables, timelines and payment schedules will be defined in a mutually agreed written proposal.",
  },
  {
    title: "5. Payments and Cancellation",
    content:
      "Payment terms, cancellation conditions and refund arrangements will be governed by the applicable project agreement and law.",
  },
  {
    title: "6. Intellectual Property",
    content:
      "Ownership and licensing of source code, designs and project deliverables will be governed by the applicable project agreement.",
  },
  {
    title: "7. Portfolio and Demonstrations",
    content:
      "Portfolio content may include concept projects, demonstration interfaces and ongoing development initiatives.",
  },
  {
    title: "8. Acceptable Use",
    content:
      "Users must not misuse the website, attempt unauthorized access or interfere with its normal operation.",
  },
  {
    title: "9. Website Availability",
    content:
      "Website content and availability may change. Uninterrupted operation is not guaranteed.",
  },
  {
    title: "10. Third-Party Services",
    content:
      "External websites and services are governed by their respective terms and privacy policies.",
  },
  {
    title: "11. Applicable Rights",
    content:
      "Nothing in these terms excludes rights or obligations that cannot lawfully be excluded under applicable law.",
  },
  {
    title: "12. Contact Us",
    content:
      "For questions regarding these terms, contact us at hello@syrvex.co.in.",
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen hero-glow">
      <div className="section-container py-16">

        <Link
          href="/"
          className="inline-flex items-center gap-2
                     text-sm text-violet-400
                     hover:text-violet-300"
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

          <div
            className="mt-10 space-y-8 rounded-3xl
                       border border-white/10
                       bg-[#111827] p-6 md:p-10"
          >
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
            © {new Date().getFullYear()} SYRVEX Technologies.
            All rights reserved.
          </p>

        </div>
      </div>
    </main>
  );
}
