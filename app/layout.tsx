import type { Metadata, Viewport } from "next";
import { Comfortaa } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SocialLinks, ContactEmail } from "./data/contact";
import Script from "next/script";

const comfortaa = Comfortaa({
  subsets: ["latin"],
  variable: "--font-comfortaa",
  display: "swap",
});

// TODO: replace with your final deployed URL once you have one (e.g. https://manideepsunkari.vercel.app)
const SITE_URL = "https://portfolio-sigma-one-8x86w3jffd.vercel.app";

// SEO
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Manideep Sunkari — AI Engineer",
  description:
    "Manideep Sunkari is an AI Engineer and final-year B.Tech CSE (AI/ML) student who designs, builds and deploys machine learning, LLM/RAG and full-stack applications.",
  keywords:
    "Manideep Sunkari, Sunkari Manideep, AI Engineer, AI Engineer Fresher, Manideep Sunkari portfolio, Manideep Sunkari developer, RAG, LLM, Machine Learning, Python, FastAPI, Flask, React, Node.js, MongoDB, scikit-learn, PyTorch, Noida International University",
  robots: "index, follow",
  creator: "Manideep Sunkari",
  publisher: "Manideep Sunkari",
  authors: [{ name: "Manideep Sunkari", url: SITE_URL }],
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: "Manideep Sunkari — AI Engineer",
    description:
      "AI Engineer and final-year B.Tech CSE (AI/ML) student building machine learning, LLM/RAG and full-stack applications end to end.",
    url: `${SITE_URL}/`,
    type: "website",
    locale: "en_US",
    siteName: "Manideep Sunkari Portfolio",
    images: [
      {
        url: `${SITE_URL}/site-image.png`,
        width: 1506,
        height: 779,
        alt: "Manideep Sunkari - AI Engineer Portfolio",
      },
    ],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  appleWebApp: {
    title: "Manideep Sunkari Portfolio",
    statusBarStyle: "default",
    capable: true,
  },
  twitter: {
    title: "Manideep Sunkari — AI Engineer",
    description:
      "AI Engineer and final-year B.Tech CSE (AI/ML) student building machine learning, LLM/RAG and full-stack applications end to end.",
    card: "summary_large_image",
    site: `${SITE_URL}/`,
    images: [`${SITE_URL}/site-image.png`],
  },
  other: {
    "mobile-web-app-capable": "yes",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Extract social profiles from SocialLinks
  const githubUrl = SocialLinks.find((link) => link.includes("github")) || "";
  const linkedinUrl =
    SocialLinks.find((link) => link.includes("linkedin")) || "";

  return (
    <html lang="en" className={comfortaa.variable}>
      <head>
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": `${SITE_URL}/#person`,
                  name: "Manideep Sunkari",
                  alternateName: ["Sunkari Manideep", "Manideep Sunkari"],
                  url: SITE_URL,
                  image: `${SITE_URL}/site-image.png`,
                  jobTitle: "AI Engineer",
                  email: ContactEmail,
                  description:
                    "AI Engineer and final-year B.Tech CSE (AI/ML) student who designs, builds and deploys machine learning, LLM/RAG and full-stack applications.",
                  alumniOf: {
                    "@type": "CollegeOrUniversity",
                    name: "Noida International University",
                  },
                  address: {
                    "@type": "PostalAddress",
                    addressRegion: "Uttar Pradesh",
                    addressCountry: "IN",
                  },
                  knowsAbout: [
                    "Artificial Intelligence",
                    "Machine Learning",
                    "RAG",
                    "LLM Engineering",
                    "Python",
                    "FastAPI",
                    "Flask",
                    "React",
                    "Node.js",
                    "MongoDB",
                    "scikit-learn",
                    "PyTorch",
                    "Docker",
                  ],
                  sameAs: [githubUrl, linkedinUrl],
                },
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  url: SITE_URL,
                  name: "Manideep Sunkari",
                  alternateName: [
                    "Manideep Sunkari Portfolio",
                    "Sunkari Manideep",
                  ],
                  description:
                    "The portfolio of Manideep Sunkari — AI Engineer building machine learning, LLM/RAG and full-stack applications.",
                  publisher: { "@id": `${SITE_URL}/#person` },
                  inLanguage: "en",
                },
              ],
            }),
          }}
        />
      </head>
      <body className={`${comfortaa.className} bg-black`}>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
