
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Space_Grotesk } from "next/font/google";

import "./globals.css";

// ==========================================
// Font Configuration
// ==========================================

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

// ==========================================
// Website SEO Configuration
// ==========================================

export const metadata: Metadata = {
  metadataBase: new URL("https://syrvex.co.in"),

  title: {
    default:
      "SYRVEX Technologies | Software Development & IT Solutions",
    template: "%s | SYRVEX Technologies",
  },

  description:
    "SYRVEX Technologies provides custom software development, web development, mobile app development, e-commerce, AI automation, cloud solutions, DevOps and IT consulting services for modern businesses.",

  applicationName: "SYRVEX Technologies",

  authors: [
    {
      name: "SYRVEX Technologies",
      url: "https://syrvex.co.in",
    },
  ],

  creator: "SYRVEX Technologies",

  publisher: "SYRVEX Technologies",

  category: "Technology",

  // SEO Keywords

  keywords: [
    "SYRVEX",
    "SYRVEX Technologies",
    "Engineering the Digital Future",
    "Software Development Company",
    "Software Development Company Pune",
    "IT Company Pune",
    "Custom Software Development",
    "Web Development",
    "Website Development Company",
    "Mobile App Development",
    "E-commerce Development",
    "Shopify Development",
    "AI Automation",
    "Business Automation",
    "Cloud Computing",
    "DevOps Services",
    "UI UX Design",
    "IT Consulting",
    "Digital Transformation",
    "Full Stack Development",
    ".NET Development",
    "ASP.NET Core Development",
    "Angular Development",
    "React Development",
    "Next.js Development",
    "Enterprise Software Solutions",
    "REST API Development",
    "SQL Server Development",
    "Pune",
    "Maharashtra",
    "India",
  ],

  // Open Graph Configuration
  // LinkedIn, Facebook, WhatsApp Sharing

  openGraph: {
    type: "website",

    locale: "en_IN",

    url: "https://syrvex.co.in",

    siteName: "SYRVEX Technologies",

    title:
      "SYRVEX Technologies | Engineering the Digital Future",

    description:
      "Build scalable software, modern websites, mobile applications and intelligent digital solutions with SYRVEX Technologies.",
  },

  // Twitter / X Sharing

  twitter: {
    card: "summary",

    title:
      "SYRVEX Technologies | Engineering the Digital Future",

    description:
      "Custom software development, web development, AI automation and digital technology solutions.",
  },

  // Search Engine Configuration

  robots: {
    index: true,

    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Website Format Detection

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

// ==========================================
// Root Layout Props
// ==========================================

interface RootLayoutProps {
  children: ReactNode;
}

// ==========================================
// Root Layout Component
// ==========================================

export default function RootLayout({
  children,
}: Readonly<RootLayoutProps>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
