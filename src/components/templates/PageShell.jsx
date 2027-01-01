"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Navbar } from "../organisms/Navbar";
import { Footer } from "../organisms/Footer";
import { ScrollToTop } from "../organisms/ScrollToTop";

const HexagonBg = dynamic(() => import("../organisms/HexagonBg"), {
  ssr: false,
});

export const PageShell = ({ mode = "page", children }) => (
  <div className="relative min-h-screen">
    <Navbar mode={mode} />
    <HexagonBg />
    <main className="relative z-10">{children}</main>
    <ScrollToTop />
    <Footer />
  </div>
);
