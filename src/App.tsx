import { useState } from 'react';
import { Download, X } from 'lucide-react';
import {
  AboutPage,
  ClosingPage,
  CoverPage,
  ExperiencePage,
  LearningPage,
  MetuCubePage,
  SkillsPage,
} from './components/FolioPages';
import { ProjectFourBoxPage } from './components/ProjectFourBoxPage';
import {
  PROJECT_ADCS,
  PROJECT_MIT_TOT,
  PROJECT_SHROUDX,
} from './data/portfolioData';
import type { LightboxAsset } from './types';

const PAGE_NAV = [
  { num: '01', label: 'Cover' },
  { num: '02', label: 'About' },
  { num: '03', label: 'Skills' },
  { num: '04', label: 'Experience' },
  { num: '05', label: 'ADCS' },
  { num: '06', label: 'ShroudX' },
  { num: '07', label: 'MIT ToT' },
  { num: '08', label: 'METUCube' },
  { num: '09', label: 'Service' },
  { num: '10', label: 'Contact' },
];

export function App() {
  const [lightboxAsset, setLightboxAsset] = useState<LightboxAsset | null>(null);

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#03050B] text-[#F1F5F9]">
      {/* Sticky Atmospheric Toolbar with chromatic dispersion rule */}
      <nav
        aria-label="Portfolio page navigation"
        className="no-print sticky top-0 z-40 bg-[#040711]/92 backdrop-blur-md"
      >
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 h-13 flex items-center justify-between gap-3">
          <a
            href="#page-01"
            className="font-display text-sm font-black tracking-tight uppercase text-[#F1F5F9] hover:text-[#60A5FA] transition-colors shrink-0 flex items-center gap-2"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-[#FF8C24] shadow-[0_0_8px_#FF8C24]" />
            <span>LUKA BUACHIDZE</span>
            <span className="font-mono text-[10px] font-medium text-[#64748B] hidden sm:inline">
              01—10
            </span>
          </a>

          <div className="flex items-center gap-0.5 overflow-x-auto py-1 font-mono text-[10.5px]">
            {PAGE_NAV.map((item) => (
              <a
                key={item.num}
                href={`#page-${item.num}`}
                className="px-2 py-1 text-[#CBD5E1] hover:text-white hover:bg-[#111A30] rounded-sm whitespace-nowrap transition-colors tracking-wide"
              >
                <span className="text-[#60A5FA] font-semibold mr-1">{item.num}</span>
                <span className="hidden md:inline">{item.label}</span>
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={handlePrintPdf}
            title="Opens print dialog — choose 'Save as PDF' with Background graphics enabled (16:9 Landscape)"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#2563EB] hover:bg-[#FF8C24] text-white hover:text-[#03050B] rounded-sm font-mono text-[10.5px] font-bold tracking-wider uppercase transition-colors cursor-pointer shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">EXPORT PDF</span>
            <span className="sm:hidden">PDF</span>
          </button>
        </div>
        <div className="h-[2px] w-full mach-rule-subtle" />
      </nav>

      {/* 10-Page Mach Horizon Portfolio Stack */}
      <main className="print-stack max-w-[1328px] mx-auto px-3 sm:px-6 py-5 sm:py-7 flex flex-col gap-5 sm:gap-7">
        <CoverPage />
        <AboutPage />
        <SkillsPage />
        <ExperiencePage />
        <ProjectFourBoxPage
          project={PROJECT_ADCS}
          enableInteractiveAdcs
          onInspectMedia={setLightboxAsset}
        />
        <ProjectFourBoxPage
          project={PROJECT_SHROUDX}
          onInspectMedia={setLightboxAsset}
        />
        <ProjectFourBoxPage
          project={PROJECT_MIT_TOT}
          onInspectMedia={setLightboxAsset}
        />
        <MetuCubePage onInspectMedia={setLightboxAsset} />
        <LearningPage />
        <ClosingPage onPrintPdf={handlePrintPdf} />
      </main>

      {/* Smooth Dark Lightbox Modal */}
      {lightboxAsset && (
        <div
          className="no-print fixed inset-0 z-50 bg-[#03050B]/92 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxAsset(null)}
        >
          <div
            className="max-w-5xl w-full bg-[#0C1222] border border-[#1E2C4A] shadow-[0_32px_96px_rgba(0,0,0,0.85)] overflow-hidden rounded-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-[2px] w-full mach-rule" />
            <div className="px-5 py-3 bg-[#060A14] text-[#F1F5F9] flex items-center justify-between gap-4 border-b border-[#1E2C4A]">
              <div className="min-w-0">
                <div className="font-display text-sm sm:text-base font-bold tracking-tight truncate">
                  {lightboxAsset.title}
                </div>
                <div className="font-mono text-[11px] text-[#8A9BB8] mt-0.5">
                  {lightboxAsset.caption}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightboxAsset(null)}
                className="p-1.5 bg-[#111A30] border border-[#1E2C4A] text-[#F1F5F9] hover:bg-[#FF8C24] hover:text-[#03050B] hover:border-[#FF8C24] cursor-pointer shrink-0 transition-colors rounded-sm"
                aria-label="Close lightbox"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-[#03050B] flex items-center justify-center">
              <img
                src={lightboxAsset.src}
                alt={lightboxAsset.title}
                className="w-full h-auto max-h-[78vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
