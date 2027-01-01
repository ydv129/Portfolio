"use client";

import React from "react";

const MOTIFS = {
  graph: (
    <g stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.85">
      <line x1="140" y1="90" x2="240" y2="55" />
      <line x1="140" y1="90" x2="240" y2="125" />
      <line x1="240" y1="55" x2="340" y2="90" />
      <line x1="240" y1="125" x2="340" y2="90" />
      <circle cx="140" cy="90" r="10" fill="#1e2025" />
      <circle cx="240" cy="55" r="10" fill="#1e2025" />
      <circle cx="240" cy="125" r="10" fill="#1e2025" />
      <circle cx="340" cy="90" r="12" fill="#e63946" stroke="#f25c66" />
    </g>
  ),
  web: (
    <g stroke="currentColor" strokeWidth="1.4" fill="none" opacity="0.85">
      <rect x="130" y="42" width="220" height="116" rx="8" fill="#1e2025" />
      <line x1="130" y1="64" x2="350" y2="64" />
      <circle cx="146" cy="53" r="3" fill="#e63946" stroke="none" />
      <circle cx="158" cy="53" r="3" fill="#9ca3af" stroke="none" />
      <rect x="148" y="80" width="90" height="14" rx="3" fill="#262930" />
      <rect x="148" y="104" width="140" height="8" rx="2" fill="#262930" />
      <rect x="148" y="120" width="100" height="8" rx="2" fill="#262930" />
      <rect x="256" y="80" width="76" height="58" rx="4" fill="#e63946" fillOpacity="0.16" stroke="#f25c66" />
    </g>
  ),
  nlp: (
    <g stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.85">
      <rect x="148" y="108" width="20" height="36" rx="3" fill="#262930" />
      <rect x="184" y="86" width="20" height="58" rx="3" fill="#262930" />
      <rect x="220" y="62" width="20" height="82" rx="3" fill="#e63946" fillOpacity="0.25" stroke="#f25c66" />
      <rect x="256" y="76" width="20" height="68" rx="3" fill="#262930" />
      <rect x="292" y="96" width="20" height="48" rx="3" fill="#262930" />
      <path d="M 140 54 Q 230 34 326 68" stroke="#f25c66" strokeDasharray="4 4" />
    </g>
  ),
  game: (
    <g stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.9">
      <polygon
        points="240,34 294,65 294,127 240,158 186,127 186,65"
        fill="#1e2025"
        stroke="#f25c66"
      />
      <line x1="216" y1="96" x2="234" y2="96" strokeWidth="2.5" />
      <line x1="225" y1="87" x2="225" y2="105" strokeWidth="2.5" />
      <circle cx="256" cy="90" r="4" fill="#f25c66" stroke="none" />
      <circle cx="266" cy="100" r="4" fill="#9ca3af" stroke="none" />
    </g>
  ),
};

export const ProjectSvgCover = ({
  title,
  category = "Project",
  language = "",
  motif = "web",
}) => (
  <svg
    viewBox="0 0 480 270"
    className="h-full w-full bg-[#111215] text-[#f25c66]"
    role="img"
    aria-label={`${title} ${category} illustration`}
  >
    <defs>
      <radialGradient id={`glow-${motif}`} cx="50%" cy="35%" r="60%">
        <stop offset="0%" stopColor="#e63946" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#111215" stopOpacity="0" />
      </radialGradient>
      <pattern
        id={`hex-${motif}`}
        width="36"
        height="31.18"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M18 0 L36 10.39 L36 31.18 L18 41.57 L0 31.18 L0 10.39 Z"
          fill="none"
          stroke="#2d3139"
          strokeWidth="0.7"
          opacity="0.55"
        />
      </pattern>
    </defs>

    <rect width="480" height="270" fill="#111215" />
    <rect width="480" height="270" fill={`url(#hex-${motif})`} />
    <rect width="480" height="270" fill={`url(#glow-${motif})`} />

    {MOTIFS[motif] || MOTIFS.web}

    <g transform="translate(24, 212)">
      <text
        x="0"
        y="0"
        fill="#f8f9fa"
        fontSize="18"
        fontWeight="700"
        fontFamily="Space Grotesk, sans-serif"
      >
        {title}
      </text>
      <text
        x="0"
        y="24"
        fill="#9ca3af"
        fontSize="11"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {category}
        {language ? ` · ${language}` : ""}
      </text>
    </g>
  </svg>
);
