
"use client";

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
    value: "syrvex.co.in",
    icon: Globe,
    href: "https://syrvex.co.in",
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

  const errorClass = "mt-2 text-xs text-red-400";

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden section-padding"
    >
      {/* Background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0
                   -z-10 hero-glow"
      />

      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-5">

          {/* Contact Information */}

          <div className="lg:col-span-2">

            <span
              className="inline-flex rounded-full border
                         border-violet-500/20 bg-violet-500/10
                         px-4 py-2 text-xs font-semibold
                         uppercase tracking-wider text-violet-400"
            >
              Let's Work Together
            </span>

            <h2
              id="contact-title"
              className="mt-6 text-4xl font-bold
                         leading-tight md:text-5xl"
            >
              Tell Us About

              <span
                className="mt-2 block bg-gradient-to-r
                           from-violet-400 to-cyan-400
                           bg-clip-text text-transparent"
              >
                Your Project.
              </span>
            </h2>

            <p
              className="mt-6 text-base leading-relaxed
                         text-slate-400 md:text-lg"
            >
              Have an idea or a business challenge?
              Let's explore how SYRVEX Technologies
              can help turn your vision into reality.
            </p>

            <div className="mt-10 space-y-4">

              {contactDetails.map((detail) => {
                const Icon = detail.icon;

                return (
                  <div
                    key={detail.title}
                    className="flex items-center gap-4
                               rounded-2xl border
                               border-white/10
                               bg-[#111827]/80 p-5"
                  >
                    <div
                      className="flex h-12 w-12 shrink-0
                                 items-center justify-center
                                 rounded-xl bg-violet-500/10"
                    >
                      <Icon
                        size={23}
                        className="text-violet-400"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0 flex-1">

                      <p className="text-xs text-slate-400">
                        {detail.title}
                      </p>

                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="mt-1 block break-words
                                     text-sm font-medium
                                     hover:text-violet-400"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm font-medium">
                          {detail.value}
                        </p>
                      )}

                    </div>

                    {detail.href && (
                      <ArrowUpRight
                        size={16}
                        className="text-slate-500"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}

            </div>

            <div
              className="mt-6 flex items-start gap-3
                         rounded-xl border
                         border-emerald-500/15
                         bg-emerald-500/5 p-4"
            >
              <ShieldCheck
                size={22}
                className="shrink-0 text-emerald-400"
                aria-hidden="true"
              />

              <p className="text-xs leading-relaxed text-slate-400">
                Your contact information is used to respond
                to your project enquiry. Please do not
                submit confidential information or passwords.
              </p>
            </div>

          </div>

          {/* Contact Form */}

          <div
            className="rounded-3xl border border-white/10
                       bg-[#111827]/90 p-6 shadow-2xl
                       md:p-9 lg:col-span-3"
          >

            <h3 className="text-2xl font-bold md:text-3xl">
              Request a Quote
            </h3>

            <p className="mt-3 text-sm text-slate-400">
              Share your project requirements with us.
            </p>

            {!apiUrl && (
              <p className="mt-4 text-sm text-amber-300">
                Online enquiries are not enabled yet.
                Please contact us by email.
              </p>
            )}

            <form
              noValidate
              onSubmit={handleSubmit(onSubmit)}
              className="mt-8 space-y-6"
            >

              <div className="grid gap-5 sm:grid-cols-2">

                {/* Text Inputs */}

                {inputFields.map((field) => (
                  <div key={field.name}>

                    <label
                      htmlFor={field.name}
                      className="mb-2 block text-sm font-medium"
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
                      className="form-input"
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
                      className="mb-2 block text-sm font-medium"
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
                      className="form-input"
                      {...register(field.name)}
                    >
                      <option value="">
                        {field.placeholder}
                      </option>

                      {field.options.map((option) => (
                        <option key={option} value={option}>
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
                    className="mb-2 block text-sm font-medium"
                  >
                    Country
                  </label>

                  <input
                    id="country"
                    type="text"
                    autoComplete="country-name"
                    placeholder="Your country"
                    className="form-input"
                    aria-invalid={!!errors.country}
                    aria-describedby={
                      errors.country
                        ? "country-error"
                        : undefined
                    }
                    {...register("country")}
                  />

                  {errors.country && (
                    <p id="country-error" className={errorClass}>
                      {errors.country.message}
                    </p>
                  )}

                </div>

              </div>

              {/* Project Requirements */}

              <div>

                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium"
                >
                  Project Requirements *
                </label>

                <textarea
                  id="message"
                  rows={5}
                  maxLength={3000}
                  required
                  placeholder="Tell us about your project..."
                  className="form-input resize-y"
                  aria-invalid={!!errors.message}
                  aria-describedby={
                    errors.message
                      ? "message-error"
                      : undefined
                  }
                  {...register("message")}
                />

                {errors.message && (
                  <p id="message-error" className={errorClass}>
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
                    className="mt-1 h-4 w-4 shrink-0
                               accent-violet-600"
                    {...register("consent")}
                  />

                  <span className="text-xs leading-relaxed text-slate-400">
                    I agree to be contacted by SYRVEX
                    Technologies regarding my project enquiry.
                  </span>

                </label>

                {errors.consent && (
                  <p id="consent-error" className={errorClass}>
                    {errors.consent.message}
                  </p>
                )}

              </div>

              {/* Submission Feedback */}

              {feedback && (
                <div
                  role={
                    feedback.type === "error"
                      ? "alert"
                      : "status"
                  }
                  className={`flex items-start gap-3
                    rounded-xl border p-4 text-sm
                    ${
                      feedback.type === "success"
                        ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                        : "border-red-500/20 bg-red-500/10 text-red-400"
                    }`}
                >
                  {feedback.type === "success" ? (
                    <CheckCircle2 size={20} className="shrink-0" />
                  ) : (
                    <AlertCircle size={20} className="shrink-0" />
                  )}

                  {feedback.message}
                </div>
              )}

              {/* Submit Button */}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Project Enquiry
                    <Send size={19} />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-slate-500">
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
