import { z } from "zod";

export const serviceOptions = [
  "Custom Software Development",
  "Web Development",
  "Mobile App Development",
  "E-commerce & Shopify",
  "AI & Business Automation",
  "Cloud & DevOps",
  "UI/UX Design",
  "IT Consulting & Support",
  "Other",
] as const;

export const budgetOptions = [
  "Below ₹25,000",
  "₹25,000 - ₹50,000",
  "₹50,000 - ₹1,00,000",
  "₹1,00,000 - ₹5,00,000",
  "Above ₹5,00,000",
  "To Be Discussed",
] as const;

export const timelineOptions = [
  "Within 1 Month",
  "1 - 3 Months",
  "3 - 6 Months",
  "6+ Months",
  "Flexible",
] as const;

export const contactSchema = z.object({
  fullName: z.string().trim()
    .min(2, "Please enter your full name.")
    .max(100),

  email: z.string().trim()
    .email("Please enter a valid email address.")
    .max(254),

  phone: z.string().trim().max(25)
    .refine(
      (value) =>
        value === "" ||
        (/^\+?[0-9\s()-]{7,25}$/.test(value) &&
          value.replace(/\D/g, "").length >= 7 &&
          value.replace(/\D/g, "").length <= 15),
      "Please enter a valid phone number."
    ),

  companyName: z.string().trim().max(150),

  service: z.string().refine(
    (value) => serviceOptions.some(s => s === value),
    "Please select a service."
  ),

  budget: z.string().refine(
    (value) =>
      value === "" ||
      budgetOptions.some(b => b === value),
    "Please select a valid budget."
  ),

  timeline: z.string().refine(
    (value) =>
      value === "" ||
      timelineOptions.some(t => t === value),
    "Please select a valid timeline."
  ),

  country: z.string().trim().max(100),

  message: z.string().trim()
    .min(20, "Please enter at least 20 characters.")
    .max(3000),

  consent: z.boolean().refine(
    (value) => value === true,
    "Please agree to be contacted."
  ),
});

export type ContactFormData =
  z.infer<typeof contactSchema>;

export const contactDefaultValues: ContactFormData = {
  fullName: "",
  email: "",
  phone: "",
  companyName: "",
  service: "",
  budget: "",
  timeline: "",
  country: "",
  message: "",
  consent: false,
};