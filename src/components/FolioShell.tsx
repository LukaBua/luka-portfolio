import React from 'react';

interface FolioShellProps {
  pageNumber: string;
  sectionLabel: string;
  title?: string;
  subtitle?: string;
  variant?: 'default' | 'art';
  children: React.ReactNode;
}

/** Smooth dark stratospheric 16:9 spread frame with chromatic dispersion header accent. */
export const FolioShell: React.FC<FolioShellProps> = ({
  pageNumber,
  sectionLabel,
  title,
  subtitle,
  variant = 'default',
  children,
}) => {
  const isArt = variant === 'art';

  return (
    <section
      id={`page-${pageNumber}`}
      className={`folio-page scroll-mt-14 shadow-[0_24px_70px_rgba(0,0,0,0.65)] flex flex-col justify-between border border-[#1E2C4A]/90 ${
        isArt ? 'bg-[#03050B] text-[#F1F5F9]' : 'bg-mach-page text-[#F1F5F9]'
      }`}
    >
      {/* Top Chromatic Dispersion Accent Line */}
      {!isArt && <div className="h-[2px] w-full mach-rule shrink-0" />}

      {/* Compact, Crisp Editorial Header */}
      {pageNumber !== '01' && (
        <header
          className={`px-6 lg:px-7 py-2.5 border-b flex items-center justify-between gap-4 shrink-0 ${
            isArt
              ? 'border-white/15 bg-[#03050B]/55 backdrop-blur-sm relative z-10'
              : 'border-[#1E2C4A] bg-[#080D1B]/80'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase px-2 py-0.5 bg-[#2563EB]/20 border border-[#3B82F6]/45 text-[#93C5FD] shrink-0">
              {sectionLabel}
            </span>
            {title && (
              <h2 className="font-display text-base sm:text-lg lg:text-[21px] font-extrabold tracking-[-0.025em] leading-none text-[#F1F5F9] truncate">
                {title}
              </h2>
            )}
          </div>

          <div className="flex items-center gap-3 font-mono text-[10px] sm:text-[11px] shrink-0">
            {subtitle && (
              <span className="hidden xl:inline text-[#8A9BB8] truncate max-w-[360px]">
                {subtitle}
              </span>
            )}
            <span className="font-bold px-2 py-0.5 bg-[#0C1222] border border-[#FF8C24]/50 text-[#FFD28E] tracking-wider">
              {pageNumber} / 10
            </span>
          </div>
        </header>
      )}

      {/* Main Spread Canvas — tight clean padding so zero wasted border space */}
      <div
        className={`flex-1 min-h-0 flex flex-col ${
          pageNumber === '01' ? '' : isArt ? 'relative z-10 px-6 lg:px-10 py-4' : 'px-5 lg:px-7 py-3'
        }`}
      >
        {children}
      </div>

      {/* Slim Running Footer */}
      {pageNumber !== '01' && (
        <footer
          className={`px-6 lg:px-7 py-1.5 border-t flex items-center justify-between font-mono text-[9.5px] tracking-[0.08em] uppercase shrink-0 ${
            isArt
              ? 'border-white/15 text-[#94A3B8] bg-[#03050B]/55 backdrop-blur-sm relative z-10'
              : 'border-[#1E2C4A] text-[#64748B] bg-[#050912]'
          }`}
        >
          <span>Luka Buachidze · METU Aerospace Engineering</span>
          <span className="text-[#94A3B8]">Folio {pageNumber} / 10</span>
        </footer>
      )}
    </section>
  );
};
