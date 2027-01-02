import React from "react";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { MotionRoot } from "@/components/templates/MotionRoot";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://neeraj.inovates.workers.dev"),
  title: "NEERAJ YADAV | Full-Stack Developer",
  description:
    "Neeraj Yadav — Full-Stack Developer portfolio featuring web applications, UI/UX engineering, and open-source projects.",
  alternates: {
    canonical: "./",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "NEERAJ YADAV | Full-Stack Developer",
    description:
      "Full-Stack Developer portfolio featuring React, Node.js, TypeScript, and web engineering projects.",
    url: "./",
    siteName: "NEERAJ YADAV",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Neeraj Yadav, Full-Stack Developer portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NEERAJ YADAV | Full-Stack Developer",
    description:
      "Full-Stack Developer portfolio featuring React, Node.js, TypeScript, and web engineering projects.",
    images: ["/og-image.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Neeraj Yadav",
  url: "https://neeraj.inovates.workers.dev",
  jobTitle: "Full-Stack Developer",
  sameAs: ["https://github.com/ydv129"],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..24,400,0..1,0&display=block"
        />
      </head>
      <body className="dark font-body antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}
