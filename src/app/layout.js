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
  title: "NEERAJ YADAV | Full-Stack Developer",
  description:
    "Neeraj Yadav — Full-Stack Developer portfolio featuring web applications, UI/UX engineering, and open-source projects.",
  openGraph: {
    title: "NEERAJ YADAV | Full-Stack Developer",
    description:
      "Full-Stack Developer portfolio featuring React, Node.js, TypeScript, and web engineering projects.",
    type: "website",
  },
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
      <body className="dark font-body antialiased">
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}
