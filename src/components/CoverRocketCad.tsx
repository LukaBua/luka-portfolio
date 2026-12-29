import React from 'react';

/**
 * Full-bleed technical launch vehicle blueprint rendered in high-contrast
 * Swiss-American print palette: pitch black (#0A0A0A), stark white (#FFFFFF),
 * Signal Red (#D92027), and precision Cobalt (#0038A8).
 */
export const CoverRocketCad: React.FC = () => {
  return (
    <svg
      viewBox="0 0 1280 720"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="plumeGlow" cx="50%" cy="15%" r="65%">
          <stop offset="0%" stopColor="#D92027" stopOpacity="0.55" />
          <stop offset="45%" stopColor="#D92027" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="orbitalHalo" cx="72%" cy="38%" r="48%">
          <stop offset="0%" stopColor="#0038A8" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#0038A8" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="vehicleBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.14" />
          <stop offset="45%" stopColor="#0A0A0A" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
        </linearGradient>
        <pattern id="cadMinorGrid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#FFFFFF" strokeWidth="0.4" strokeOpacity="0.07" />
        </pattern>
        <pattern id="cadMajorGrid" width="160" height="160" patternUnits="userSpaceOnUse">
          <rect width="160" height="160" fill="url(#cadMinorGrid)" />
          <path d="M 160 0 L 0 0 0 160" fill="none" stroke="#FFFFFF" strokeWidth="0.8" strokeOpacity="0.12" />
        </pattern>
      </defs>

      {/* Base pitch-black print ground & drafting grid */}
      <rect width="1280" height="720" fill="#0A0A0A" />
      <rect width="1280" height="720" fill="url(#cadMajorGrid)" />
      <rect width="1280" height="720" fill="url(#orbitalHalo)" />

      {/* Outer crisp editorial frame */}
      <rect
        x="24"
        y="24"
        width="1232"
        height="672"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeOpacity="0.22"
      />

      {/* Orbital reference arcs behind launch trajectory */}
      <circle
        cx="930"
        cy="390"
        r="285"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1"
        strokeDasharray="6 6"
        strokeOpacity="0.22"
      />
      <circle
        cx="930"
        cy="390"
        r="210"
        fill="none"
        stroke="#0038A8"
        strokeWidth="1.4"
        strokeOpacity="0.7"
      />
      <path
        d="M 650 650 Q 820 430 980 70"
        fill="none"
        stroke="#D92027"
        strokeWidth="2"
        strokeDasharray="9 6"
        strokeOpacity="0.85"
      />

      {/* Launch pad & umbilical lattice tower (bottom-right) */}
      <g transform="translate(860, 445)" stroke="#FFFFFF" strokeOpacity="0.34" fill="none">
        <path d="M -180 215 H 270" stroke="#FFFFFF" strokeWidth="1.6" strokeOpacity="0.55" />
        <path d="M -95 215 L -65 182 H 15 L 40 215" stroke="#FFFFFF" strokeWidth="1.4" strokeOpacity="0.65" />
        <line x1="-130" y1="227" x2="230" y2="227" stroke="#FFFFFF" strokeWidth="0.7" strokeDasharray="4 4" />

        <rect x="92" y="-120" width="54" height="302" strokeWidth="1.4" stroke="#FFFFFF" strokeOpacity="0.55" />
        <line x1="119" y1="-120" x2="119" y2="182" strokeWidth="0.7" strokeDasharray="3 4" />
        {[-120, -60, 0, 60, 120].map((y) => (
          <g key={y}>
            <line x1="92" y1={y} x2="146" y2={y + 60} strokeWidth="0.9" />
            <line x1="146" y1={y} x2="92" y2={y + 60} strokeWidth="0.9" />
            <line x1="92" y1={y} x2="146" y2={y} strokeWidth="1.1" />
          </g>
        ))}

        <path d="M 92 -55 L 36 -74 L 36 -64 L 92 -42" stroke="#D92027" strokeWidth="1.4" strokeOpacity="0.95" />
        <path d="M 92 38 L 42 22 L 42 32 L 92 50" stroke="#D92027" strokeWidth="1.4" strokeOpacity="0.95" />
        <line x1="146" y1="-120" x2="178" y2="-120" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.6" />
        <text x="184" y="-116" fill="#D4D4D4" stroke="none" fontSize="9" fontFamily="JetBrains Mono, monospace">
          GANTRY // EL +48.5M
        </text>
      </g>

      {/* Main CAD Launch Vehicle tilted along pitch-over climb (+17 deg) */}
      <g transform="translate(888, 345) rotate(17)">
        <ellipse cx="0" cy="240" rx="64" ry="132" fill="url(#plumeGlow)" />
        <path
          d="M -18 160 L -36 310 M 18 160 L 36 310 M -8 160 L -16 325 M 8 160 L 16 325"
          stroke="#D92027"
          strokeWidth="1.1"
          strokeDasharray="5 4"
          strokeOpacity="0.85"
        />
        {[192, 232, 272].map((y, idx) => {
          const w = 14 - idx * 3;
          return (
            <polygon
              key={y}
              points={`0,${y - 12} ${w},${y} 0,${y + 12} ${-w},${y}`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.1"
              strokeOpacity={0.85 - idx * 0.22}
            />
          );
        })}

        {/* Vehicle Axial Centerline */}
        <line
          x1="0"
          y1="-252"
          x2="0"
          y2="295"
          stroke="#FFFFFF"
          strokeWidth="0.9"
          strokeDasharray="10 4 2 4"
          strokeOpacity="0.55"
        />

        {/* Launch Vehicle Body */}
        <path
          d="M 0 -226 C 14 -202 25 -172 26 -140 L 26 -58 L 28 -48 L 28 118 L 37 136 L 37 146 L -37 146 L -37 136 L -28 118 L -28 -48 L -26 -58 L -26 -140 C -25 -172 -14 -202 0 -226 Z"
          fill="url(#vehicleBody)"
          stroke="#FFFFFF"
          strokeWidth="2.1"
        />

        {/* Internal 3U CubeSat cutaway */}
        <rect
          x="-11"
          y="-168"
          width="22"
          height="46"
          fill="#D92027"
          fillOpacity="0.2"
          stroke="#D92027"
          strokeWidth="1.3"
        />
        <line x1="-11" y1="-152" x2="11" y2="-152" stroke="#D92027" strokeWidth="1" />
        <line x1="-11" y1="-137" x2="11" y2="-137" stroke="#D92027" strokeWidth="1" />

        {/* Stage bulkheads */}
        <line x1="-26" y1="-110" x2="26" y2="-110" stroke="#FFFFFF" strokeWidth="1.2" />
        <line x1="-26" y1="-58" x2="26" y2="-58" stroke="#FFFFFF" strokeWidth="1.8" />
        <path d="M -26 -98 Q 0 -114 26 -98" fill="none" stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.45" strokeDasharray="3 2" />
        <path d="M -28 -36 Q 0 -52 28 -36" fill="none" stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.45" strokeDasharray="3 2" />
        <path d="M -28 32 Q 0 18 28 32" fill="none" stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.45" strokeDasharray="3 2" />
        <path d="M -28 106 Q 0 120 28 106" fill="none" stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.45" strokeDasharray="3 2" />

        {/* Interstage truss */}
        <path
          d="M -26 -58 L -8 -44 L 8 -58 L 26 -44 M -26 -44 L -8 -58 L 8 -44 L 26 -58"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeOpacity="0.7"
        />

        {/* Fins */}
        <polygon points="-28,98 -44,136 -28,136" fill="#0038A8" fillOpacity="0.6" stroke="#FFFFFF" strokeWidth="1.4" />
        <polygon points="28,98 44,136 28,136" fill="#0038A8" fillOpacity="0.6" stroke="#FFFFFF" strokeWidth="1.4" />

        {/* Bell Nozzle */}
        <path
          d="M -14 146 L -22 172 L 22 172 L 14 146 Z"
          fill="#262626"
          stroke="#FFFFFF"
          strokeWidth="1.8"
        />
        <line x1="-18" y1="159" x2="18" y2="159" stroke="#D92027" strokeWidth="1" />
        <path d="M -27 146 L -31 161 L -21 161 L -19 146" fill="none" stroke="#FFFFFF" strokeWidth="1.1" />
        <path d="M 27 146 L 31 161 L 21 161 L 19 146" fill="none" stroke="#FFFFFF" strokeWidth="1.1" />

        {/* CG Marker */}
        <g transform="translate(0, 12)">
          <circle cx="0" cy="0" r="6.5" fill="none" stroke="#D92027" strokeWidth="1.5" />
          <path d="M 0 -6.5 A 6.5 6.5 0 0 1 6.5 0 L 0 0 Z" fill="#D92027" />
          <path d="M 0 6.5 A 6.5 6.5 0 0 1 -6.5 0 L 0 0 Z" fill="#D92027" />
        </g>

        {/* Station ticks */}
        <g stroke="#FFFFFF" strokeWidth="0.8" opacity="0.55">
          <line x1="-68" y1="-226" x2="-68" y2="172" />
          <line x1="-74" y1="-226" x2="-12" y2="-226" strokeDasharray="2 3" />
          <line x1="-74" y1="-110" x2="-30" y2="-110" strokeDasharray="2 3" />
          <line x1="-74" y1="-58" x2="-30" y2="-58" strokeDasharray="2 3" />
          <line x1="-74" y1="12" x2="-10" y2="12" strokeDasharray="2 3" />
          <line x1="-74" y1="172" x2="-26" y2="172" strokeDasharray="2 3" />
        </g>

        {/* Callouts */}
        <g fill="#FFFFFF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          <line x1="20" y1="-195" x2="72" y2="-195" stroke="#D92027" strokeWidth="1" />
          <text x="77" y="-192" fill="#FFFFFF">OGIVE FAIRING // 3U PAYLOAD</text>

          <line x1="28" y1="-52" x2="78" y2="-52" stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.65" />
          <text x="83" y="-49" fill="#D4D4D4">INTERSTAGE TRUSS // STA-168</text>

          <line x1="10" y1="12" x2="78" y2="12" stroke="#D92027" strokeWidth="1" />
          <text x="83" y="15" fill="#D92027" fontWeight="700">CG / PROPELLANT BULKHEAD</text>

          <line x1="22" y1="164" x2="78" y2="164" stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.65" />
          <text x="83" y="167" fill="#D4D4D4">GIMBAL NOZZLE // TVC ±6°</text>
        </g>
      </g>

      {/* Top-right Print Technical Title Block */}
      <g transform="translate(972, 48)" fontFamily="JetBrains Mono, monospace">
        <rect
          x="0"
          y="0"
          width="256"
          height="64"
          fill="#0A0A0A"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeOpacity="0.5"
        />
        <rect x="0" y="0" width="256" height="22" fill="#D92027" />
        <line x1="145" y1="22" x2="145" y2="64" stroke="#FFFFFF" strokeWidth="0.8" strokeOpacity="0.35" />
        <text x="10" y="14.5" fill="#FFFFFF" fontSize="8.5" fontWeight="700" letterSpacing="1.2">
          DWG NO: LB-AERO-2026-01
        </text>
        <text x="10" y="39" fill="#FFFFFF" fontSize="9" fontWeight="700">
          ASCENT CAD // REV 10
        </text>
        <text x="10" y="54" fill="#A3A3A3" fontSize="8.5">
          PROJ: ORBITAL 3U LV
        </text>
        <text x="155" y="39" fill="#FFFFFF" fontSize="8.5">
          PITCH: +17.0°
        </text>
        <text x="155" y="54" fill="#A3A3A3" fontSize="8.5">
          SCALE: 1:100
        </text>
      </g>
    </svg>
  );
};
