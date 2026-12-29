import React, { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Copy,
  Download,
  ExternalLink,
  GitBranch,
  Mail,
  MapPin,
  Maximize2,
  Satellite,
  Users,
} from 'lucide-react';
import portraitImg from '../assets/luka-buachidze.jpg';
import concordeAscent from '../assets/style/concorde_ascent.jpg';
import concordeArc from '../assets/style/concorde_arc.jpg';
import {
  EXPERIENCES,
  LEARNING_ENTRIES,
  METUCUBE_DATA,
  PROFILE,
  SKILLS_LIST,
  SPOKEN_LANGUAGES,
} from '../data/portfolioData';
import type { LightboxAsset, SkillCategory, SkillLevel } from '../types';
import { FolioShell } from './FolioShell';
import { CompanyMark, FlagIcon, ToolMark } from './PortfolioIcons';

const LEFT_CATEGORIES: SkillCategory[] = ['Coding', 'CAD & Fabrication'];
const RIGHT_CATEGORIES: SkillCategory[] = ['Simulation & Analysis', 'Soft Skills'];

const LEVEL_STYLES: Record<SkillLevel, string> = {
  Advanced: 'bg-[#FF8C24]/20 text-[#FFD28E] border-[#FF8C24]/55',
  Intermediate: 'bg-[#2563EB]/25 text-[#93C5FD] border-[#3B82F6]/50',
  Beginner: 'bg-[#1E2C4A] text-[#CBD5E1] border-[#334155]',
};

const LEADERSHIP_ITEMS = [
  {
    period: '2024 – 2025',
    role: 'Cohort Representative',
    org: 'METU Aerospace Engineering',
    note: 'Represented the English-medium undergraduate cohort across faculty communication and academic coordination.',
  },
  {
    period: '2025 – 2026',
    role: 'International Integration Lead',
    org: 'METU Aerospace Engineering',
    note: 'Supported onboarding and cross-cultural integration for incoming international aerospace students in Ankara.',
  },
];

const COURSEWORK_GROUPS = [
  {
    label: 'Aerospace & Thermo',
    accent: 'text-[#FFD28E] border-[#FF8C24]/50',
    courses: ['AEE 172 Aircraft Performance', 'AEE 231 Thermodynamics', 'AEE 261 Statics'],
  },
  {
    label: 'Computing & Software',
    accent: 'text-[#93C5FD] border-[#3B82F6]/50',
    courses: ['ES 361 Computing Methods', 'CENG 240 Programming', 'ME 105 Engineering Graphics'],
  },
  {
    label: 'Materials, Math & Physics',
    accent: 'text-[#E2E8F0] border-[#475569]',
    courses: ['METE 230 Materials', 'MATH 119 / 120 Calculus', 'PHYS 105 / 106 Mechanics & EM'],
  },
];

/** Page 01 // Cover — symmetrical supersonic Concorde ascent aligned dead-center with title */
export const CoverPage: React.FC = () => (
  <FolioShell pageNumber="01" sectionLabel="COVER" variant="art">
    <div className="relative flex-1 min-h-[540px] lg:min-h-0 flex flex-col justify-between p-8 sm:p-11 lg:p-12 overflow-hidden">
      {/* Full-bleed symmetrical supersonic Concorde ascent — vivid and visible */}
      <img
        src={concordeAscent}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-[50%_26%] opacity-95"
      />
      {/* Gentle edge & lower-center vignette so the sky & plume stay vivid while text stays crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#03050B]/45 via-transparent to-[#03050B]/88"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(3,5,11,0.52)_0%,transparent_58%)]"
      />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/20 pb-3">
        <div className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase">
          <span className="inline-block w-2 h-2 rounded-full bg-[#FF8C24] shadow-[0_0_10px_#FF8C24]" />
          <span className="text-[#F8FAFC]">Engineering Portfolio · 2026</span>
        </div>
        <div className="px-2.5 py-0.5 bg-[#03050B]/70 border border-[#FF8C24]/60 text-[#FFD28E] font-mono text-[11px] font-bold tracking-wider">
          01 / 10
        </div>
      </div>

      {/* Symmetrical Center Title Block Aligned Directly With the Ascending Concorde */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-end text-center pb-8 sm:pb-10 space-y-3.5">
        <div className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#DBEAFE] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
          {PROFILE.institution}
        </div>
        <h1 className="font-display text-5xl sm:text-6xl lg:text-[82px] font-black tracking-[-0.04em] text-[#F8FAFC] leading-[0.9] uppercase drop-shadow-[0_8px_36px_rgba(0,0,0,0.92)]">
          Luka Buachidze
        </h1>
        <div className="h-[3px] w-40 mach-rule rounded-full shadow-[0_0_16px_rgba(255,140,36,0.5)]" />
        <p className="font-mono text-xs sm:text-sm text-[#FFD28E] font-semibold uppercase tracking-[0.18em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
          {PROFILE.degree} · Space Systems &amp; GNC
        </p>
      </div>

      {/* Bottom Symmetrical Index */}
      <div className="relative z-10 pt-3 border-t border-white/20 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.12em] uppercase text-[#E2E8F0]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-white font-bold">01 Cover</span>
          <span className="text-[#FF8C24]">·</span>
          <span>02 Profile</span>
          <span className="text-[#FF8C24]">·</span>
          <span>03 Skills</span>
          <span className="text-[#FF8C24]">·</span>
          <span>04 Exp</span>
          <span className="text-[#FF8C24]">·</span>
          <span>05–07 Projects</span>
          <span className="text-[#FF8C24]">·</span>
          <span>08 METUCube</span>
          <span className="text-[#FF8C24]">·</span>
          <span>09 Service</span>
          <span className="text-[#FF8C24]">·</span>
          <span>10 Contact</span>
        </div>
        <span className="text-[#FFD28E] font-semibold">{PROFILE.locations}</span>
      </div>
    </div>
  </FolioShell>
);

/** Page 02 // Clean Editorial Profile — tall portrait + one cohesive story + 3 personal facts (zero contact dupes) */
export const AboutPage: React.FC = () => (
  <FolioShell
    pageNumber="02"
    sectionLabel="02 // PROFILE"
    title="Who I Am"
    subtitle="Origin, mindset & direction"
  >
    <div className="flex-1 min-h-0 folio-grid-about gap-5 items-stretch">
      {/* Left: Clean Full-Height Portrait — minimal caption only */}
      <div className="relative bg-[#0C1222] border border-[#1E2C4A] overflow-hidden min-h-[280px] rounded-sm">
        <img
          src={portraitImg}
          alt={PROFILE.name}
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#03050B]/95 via-[#03050B]/55 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
          <div>
            <div className="font-display text-lg font-extrabold text-[#F8FAFC] leading-tight">
              {PROFILE.name}
            </div>
            <div className="font-mono text-[10.5px] text-[#CBD5E1] mt-0.5">
              Tbilisi, Georgia → Ankara, Turkey
            </div>
          </div>
          <div className="h-[2px] w-10 mach-rule mb-2 shrink-0" />
        </div>
      </div>

      {/* Right: One Cohesive Editorial Profile Panel */}
      <div className="flex flex-col justify-between bg-[#0C1222] border border-[#1E2C4A] p-7 lg:p-9 rounded-sm min-h-0">
        <div className="space-y-5 my-auto">
          <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#60A5FA]">
            Origin &amp; Perspective
          </div>

          <h3 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-black tracking-[-0.03em] text-[#F8FAFC] leading-[1.12]">
            I&apos;ve always loved building hardware that moves — and now I want to send it to orbit.
          </h3>

          <div className="h-[2.5px] w-28 mach-rule rounded-full" />

          <p className="text-[14px] sm:text-[15px] leading-[1.7] text-[#CBD5E1] max-w-2xl">
            {PROFILE.originStory}
          </p>

          <p className="text-[13.5px] leading-[1.65] text-[#E2E8F0] border-l-2 border-[#FF8C24] pl-4 max-w-2xl">
            {PROFILE.nextGoalNote}
          </p>
        </div>

        {/* 3 Compact Personal Quick Facts */}
        <div className="folio-grid-3 gap-3 pt-5 mt-5 border-t border-[#1E2C4A] shrink-0">
          <div className="px-3.5 py-2.5 bg-[#080E1C] border border-[#1E2C4A] rounded-sm">
            <div className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#8A9BB8]">
              Hometown
            </div>
            <div className="font-display text-[13.5px] font-bold text-[#F1F5F9] mt-0.5">
              Tbilisi, Georgia
            </div>
          </div>
          <div className="px-3.5 py-2.5 bg-[#080E1C] border border-[#1E2C4A] rounded-sm">
            <div className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#8A9BB8]">
              Currently Based
            </div>
            <div className="font-display text-[13.5px] font-bold text-[#F1F5F9] mt-0.5">
              Ankara, Turkey
            </div>
          </div>
          <div className="px-3.5 py-2.5 bg-[#080E1C] border border-[#1E2C4A] rounded-sm">
            <div className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#8A9BB8]">
              University
            </div>
            <div className="font-display text-[13.5px] font-bold text-[#FFD28E] mt-0.5">
              METU Aerospace
            </div>
          </div>
        </div>
      </div>
    </div>
  </FolioShell>
);

const SkillRowCard: React.FC<{ category: SkillCategory; grow?: boolean }> = ({
  category,
  grow = false,
}) => {
  const items = SKILLS_LIST.filter((s) => s.category === category);
  return (
    <div
      className={`border border-[#1E2C4A] bg-[#0C1222] overflow-hidden rounded-sm flex flex-col ${
        grow ? 'flex-1' : ''
      }`}
    >
      <div className="px-3.5 py-2 bg-[#111A30] border-b border-[#1E2C4A] font-mono text-[10px] font-bold uppercase tracking-[0.14em] flex items-center justify-between shrink-0">
        <span className="text-[#F1F5F9]">{category}</span>
        <span className="text-[#60A5FA]">{items.length} Tools</span>
      </div>
      <div className="divide-y divide-[#1E2C4A]/70 flex-1 flex flex-col justify-evenly">
        {items.map((skill) => (
          <div
            key={skill.name}
            className="px-3.5 py-2.5 flex items-center gap-3 hover:bg-[#111A30]/70 transition-colors flex-1"
          >
            <ToolMark id={skill.icon} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-[13.5px] font-bold text-[#F1F5F9] tracking-tight">
                  {skill.name}
                </span>
                <span
                  className={`px-2 py-0.5 border font-mono text-[9.5px] font-semibold uppercase tracking-wider shrink-0 rounded-sm ${LEVEL_STYLES[skill.level]}`}
                >
                  {skill.level}
                </span>
              </div>
              <p className="text-[11px] text-[#94A3B8] leading-snug mt-0.5">{skill.evidence}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/** Page 03 // Technical Skills — tightly proportioned full-height columns */
export const SkillsPage: React.FC = () => (
  <FolioShell
    pageNumber="03"
    sectionLabel="03 // SKILLS"
    title="Technical Stack & Spoken Languages"
    subtitle="Proficiency tiers backed by real deliverables"
  >
    <div className="flex-1 min-h-0 folio-grid-2 gap-4 items-stretch">
      <div className="flex flex-col gap-3 min-h-0">
        {LEFT_CATEGORIES.map((cat) => (
          <SkillRowCard key={cat} category={cat} grow />
        ))}
      </div>

      <div className="flex flex-col gap-3 min-h-0">
        {RIGHT_CATEGORIES.map((cat) => (
          <SkillRowCard key={cat} category={cat} grow />
        ))}

        <div className="border border-[#1E2C4A] bg-[#0C1222] overflow-hidden rounded-sm shrink-0">
          <div className="px-3.5 py-2 bg-[#111A30] border-b border-[#1E2C4A] font-mono text-[10px] font-bold uppercase tracking-[0.14em] flex items-center justify-between">
            <span className="text-[#F1F5F9]">Spoken Languages</span>
            <span className="text-[#FFD28E]">04 Working Languages</span>
          </div>
          <div className="p-3 folio-grid-2 gap-2.5">
            {SPOKEN_LANGUAGES.map((lang) => (
              <div
                key={lang.language}
                className="flex items-center gap-2.5 px-3 py-2 bg-[#080E1C] border border-[#1E2C4A] rounded-sm"
              >
                <FlagIcon code={lang.flag} className="w-6 h-4" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-display text-[12px] font-bold text-[#F1F5F9]">
                      {lang.language}
                    </span>
                    <span className="font-mono text-[9.5px] font-semibold text-[#60A5FA]">
                      {lang.level}
                    </span>
                  </div>
                  <div className="text-[10px] text-[#8A9BB8] truncate">{lang.evidence}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </FolioShell>
);

/** Page 04 // Work Experience — 3 full, cohesive horizontal bands with generous readable type */
export const ExperiencePage: React.FC = () => (
  <FolioShell
    pageNumber="04"
    sectionLabel="04 // EXPERIENCE"
    title="Venture Leadership, Banking & FabLab"
    subtitle="Role scope, quantified outcomes, tools & growth"
  >
    <div className="flex-1 min-h-0 flex flex-col gap-3.5">
      {EXPERIENCES.map((exp, idx) => (
        <article
          key={exp.id}
          className="flex-1 min-h-0 border border-[#1E2C4A] bg-[#0C1222] folio-grid-exp-row overflow-hidden rounded-sm"
        >
          {/* Left Identity — compact vertical rhythm so location NEVER crops */}
          <div className="px-4 py-3.5 bg-[#090F1E] border-b md:border-b-0 md:border-r border-[#1E2C4A] flex flex-col justify-between gap-2 min-h-0">
            <div className="flex items-start gap-3 min-w-0">
              <CompanyMark id={exp.logo} />
              <div className="min-w-0 flex-1">
                <div className="font-mono text-[10px] font-bold text-[#FF8C24] uppercase tracking-wider">
                  0{idx + 1} · {exp.dates}
                </div>
                <h3 className="font-display text-[16px] font-extrabold leading-tight text-[#F8FAFC] tracking-tight mt-0.5">
                  {exp.role}
                </h3>
                <div className="text-[11.5px] text-[#93C5FD] font-medium leading-tight mt-1">
                  {exp.company}
                </div>
              </div>
            </div>
            <div className="font-mono text-[10px] text-[#CBD5E1] border-t border-[#1E2C4A] pt-2 flex items-center gap-1.5 uppercase tracking-wider shrink-0">
              <MapPin className="w-3 h-3 text-[#60A5FA] shrink-0" />
              <span className="truncate">{exp.location}</span>
            </div>
          </div>

          {/* Middle Summary & Bullets */}
          <div className="px-4 py-3.5 flex flex-col justify-center gap-2 border-b md:border-b-0 md:border-r border-[#1E2C4A] min-h-0">
            <p className="font-display text-[13.5px] font-bold text-[#F1F5F9] leading-snug">
              {exp.summary}
            </p>
            <ul className="space-y-1.5 text-[11.5px] text-[#CBD5E1] leading-snug">
              {exp.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="font-mono font-bold text-[#FF8C24] mt-[1px] shrink-0">›</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Tools & Growth */}
          <div className="px-4 py-3.5 bg-[#10182E] flex flex-col justify-between gap-2 min-h-0">
            <div>
              <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#60A5FA] mb-1.5">
                Systems &amp; Tools
              </div>
              <div className="flex flex-wrap gap-1.5 font-mono text-[9.5px]">
                {exp.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2 py-0.5 bg-[#0C1222] border border-[#2563EB]/45 text-[#E2E8F0] font-medium rounded-sm"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-2 border-t border-[#1E2C4A] text-[11px] leading-snug text-[#CBD5E1] shrink-0">
              <strong className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#FFD28E] block mb-0.5">
                Growth In Role
              </strong>
              {exp.growth}
            </div>
          </div>
        </article>
      ))}
    </div>
  </FolioShell>
);

/** Page 08 // Dedicated METUCube Feature Spread — luminous dark mission sheet */
export const MetuCubePage: React.FC<{ onInspectMedia: (asset: LightboxAsset) => void }> = ({
  onInspectMedia,
}) => (
  <FolioShell
    pageNumber="08"
    sectionLabel="08 // ACTIVE MISSION"
    title={METUCUBE_DATA.title}
    subtitle="S3 Lab · Thermal & ADCS Subsystems"
  >
    <div className="flex-1 min-h-0 flex flex-col gap-3">
      {/* Top 5-Column Specs Bar */}
      <div className="folio-grid-5 gap-2.5 shrink-0">
        {METUCUBE_DATA.specs.map((spec) => (
          <div
            key={spec.label}
            className="px-3.5 py-2 bg-[#0C1222] border border-[#1E2C4A] border-t-2 border-t-[#FF8C24] rounded-sm"
          >
            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#8A9BB8] block">
              {spec.label}
            </span>
            <span className="font-display text-[15px] font-extrabold text-[#F8FAFC] leading-tight mt-0.5 block">
              {spec.value}
            </span>
          </div>
        ))}
      </div>

      {/* Main Balanced 6/6 Spread */}
      <div className="flex-1 min-h-0 folio-grid-project gap-3.5 items-stretch">
        {/* Left: Overview + Objectives + Payloads + Partners */}
        <div className="flex flex-col gap-2.5 min-h-0">
          <div className="border border-[#1E2C4A] border-l-[4px] border-l-[#3B82F6] bg-[#0C1222] px-4 py-3 rounded-sm">
            <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#60A5FA] flex items-center gap-1.5">
              <Satellite className="w-3.5 h-3.5" />
              <span>Mission Overview · Small Space Systems Lab (S3 Lab)</span>
            </div>
            <p className="mt-1.5 text-[12px] leading-relaxed text-[#E2E8F0]">
              {METUCUBE_DATA.overview}
            </p>
          </div>

          <div className="border border-[#1E2C4A] bg-[#0C1222] overflow-hidden rounded-sm flex-1 flex flex-col">
            <div className="px-3.5 py-1.5 bg-[#111A30] border-b border-[#1E2C4A] font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#F1F5F9]">
              Mission Objectives
            </div>
            <div className="divide-y divide-[#1E2C4A]/70 flex-1 flex flex-col justify-evenly">
              {METUCUBE_DATA.objectives.map((obj) => (
                <div key={obj.num} className="px-3.5 py-2 flex items-start gap-3">
                  <span className="font-display text-base font-black text-[#FF8C24] leading-none mt-0.5 shrink-0">
                    {obj.num}
                  </span>
                  <div className="text-[11.5px] leading-snug">
                    <span className="font-display font-bold text-[#F1F5F9]">{obj.title}: </span>
                    <span className="text-[#CBD5E1]">{obj.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="folio-grid-2 gap-2.5 shrink-0">
            {METUCUBE_DATA.payloads.map((p, idx) => (
              <div
                key={p.name}
                className="border border-[#1E2C4A] bg-[#0C1222] overflow-hidden rounded-sm flex flex-col"
              >
                <div
                  className={`px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-white ${
                    idx === 0 ? 'bg-[#1D4ED8]' : 'bg-[#C2410C]'
                  }`}
                >
                  {p.tag} Payload
                </div>
                <div className="p-3">
                  <div className="font-display text-[12.5px] font-bold text-[#F1F5F9] leading-tight">
                    {p.name}
                  </div>
                  <p className="text-[11px] text-[#CBD5E1] leading-snug mt-1">{p.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border border-[#1E2C4A] bg-[#090F1E] px-4 py-2.5 grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0 rounded-sm">
            {METUCUBE_DATA.partners.map((pt) => (
              <div key={pt.name} className="min-w-0">
                <div className="font-mono text-[8.5px] text-[#60A5FA] font-bold uppercase tracking-wider">
                  {pt.role}
                </div>
                <div className="font-display text-[12px] font-bold text-[#F1F5F9] mt-0.5 leading-tight">
                  {pt.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Animated GIF + My Contribution + AIAC-2025-152 Ref */}
        <div className="flex flex-col gap-2.5 min-h-0">
          <button
            type="button"
            onClick={() =>
              onInspectMedia({
                title: 'METUCube 3U Flight Configuration (Animated)',
                caption: '3U CubeSat (~2.8 kg) with deployable solar arrays, dual MS + LWIR payloads, and UHF/S-band antennas.',
                src: METUCUBE_DATA.renderSrc,
              })
            }
            className="group text-left border border-[#1E2C4A] bg-[#03050B] overflow-hidden flex flex-col cursor-zoom-in hover:border-[#FF8C24] transition-colors flex-1 min-h-[195px] rounded-sm"
          >
            <div className="px-3 py-1.5 bg-[#111A30] border-b border-[#1E2C4A] flex items-center justify-between gap-2 font-mono text-[9.5px] text-[#F1F5F9] shrink-0">
              <span className="truncate font-bold uppercase tracking-wider">
                METUCube 3U // Orbital Animation
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#2563EB]/30 border border-[#3B82F6]/50 text-[#93C5FD] font-bold shrink-0 rounded-sm">
                <span>LIVE GIF</span>
                <Maximize2 className="w-2.5 h-2.5 no-print" />
              </span>
            </div>
            <div className="relative flex-1 min-h-0 flex items-center justify-center bg-black overflow-hidden">
              <img
                src={METUCUBE_DATA.renderSrc}
                alt="METUCube 3U CubeSat spinning orbital animation"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="px-3 py-1 bg-[#090F1E] text-[#94A3B8] font-mono text-[9.5px] border-t border-[#1E2C4A] truncate shrink-0">
              Deployable solar arrays, dual MS/LWIR apertures &amp; UHF antenna geometry.
            </div>
          </button>

          <div className="border border-[#FF8C24]/55 bg-[#0C1222] overflow-hidden rounded-sm shrink-0">
            <div className="px-3.5 py-1.5 bg-gradient-to-r from-[#FF6B2B]/25 to-[#0C1222] border-b border-[#FF8C24]/35 font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] flex items-center justify-between">
              <span className="text-[#FFD28E]">My Role · {METUCUBE_DATA.myRole.heading}</span>
              <span className="px-1.5 py-0.5 bg-[#FF8C24] text-[#03050B] font-bold text-[8.5px] rounded-sm">
                ACTIVE
              </span>
            </div>
            <ul className="p-3.5 space-y-1.5 text-[11.5px] leading-snug text-[#E2E8F0]">
              {METUCUBE_DATA.myRole.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <span className="font-mono font-bold text-[#FF8C24] mt-[1px] shrink-0">›</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#1E2C4A] border-l-[4px] border-l-[#2563EB] bg-[#090F1E] px-3.5 py-2 shrink-0 rounded-sm">
            <div className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#60A5FA]">
              {METUCUBE_DATA.baselineRef.citation}
            </div>
            <p className="text-[10px] text-[#94A3B8] leading-snug mt-0.5">
              {METUCUBE_DATA.baselineRef.note}
            </p>
          </div>
        </div>
      </div>
    </div>
  </FolioShell>
);

/** Page 09 // Service, Leadership & Coursework — rich, zero-blank-space 3-tier spread */
export const LearningPage: React.FC = () => (
  <FolioShell
    pageNumber="09"
    sectionLabel="09 // SERVICE & FOUNDATIONS"
    title="Mentoring, Leadership & Core Coursework"
    subtitle="Hackathon judging, METU student leadership & academic foundation"
  >
    <div className="flex-1 min-h-0 flex flex-col gap-3">
      {/* Tier 1: Mentoring & Judging (2 balanced cards) */}
      <div className="folio-grid-2 gap-3.5 flex-1 min-h-0">
        {LEARNING_ENTRIES.map((item) => (
          <article
            key={item.id}
            className="border border-[#1E2C4A] bg-[#0C1222] flex flex-col justify-between overflow-hidden rounded-sm min-h-0"
          >
            <div className="px-4 py-2.5 bg-[#111A30] border-b border-[#1E2C4A] flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-[15px] font-extrabold leading-tight text-[#F1F5F9]">
                  {item.title}
                </h3>
                <div className="font-mono text-[10px] text-[#93C5FD] mt-0.5">{item.provider}</div>
              </div>
              <div className="text-right shrink-0">
                <span className="inline-block px-2 py-0.5 bg-[#2563EB]/25 border border-[#3B82F6]/45 text-[#93C5FD] font-mono text-[8.5px] font-bold uppercase rounded-sm">
                  {item.format}
                </span>
                <div className="font-mono text-[10px] text-[#FFD28E] font-semibold mt-1">
                  {item.date}
                </div>
              </div>
            </div>

            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11.5px] leading-relaxed flex-1 content-center">
              <div>
                <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#60A5FA]">
                  Key Task
                </div>
                <p className="text-[#E2E8F0] mt-0.5">{item.keyTask}</p>
              </div>
              <div>
                <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#FFD28E]">
                  Constraint
                </div>
                <p className="text-[#CBD5E1] mt-0.5">{item.constraint}</p>
              </div>
              <div>
                <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
                  Tools Used
                </div>
                <p className="text-[#CBD5E1] mt-0.5">{item.tools}</p>
              </div>
              <div className="bg-[#080E1C] p-2.5 border-l-2 border-[#FF8C24] rounded-sm">
                <div className="font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[#FFD28E] flex items-center gap-1">
                  <Award className="w-3 h-3 text-[#FF8C24]" />
                  <span>Output</span>
                </div>
                <p className="text-[#F1F5F9] font-medium mt-0.5">{item.output}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Tier 2: METU Leadership & Campus Roles */}
      <div className="border border-[#1E2C4A] bg-[#0C1222] rounded-sm overflow-hidden shrink-0">
        <div className="px-4 py-1.5 bg-[#111A30] border-b border-[#1E2C4A] font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#F1F5F9] flex items-center gap-2">
          <Users className="w-3.5 h-3.5 text-[#FF8C24]" />
          <span>Leadership &amp; Engineering Team Roles · METU</span>
        </div>
        <div className="folio-grid-2 divide-y md:divide-y-0 md:divide-x divide-[#1E2C4A]">
          {LEADERSHIP_ITEMS.map((item) => (
            <div key={item.role} className="p-4 space-y-1">
              <div className="flex items-center justify-between gap-2 font-mono text-[9.5px]">
                <span className="text-[#FF8C24] font-bold uppercase">{item.period}</span>
                <span className="text-[#60A5FA] truncate">{item.org}</span>
              </div>
              <div className="font-display text-[13.5px] font-bold text-[#F1F5F9]">
                {item.role}
              </div>
              <p className="text-[11px] text-[#CBD5E1] leading-snug">{item.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tier 3: Structured Coursework Grid */}
      <div className="border border-[#1E2C4A] bg-[#0C1222] rounded-sm overflow-hidden shrink-0">
        <div className="px-4 py-1.5 bg-[#111A30] border-b border-[#1E2C4A] font-mono text-[10px] font-bold uppercase tracking-[0.14em] flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-[#F1F5F9]">
            <BookOpen className="w-3.5 h-3.5 text-[#60A5FA]" />
            <span>B.Sc. Aerospace Engineering Curriculum · METU (In-Person · 100% English)</span>
          </span>
          <span className="text-[#FFD28E] hidden sm:inline">QS Europe #124 / #1 in Turkey</span>
        </div>
        <div className="p-3.5 folio-grid-3 gap-3.5">
          {COURSEWORK_GROUPS.map((grp) => (
            <div key={grp.label} className="space-y-1.5">
              <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
                {grp.label}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {grp.courses.map((course) => (
                  <span
                    key={course}
                    className={`px-2 py-1 bg-[#080E1C] border font-mono text-[10px] font-medium rounded-sm ${grp.accent}`}
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </FolioShell>
);

/** Page 10 // Closing & Contact — dramatic supersonic arc horizon artwork */
export const ClosingPage: React.FC<{ onPrintPdf: () => void }> = ({ onPrintPdf }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <FolioShell pageNumber="10" sectionLabel="10 // CONTACT" variant="art">
      <img
        src={concordeArc}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#03050B]/95 via-[#03050B]/78 to-[#03050B]/65"
      />

      <div className="relative z-10 flex-1 min-h-0 flex flex-col justify-center">
        <div className="folio-grid-closing gap-8 items-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#2563EB]/25 border border-[#3B82F6]/50 font-mono text-[10.5px] font-semibold text-[#93C5FD] uppercase tracking-[0.16em] rounded-sm">
              <span>Aerospace Opportunities &amp; Collaborations</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[48px] font-black tracking-[-0.035em] text-[#F8FAFC] leading-[1.0] uppercase">
              Ready to build flight hardware &amp; GNC systems.
            </h2>

            <div className="h-[3px] w-32 mach-rule rounded-full" />

            <p className="text-sm sm:text-[15.5px] text-[#E2E8F0] leading-relaxed max-w-xl">
              Thank you for reviewing this 10-page engineering portfolio. Whether tackling CubeSat
              subsystems, embedded flight software, thermal modeling, or autonomous control, I am
              ready to step in and deliver disciplined, verified engineering work.
            </p>

            <div className="folio-grid-3 gap-3 pt-1 font-mono text-[11px]">
              <div className="p-3.5 border border-white/15 bg-[#0C1222]/85 backdrop-blur-sm rounded-sm">
                <div className="text-[#FFD28E] font-bold uppercase tracking-wider text-[9.5px]">
                  Availability
                </div>
                <div className="text-[#F1F5F9] mt-1">Immediate, seasonal &amp; upcoming cycles</div>
              </div>
              <div className="p-3.5 border border-white/15 bg-[#0C1222]/85 backdrop-blur-sm rounded-sm">
                <div className="text-[#60A5FA] font-bold uppercase tracking-wider text-[9.5px]">
                  Mobility
                </div>
                <div className="text-[#F1F5F9] mt-1">Relocation, on-site, or remote roles</div>
              </div>
              <div className="p-3.5 border border-white/15 bg-[#0C1222]/85 backdrop-blur-sm rounded-sm">
                <div className="text-[#FFD28E] font-bold uppercase tracking-wider text-[9.5px]">
                  Verification
                </div>
                <div className="text-[#F1F5F9] mt-1">All repos, data &amp; papers open</div>
              </div>
            </div>
          </div>

          <div className="bg-[#0C1222]/90 backdrop-blur-md border border-[#1E2C4A] p-6 space-y-4 rounded-sm shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
            <div className="h-[2px] w-full mach-rule -mt-6 mb-4" />
            <div className="border-b border-[#1E2C4A] pb-3 flex items-center justify-between font-mono text-xs">
              <span className="font-bold uppercase tracking-[0.14em] text-[#F1F5F9]">
                Contact Details
              </span>
              <span className="text-[#FFD28E] font-semibold">ANKARA / TBILISI</span>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center justify-between p-3 bg-[#2563EB] text-white font-semibold hover:bg-[#FF8C24] hover:text-[#03050B] transition-colors rounded-sm"
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Mail className="w-4 h-4 shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 bg-[#080E1C] border border-[#1E2C4A] text-[#F1F5F9] hover:border-[#60A5FA] transition-colors rounded-sm"
              >
                <span className="flex items-center gap-2.5">
                  <GitBranch className="w-4 h-4 text-[#60A5FA]" />
                  <span>{PROFILE.githubHandle}</span>
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 bg-[#080E1C] border border-[#1E2C4A] text-[#F1F5F9] hover:border-[#FF8C24] transition-colors rounded-sm"
              >
                <span className="flex items-center gap-2.5 truncate">
                  <ExternalLink className="w-4 h-4 text-[#FF8C24] shrink-0" />
                  <span className="truncate">{PROFILE.linkedinHandle}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>

            <div className="no-print folio-grid-2 gap-2.5 pt-1 font-mono text-[11px]">
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 border border-[#1E2C4A] bg-[#080E1C] text-[#E2E8F0] font-semibold uppercase hover:border-[#60A5FA] cursor-pointer transition-colors rounded-sm"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#FFD28E]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'COPIED' : 'COPY EMAIL'}</span>
              </button>

              <button
                type="button"
                onClick={onPrintPdf}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#FF8C24] text-[#03050B] font-bold uppercase hover:bg-[#FFD28E] cursor-pointer transition-colors rounded-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>EXPORT PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </FolioShell>
  );
};
