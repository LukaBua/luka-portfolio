import React, { useState } from 'react';
import { AlertTriangle, ArrowUpRight, Box, Eye, GitBranch, Maximize2 } from 'lucide-react';
import type { LightboxAsset, ProjectPageData } from '../types';
import { FolioShell } from './FolioShell';
import { OrbitalGimbal } from './OrbitalGimbal';
import { TelemetryPlot } from './TelemetryPlot';

interface ProjectFourBoxPageProps {
  project: ProjectPageData;
  enableInteractiveAdcs?: boolean;
  onInspectMedia: (asset: LightboxAsset) => void;
}

const BOX_STYLES = [
  {
    key: 'problem' as const,
    label: '01 // PROBLEM',
    dotColor: '#60A5FA',
    headerText: '#93C5FD',
    borderTop: '#2563EB',
  },
  {
    key: 'approach' as const,
    label: '02 // APPROACH',
    dotColor: '#3B82F6',
    headerText: '#BFDBFE',
    borderTop: '#3B82F6',
  },
  {
    key: 'result' as const,
    label: '03 // RESULT',
    dotColor: '#FF8C24',
    headerText: '#FFD28E',
    borderTop: '#FF8C24',
  },
  {
    key: 'learnt' as const,
    label: '04 // LEARNT',
    dotColor: '#94A3B8',
    headerText: '#CBD5E1',
    borderTop: '#64748B',
  },
];

/** Calm, dense dark-obsidian 4-box engineering case-study spread with zero dead whitespace. */
export const ProjectFourBoxPage: React.FC<ProjectFourBoxPageProps> = ({
  project,
  enableInteractiveAdcs = false,
  onInspectMedia,
}) => {
  const [interactiveMode, setInteractiveMode] = useState(false);
  const twoMediaStack = project.media.length === 2;

  return (
    <FolioShell
      pageNumber={project.pageNumber}
      sectionLabel={project.sectionCode}
      title={project.title}
      subtitle={`${project.roleLabel} · ${project.date}`}
    >
      <div className="flex-1 min-h-0 flex flex-col gap-2.5">
        {/* Metrics Bar + Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            {project.metricsStrip.map((m) => (
              <div
                key={m.label}
                className="px-3 py-1 bg-[#0C1222] border border-[#1E2C4A] border-t-2 border-t-[#3B82F6] flex items-baseline gap-2 rounded-sm"
              >
                <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#8A9BB8]">
                  {m.label}
                </span>
                <span className="font-display font-extrabold text-[13px] text-[#F1F5F9]">
                  {m.value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0C1222] border border-[#3B82F6]/50 text-[#93C5FD] hover:bg-[#2563EB] hover:text-white font-mono text-[10px] font-semibold transition-colors rounded-sm"
              >
                <GitBranch className="w-3 h-3" />
                <span>{project.repoLabel}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}

            {enableInteractiveAdcs && (
              <button
                type="button"
                onClick={() => setInteractiveMode((prev) => !prev)}
                className={`no-print inline-flex items-center gap-1.5 px-3 py-1.5 border font-mono text-[10px] font-bold uppercase cursor-pointer transition-colors rounded-sm ${
                  interactiveMode
                    ? 'bg-[#FF8C24] text-[#03050B] border-[#FF8C24]'
                    : 'bg-[#2563EB]/20 text-[#93C5FD] border-[#3B82F6]/55 hover:bg-[#2563EB] hover:text-white'
                }`}
              >
                {interactiveMode ? <Eye className="w-3 h-3" /> : <Box className="w-3 h-3" />}
                <span>{interactiveMode ? 'Static Figures' : 'Live 3D Gimbal & Plot'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Main 5.7 / 6.3 Spread */}
        <div className="flex-1 min-h-0 folio-grid-project gap-3">
          {/* Left: 4 Readable Engineering Boxes + Optional Post-Mortem */}
          <div className="flex flex-col gap-2.5 min-h-0">
            <div className="folio-grid-2 gap-2.5 flex-1 min-h-0">
              {BOX_STYLES.map((style) => {
                const box = project.boxes[style.key];
                return (
                  <article
                    key={style.key}
                    className="flex flex-col border border-[#1E2C4A] bg-[#0C1222] overflow-hidden min-h-0 rounded-sm"
                    style={{ borderTopWidth: '2px', borderTopColor: style.borderTop }}
                  >
                    <div
                      className="px-3 py-1.5 bg-[#111A30] border-b border-[#1E2C4A] font-mono text-[9.5px] font-bold tracking-[0.14em] uppercase shrink-0"
                      style={{ color: style.headerText }}
                    >
                      {style.label}
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-center gap-2.5 text-[12px] leading-relaxed">
                      <div className="font-display text-[14px] font-bold text-[#F1F5F9] leading-snug">
                        {box.headline}
                      </div>
                      <ul className="space-y-2 text-[#CBD5E1]">
                        {box.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <span
                              className="font-mono font-bold mt-[1px] shrink-0"
                              style={{ color: style.dotColor }}
                            >
                              ›
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>

            {project.lostMarks && (
              <div className="border border-[#FF8C24]/55 bg-[#140F0B] overflow-hidden shrink-0 rounded-sm">
                <div className="px-3 py-1.5 bg-[#FF6B2B]/20 border-b border-[#FF8C24]/35 text-[#FFD28E] font-mono text-[9.5px] font-bold tracking-[0.12em] uppercase flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-[#FF8C24]" />
                  <span>{project.lostMarks.title}</span>
                </div>
                <div className="px-3.5 py-2.5 folio-grid-lostmarks gap-3 text-[10.5px] leading-snug">
                  {project.lostMarks.points.map((pt, idx) => (
                    <div key={pt} className="flex items-start gap-1.5">
                      <span className="font-mono font-bold text-[#FF8C24] shrink-0">
                        0{idx + 1}.
                      </span>
                      <span className="text-[#E2E8F0]">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Figures / Photos OR Interactive 3D Gimbal + Plot */}
          <div className="flex flex-col gap-2 min-h-0">
            {enableInteractiveAdcs && interactiveMode ? (
              <div className="no-print flex-1 flex flex-col gap-2.5 min-h-0 justify-center">
                <OrbitalGimbal compact />
                <TelemetryPlot />
              </div>
            ) : (
              <div
                className={`flex-1 min-h-0 gap-2.5 ${
                  twoMediaStack ? 'flex flex-col' : 'folio-grid-2'
                }`}
              >
                {project.media.map((item, idx) => {
                  const isLead = !twoMediaStack && idx === 0;
                  const isCover = item.fit === 'cover';
                  const isLight = item.surface === 'light';
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        onInspectMedia({
                          title: item.title,
                          caption: item.caption,
                          src: item.src,
                        })
                      }
                      className={`group text-left border border-[#1E2C4A] overflow-hidden flex flex-col cursor-zoom-in transition-colors hover:border-[#FF8C24] min-h-0 rounded-sm ${
                        twoMediaStack ? 'flex-1' : isLead ? 'md:col-span-2 folio-span-2' : ''
                      } bg-[#0C1222]`}
                    >
                      <div className="px-3 py-1.5 bg-[#111A30] border-b border-[#1E2C4A] flex items-center justify-between gap-2 font-mono text-[9.5px] text-[#F1F5F9] shrink-0">
                        <span className="truncate font-semibold">{item.title}</span>
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#2563EB]/25 border border-[#3B82F6]/45 text-[#93C5FD] font-bold shrink-0 rounded-sm text-[8.5px]">
                          <span>{item.badge}</span>
                          <Maximize2 className="w-2.5 h-2.5 no-print" />
                        </span>
                      </div>
                      <div
                        className={`relative flex-1 min-h-0 flex items-center justify-center overflow-hidden ${
                          isLight ? 'bg-[#E9EEF5] p-1.5' : isCover ? 'bg-[#03050B] p-0' : 'bg-[#03050B] p-1'
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={item.title}
                          loading="lazy"
                          className={`w-full h-full ${
                            isCover ? 'object-cover' : 'object-contain'
                          }`}
                        />
                      </div>
                      <div className="px-3 py-1 bg-[#090F1E] text-[#94A3B8] font-mono text-[9.5px] leading-tight border-t border-[#1E2C4A] truncate shrink-0">
                        {item.caption}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </FolioShell>
  );
};
