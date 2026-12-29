import React from 'react';
import bogLogo from '../assets/logos/bog_logo.png';
import gitaLogo from '../assets/logos/gita_logo.png';
import type { CompanyLogoId, FlagCode, ToolIconId } from '../types';

/** Crisp vector national flags so language indicators export cleanly to PDF. */
export const FlagIcon: React.FC<{ code: FlagCode; className?: string }> = ({
  code,
  className = 'w-6 h-4',
}) => {
  switch (code) {
    case 'ge':
      return (
        <svg viewBox="0 0 30 20" className={`${className} border border-white/20 shrink-0`} aria-label="Georgian flag">
          <rect width="30" height="20" fill="#ffffff" />
          <rect x="12.5" y="0" width="5" height="20" fill="#c82829" />
          <rect x="0" y="7.5" width="30" height="5" fill="#c82829" />
          {[
            [6.2, 3.8],
            [23.8, 3.8],
            [6.2, 16.2],
            [23.8, 16.2],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <rect x={cx - 0.8} y={cy - 2.1} width="1.6" height="4.2" fill="#c82829" />
              <rect x={cx - 2.1} y={cy - 0.8} width="4.2" height="1.6" fill="#c82829" />
            </g>
          ))}
        </svg>
      );
    case 'gb':
      return (
        <svg viewBox="0 0 30 20" className={`${className} border border-white/20 shrink-0`} aria-label="UK flag">
          <rect width="30" height="20" fill="#1d6291" />
          <path d="M0 0 L30 20 M30 0 L0 20" stroke="#ffffff" strokeWidth="3.6" />
          <path d="M0 0 L30 20 M30 0 L0 20" stroke="#c82829" strokeWidth="1.6" />
          <path d="M15 0 V20 M0 10 H30" stroke="#ffffff" strokeWidth="5.4" />
          <path d="M15 0 V20 M0 10 H30" stroke="#c82829" strokeWidth="3" />
        </svg>
      );
    case 'ru':
      return (
        <svg viewBox="0 0 30 20" className={`${className} border border-white/20 shrink-0`} aria-label="Russian flag">
          <rect width="30" height="6.67" y="0" fill="#ffffff" />
          <rect width="30" height="6.67" y="6.67" fill="#1d6291" />
          <rect width="30" height="6.67" y="13.33" fill="#c82829" />
        </svg>
      );
    case 'tr':
      return (
        <svg viewBox="0 0 30 20" className={`${className} border border-white/20 shrink-0`} aria-label="Turkish flag">
          <rect width="30" height="20" fill="#c82829" />
          <circle cx="11.2" cy="10" r="4.8" fill="#ffffff" />
          <circle cx="12.5" cy="10" r="3.8" fill="#c82829" />
          <polygon
            points="18.2,10 19.4,10.4 19.4,11.6 20.1,10.6 21.3,11 20.6,10 21.3,9 20.1,9.4 19.4,8.4 19.4,9.6"
            fill="#ffffff"
          />
        </svg>
      );
  }
};

/** Crisp vector brand logos for every technical tool (scales infinitely & exports cleanly to PDF). */
export const ToolMark: React.FC<{ id: ToolIconId }> = ({ id }) => {
  const wrapClass =
    'inline-flex items-center justify-center w-9 h-9 bg-[#080E1C] border border-[#1E2C4A] rounded-sm shrink-0 p-1.5';

  switch (id) {
    case 'python':
      return (
        <span className={wrapClass} title="Python">
          <svg viewBox="0 0 32 32" className="w-full h-full">
            <path
              d="M15.9 3c-5.6 0-5.2 2.4-5.2 2.4l.01 2.5h5.3v.8H8.6S5 8.3 5 14s3.1 5.5 3.1 5.5H10v-2.6s-.1-3.1 3.1-3.1h5.3s3-.05 3-2.9V5.9S21.8 3 15.9 3Zm-3 1.7a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"
              fill="#3B82F6"
            />
            <path
              d="M16.1 29c5.6 0 5.2-2.4 5.2-2.4l-.01-2.5h-5.3v-.8h7.4s3.6.4 3.6-5.3-3.1-5.5-3.1-5.5H22v2.6s.1 3.1-3.1 3.1h-5.3s-3 .05-3 2.9v5s-.4 2.9 5.5 2.9Zm3-1.7a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
              fill="#FACC15"
            />
          </svg>
        </span>
      );

    case 'cpp':
      return (
        <span className={wrapClass} title="C / C++">
          <svg viewBox="0 0 32 32" className="w-full h-full">
            <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" fill="#00599C" />
            <polygon points="16,2 28,9 16,16 4,9" fill="#004482" opacity="0.6" />
            <text
              x="16"
              y="19.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="800"
              fontSize="10.2"
            >
              C++
            </text>
          </svg>
        </span>
      );

    case 'typescript':
      return (
        <span className={wrapClass} title="TypeScript & React">
          <svg viewBox="0 0 32 32" className="w-full h-full">
            <rect x="2" y="2" width="28" height="28" rx="3" fill="#3178C6" />
            <text
              x="17.5"
              y="23.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Inter, sans-serif"
              fontWeight="900"
              fontSize="14.5"
              letterSpacing="-0.5"
            >
              TS
            </text>
          </svg>
        </span>
      );

    case 'latex':
      return (
        <span className={wrapClass} title="LaTeX">
          <svg viewBox="0 0 32 32" className="w-full h-full">
            <rect x="2" y="4" width="28" height="24" rx="2" fill="#0F172A" stroke="#60A5FA" strokeWidth="1.2" />
            <text
              x="16"
              y="19.5"
              textAnchor="middle"
              fill="#F1F5F9"
              fontFamily="Georgia, serif"
              fontWeight="700"
              fontSize="11"
            >
              T
              <tspan dy="2.5" fontSize="9.5">
                E
              </tspan>
              <tspan dy="-2.5">X</tspan>
            </text>
          </svg>
        </span>
      );

    case 'solidworks':
      return (
        <span className={wrapClass} title="SolidWorks">
          <svg viewBox="0 0 32 32" className="w-full h-full">
            <polygon points="16,3 28,9.5 16,16 4,9.5" fill="#EF4444" />
            <polygon points="4,9.5 16,16 16,29 4,22.5" fill="#B91C1C" />
            <polygon points="28,9.5 16,16 16,29 28,22.5" fill="#991B1B" />
            <text
              x="16"
              y="21.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Inter, sans-serif"
              fontWeight="900"
              fontSize="10"
            >
              SW
            </text>
          </svg>
        </span>
      );

    case 'fusion':
      return (
        <span className={wrapClass} title="Fusion 360">
          <svg viewBox="0 0 32 32" className="w-full h-full">
            <rect x="3" y="3" width="26" height="26" rx="4" fill="#EA580C" />
            <path
              d="M11 24V10.5c0-1.4 1.1-2.5 2.5-2.5H22v3.8h-7v3.4h5.8v3.7H15V24h-4Z"
              fill="#FFFFFF"
            />
          </svg>
        </span>
      );

    case 'cnc':
      return (
        <span className={wrapClass} title="CNC / Laser / PCB Fab">
          <svg viewBox="0 0 32 32" className="w-full h-full" fill="none">
            <rect x="3" y="3" width="26" height="26" rx="3" fill="#111A30" stroke="#FF8C24" strokeWidth="1.3" />
            <path d="M8 23h6v-5h4v-5h6" stroke="#FFD28E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="8" cy="23" r="2" fill="#FF8C24" />
            <circle cx="14" cy="18" r="1.8" fill="#60A5FA" />
            <circle cx="24" cy="13" r="2" fill="#FF8C24" />
            <path d="M16 5v5l-2 2h4l-2-2" fill="#60A5FA" />
          </svg>
        </span>
      );

    case 'pytorch':
      return (
        <span className={wrapClass} title="PyTorch & Deep RL">
          <svg viewBox="0 0 32 32" className="w-full h-full" fill="none">
            <path
              d="M21.8 10.2a8.5 8.5 0 1 1-12 0L16 4v3.8l-4.2 4.2a5.8 5.8 0 1 0 8.2 0l1.8-1.8Z"
              fill="#EE4C2C"
            />
            <circle cx="20.2" cy="7.4" r="1.6" fill="#EE4C2C" />
          </svg>
        </span>
      );

    case 'matlab':
      return (
        <span className={wrapClass} title="MATLAB">
          <svg viewBox="0 0 32 32" className="w-full h-full">
            <defs>
              <linearGradient id="matlabGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1D4ED8" />
                <stop offset="55%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#F97316" />
              </linearGradient>
            </defs>
            <path
              d="M3 20.5 11.5 14l4.8-8.5c.6-1 2-.9 2.5.1L29 24.5h-5.8l-4.8-9.2-5 6.8L8.5 26 3 20.5Z"
              fill="url(#matlabGrad)"
            />
          </svg>
        </span>
      );

    case 'astropy':
      return (
        <span className={wrapClass} title="Astropy / IRSA / WCS">
          <svg viewBox="0 0 32 32" className="w-full h-full" fill="none">
            <circle cx="16" cy="16" r="11" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="3 2" />
            <ellipse cx="16" cy="16" rx="12" ry="5" transform="rotate(-28 16 16)" stroke="#FF8C24" strokeWidth="1.5" />
            <path d="M16 9l1.8 5.2L23 16l-5.2 1.8L16 23l-1.8-5.2L9 16l5.2-1.8L16 9Z" fill="#F8FAFC" />
          </svg>
        </span>
      );

    case 'excel':
      return (
        <span className={wrapClass} title="Excel">
          <svg viewBox="0 0 32 32" className="w-full h-full">
            <rect x="11" y="4" width="18" height="24" rx="2" fill="#15803D" />
            <path d="M19 10h7M19 16h7M19 22h7" stroke="#BBF7D0" strokeWidth="1.6" />
            <rect x="3" y="8" width="16" height="16" rx="2" fill="#16A34A" />
            <text
              x="11"
              y="20.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Inter, sans-serif"
              fontWeight="900"
              fontSize="11.5"
            >
              X
            </text>
          </svg>
        </span>
      );

    case 'leadership':
      return (
        <span className={wrapClass} title="Venture & Team Leadership">
          <svg viewBox="0 0 32 32" className="w-full h-full" fill="none">
            <circle cx="16" cy="16" r="11" fill="#2B180E" stroke="#FF8C24" strokeWidth="1.6" />
            <polygon points="16,7 18.6,13.1 25,13.6 20,17.9 21.6,24.2 16,20.8 10.4,24.2 12,17.9 7,13.6 13.4,13.1" fill="#FFD28E" />
          </svg>
        </span>
      );

    case 'mentoring':
      return (
        <span className={wrapClass} title="Mentoring & Judging">
          <svg viewBox="0 0 32 32" className="w-full h-full" fill="none">
            <circle cx="12" cy="11.5" r="4" stroke="#60A5FA" strokeWidth="2" />
            <path d="M5 24.5c0-3.8 3.1-6.5 7-6.5s7 2.7 7 6.5" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
            <circle cx="22.5" cy="13" r="3" stroke="#FF8C24" strokeWidth="1.8" />
            <path d="M20.5 19c3.2.3 6 2.3 6.5 5.5" stroke="#FF8C24" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </span>
      );
  }
};

/** Organization logo / emblem for Page 4 Work Experience. */
export const CompanyMark: React.FC<{ id: CompanyLogoId }> = ({ id }) => {
  if (id === 'cyber-infinity') {
    return (
      <div className="w-11 h-11 bg-[#13244A] border border-[#3B82F6]/60 flex items-center justify-center shrink-0 rounded-sm">
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
          <path
            d="M6.5 16c0-2.8 2.2-5 4.8-5 2.7 0 4.7 3.4 4.7 5s2 5 4.7 5c2.6 0 4.8-2.2 4.8-5s-2.2-5-4.8-5c-2.7 0-4.7 3.4-4.7 5s-2 5-4.7 5c-2.6 0-4.8-2.2-4.8-5Z"
            stroke="#F1F5F9"
            strokeWidth="2.1"
          />
          <circle cx="11.3" cy="16" r="1.5" fill="#FF8C24" />
          <circle cx="20.7" cy="16" r="1.5" fill="#60A5FA" />
        </svg>
      </div>
    );
  }
  if (id === 'bog') {
    return (
      <div className="w-11 h-11 border border-[#1E2C4A] overflow-hidden bg-black shrink-0 rounded-sm">
        <img
          src={bogLogo}
          alt="Bank of Georgia logo"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }
  return (
    <div className="w-11 h-11 border border-[#1E2C4A] bg-[#E9EEF5] p-1 flex items-center justify-center shrink-0 rounded-sm">
      <img
        src={gitaLogo}
        alt="Georgia's Innovation and Technology Agency logo"
        className="w-full h-full object-contain"
      />
    </div>
  );
};
