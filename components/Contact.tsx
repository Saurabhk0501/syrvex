
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Mail,
  MapPin,
  Globe,
  Send,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";

import {
  contactSchema,
  contactDefaultValues,
  serviceOptions,
  budgetOptions,
  timelineOptions,
  type ContactFormData,
} from "@/lib/validations/contact";

const contactDetails = [
  {
    title: "Email Us",
    value: "hello@syrvex.co.in",
    icon: Mail,
    href: "mailto:hello@syrvex.co.in",
  },
  {
    title: "Our Location",
    value: "Pune, Maharashtra, India",
    icon: MapPin,
    href: null,
  },
  {
    title: "Official Website",
    value: "www.syrvex.co.in",
    icon: Globe,
    href: "https://www.syrvex.co.in",
  },
];

const inputFields = [
  {
    name: "fullName",
    label: "Full Name *",
    placeholder: "Your full name",
    type: "text",
    autoComplete: "name",
  },
  {
    name: "email",
    label: "Business Email *",
    placeholder: "you@company.com",
    type: "email",
    autoComplete: "email",
  },
  {
    name: "phone",
    label: "Phone Number",
    placeholder: "+91",
    type: "tel",
    autoComplete: "tel",
  },
  {
    name: "companyName",
    label: "Company Name",
    placeholder: "Your company",
    type: "text",
    autoComplete: "organization",
  },
] as const;

const selectFields = [
  {
    name: "service",
    label: "Select Service *",
    placeholder: "Choose a service",
    options: serviceOptions,
  },
  {
    name: "budget",
    label: "Estimated Budget",
    placeholder: "Select budget",
    options: budgetOptions,
  },
  {
    name: "timeline",
    label: "Project Timeline",
    placeholder: "Select timeline",
    options: timelineOptions,
  },
] as const;

type Feedback = {
  type: "success" | "error";
  message: string;
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#080D1B] px-4 py-3.5 text-sm text-white outline-none placeholder:text-slate-600 transition-all duration-300 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 aria-[invalid=true]:border-red-500/70 disabled:opacity-50";

const labelClass =
  "mb-2.5 block text-sm font-medium text-slate-300";

const errorClass =
  "mt-2 text-xs text-red-400";

export default function Contact() {
  const [feedback, setFeedback] =
    useState<Feedback | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: contactDefaultValues,
    mode: "onBlur",
  });

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  // ==========================================
  // Existing Backend API Integration
  // ==========================================

  const onSubmit = async (data: ContactFormData) => {
    setFeedback(null);

    if (!apiUrl) {
      setFeedback({
        type: "error",
        message:
          "Online submission is not yet available. Please contact us by email.",
      });

      return;
    }

    try {
      const response = await fetch(
        `${apiUrl.replace(/\/+$/, "")}/api/enquiries`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        throw new Error("Enquiry submission failed.");
      }

      setFeedback({
        type: "success",
        message:
          "Thank you! Your project enquiry has been submitted successfully.",
      });

      reset(contactDefaultValues);
    } catch {
      setFeedback({
        type: "error",
        message:
          "Unable to submit your enquiry. Please try again or contact us by email.",
      });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate scroll-mt-28 overflow-hidden bg-[#080D1B] py-24 text-white lg:scroll-mt-32 lg:py-32"
    >

      {/* Ambient Background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[160px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[160px]"
      />

      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">

        {/* Section Heading */}

        <div className="mb-14 max-w-4xl">

          <div className="mb-5 flex items-center gap-3">

            <span className="h-px w-10 bg-violet-500" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
              Let's Build Something Great
            </span>

          </div>

          <h2
            id="contact-title"
            className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl"
          >

            Your Vision.

            <span className="mt-2 block bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Our Engineering.
            </span>

          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 lg:text-lg">

            Have an idea or a business challenge?
            Let's explore the right technology solution
            for your next project.

          </p>

        </div>

        {/* Main Contact Layout */}

        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">

          {/* Contact Information */}

          <div>

            {/* Realistic Corporate Photography */}

            <div className="relative min-h-[320px] overflow-hidden rounded-3xl border border-white/10 lg:min-h-[380px]">

              <Image
                src="/images/contact/office.webp"
                alt="Illustrative modern corporate workspace"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B] via-[#080D1B]/20 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 lg:p-9">

                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
                  Let's Connect
                </span>

                <h3 className="mt-3 text-2xl font-bold text-white lg:text-3xl">

                  Great Ideas Begin
                  <br />
                  With a Conversation.

                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-300">

                  Tell us what you want to build.
                  We will explore the possibilities together.

                </p>

              </div>

            </div>

            {/* Contact Details */}

            <div className="mt-7 divide-y divide-white/10 border-y border-white/10">

              {contactDetails.map((detail) => {
                const Icon = detail.icon;

                return (
                  <div
                    key={detail.title}
                    className="flex items-center gap-4 py-6"
                  >

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/10">

                      <Icon
                        size={21}
                        className="text-violet-400"
                        aria-hidden="true"
                      />

                    </div>

                    <div className="min-w-0 flex-1">

                      <p className="text-xs text-slate-500">
                        {detail.title}
                      </p>

                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="mt-1.5 block break-words text-sm font-medium text-white transition-colors hover:text-violet-400"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <p className="mt-1.5 text-sm font-medium text-white">
                          {detail.value}
                        </p>
                      )}

                    </div>

                    {detail.href && (
                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-slate-500"
                        aria-hidden="true"
                      />
                    )}

                  </div>
                );
              })}

            </div>

            {/* Privacy Information */}

            <div className="mt-7 flex items-start gap-4 rounded-2xl border border-emerald-500/15 bg-emerald-500/5 p-5">

              <ShieldCheck
                size={24}
                className="shrink-0 text-emerald-400"
                aria-hidden="true"
              />

              <div>

                <h4 className="text-sm font-semibold text-white">
                  Your Privacy Matters
                </h4>

                <p className="mt-2 text-xs leading-6 text-slate-400">

                  Your contact information is used to
                  respond to your project enquiry.
                  Please do not submit confidential
                  information or passwords.

                </p>

                <Link
                  href="/privacy-policy"
                  className="mt-3 inline-block text-xs font-medium text-violet-400 hover:underline"
                >
                  Read Our Privacy Policy
                </Link>

              </div>

            </div>

          </div>

          {/* Premium Contact Form */}

          <div className="rounded-3xl border border-white/10 bg-[#101625] p-6 shadow-2xl shadow-black/20 sm:p-8 lg:p-10">

            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
              Project Enquiry
            </span>

            <h3 className="mt-4 text-2xl font-bold text-white md:text-3xl">
              Tell Us About Your Project
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">

              Share your requirements, and let's explore
              how we can help your business.

            </p>

            <div className="mt-6 h-px bg-white/10" />

            {!apiUrl && (
              <div
                role="status"
                className="mt-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm leading-6 text-amber-300"
              >

                Online enquiries are not enabled yet.
                Please contact us by email.

              </div>
            )}

            <form
              noValidate
              onSubmit={handleSubmit(onSubmit)}
              className="mt-8 space-y-6"
            >

              <fieldset disabled={isSubmitting} className="space-y-6">

                <div className="grid gap-5 sm:grid-cols-2">

                  {/* Text Inputs */}

                  {inputFields.map((field) => (
                    <div key={field.name}>

                      <label
                        htmlFor={field.name}
                        className={labelClass}
                      >
                        {field.label}
                      </label>

                      <input
                        id={field.name}
                        type={field.type}
                        placeholder={field.placeholder}
                        autoComplete={field.autoComplete}
                        required={
                          field.name === "fullName" ||
                          field.name === "email"
                        }
                        aria-invalid={!!errors[field.name]}
                        aria-describedby={
                          errors[field.name]
                            ? `${field.name}-error`
                            : undefined
                        }
                        className={inputClass}
                        {...register(field.name)}
                      />

                      {errors[field.name] && (
                        <p
                          id={`${field.name}-error`}
                          className={errorClass}
                        >
                          {errors[field.name]?.message}
                        </p>
                      )}

                    </div>
                  ))}

                  {/* Dropdown Fields */}

                  {selectFields.map((field) => (
                    <div key={field.name}>

                      <label
                        htmlFor={field.name}
                        className={labelClass}
                      >
                        {field.label}
                      </label>

                      <select
                        id={field.name}
                        required={field.name === "service"}
                        aria-invalid={!!errors[field.name]}
                        aria-describedby={
                          errors[field.name]
                            ? `${field.name}-error`
                            : undefined
                        }
                        className={`${inputClass} cursor-pointer [color-scheme:dark]`}
                        {...register(field.name)}
                      >

                        <option value="">
                          {field.placeholder}
                        </option>

                        {field.options.map((option) => (
                          <option
                            key={option}
                            value={option}
                          >
                            {option}
                          </option>
                        ))}

                      </select>

                      {errors[field.name] && (
                        <p
                          id={`${field.name}-error`}
                          className={errorClass}
                        >
                          {errors[field.name]?.message}
                        </p>
                      )}

                    </div>
                  ))}

                  {/* Country */}

                  <div>

                    <label
                      htmlFor="country"
                      className={labelClass}
                    >
                      Country
                    </label>

                    <input
                      id="country"
                      type="text"
                      autoComplete="country-name"
                      placeholder="Your country"
                      className={inputClass}
                      aria-invalid={!!errors.country}
                      aria-describedby={
                        errors.country
                          ? "country-error"
                          : undefined
                      }
                      {...register("country")}
                    />

                    {errors.country && (
                      <p
                        id="country-error"
                        className={errorClass}
                      >
                        {errors.country.message}
                      </p>
                    )}

                  </div>

                </div>

                {/* Project Requirements */}

                <div>

                  <label
                    htmlFor="message"
                    className={labelClass}
                  >
                    Project Requirements *
                  </label>

                  <textarea
                    id="message"
                    rows={5}
                    maxLength={3000}
                    required
                    placeholder="Tell us about your project, business goals and requirements..."
                    className={`${inputClass} min-h-[140px] resize-y`}
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message
                        ? "message-error"
                        : undefined
                    }
                    {...register("message")}
                  />

                  {errors.message && (
                    <p
                      id="message-error"
                      className={errorClass}
                    >
                      {errors.message.message}
                    </p>
                  )}

                </div>

                {/* Consent */}

                <div>

                  <label className="flex cursor-pointer items-start gap-3">

                    <input
                      type="checkbox"
                      required
                      aria-invalid={!!errors.consent}
                      aria-describedby={
                        errors.consent
                          ? "consent-error"
                          : undefined
                      }
                      className="mt-1 h-4 w-4 shrink-0 accent-violet-600"
                      {...register("consent")}
                    />

                    <span className="text-xs leading-6 text-slate-400">

                      I agree to be contacted by SYRVEX
                      Technologies regarding my project
                      enquiry.

                    </span>

                  </label>

                  <Link
                    href="/privacy-policy"
                    className="ml-7 mt-1 inline-block text-xs text-violet-400 hover:underline"
                  >
                    Privacy Policy
                  </Link>

                  {errors.consent && (
                    <p
                      id="consent-error"
                      className={errorClass}
                    >
                      {errors.consent.message}
                    </p>
                  )}

                </div>

              </fieldset>

              {/* Submission Feedback */}

              {feedback && (
                <div
                  role={
                    feedback.type === "error"
                      ? "alert"
                      : "status"
                  }
                  className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
                    feedback.type === "success"
                      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                      : "border-red-500/20 bg-red-500/10 text-red-400"
                  }`}
                >

                  {feedback.type === "success" ? (
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0"
                    />
                  ) : (
                    <AlertCircle
                      size={20}
                      className="mt-0.5 shrink-0"
                    />
                  )}

                  {feedback.message}

                </div>
              )}

              {/* Submit Button */}

              <button
                type="submit"
                disabled={isSubmitting || !apiUrl}
                aria-busy={isSubmitting}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition-all duration-300 hover:shadow-violet-600/40 disabled:cursor-not-allowed disabled:opacity-60"
              >

                {isSubmitting ? (
                  <>

                    <Loader2
                      size={20}
                      className="animate-spin"
                    />

                    Submitting...

                  </>
                ) : (
                  <>

                    Submit Project Enquiry

                    <Send
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />

                  </>
                )}

              </button>

              <p className="text-center text-xs leading-6 text-slate-500">

                Prefer email? Contact us at{" "}

                <a
                  href="mailto:hello@syrvex.co.in"
                  className="text-violet-400 hover:underline"
                >
                  hello@syrvex.co.in
                </a>

              </p>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}

