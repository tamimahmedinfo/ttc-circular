import React, { useId } from 'react';
import {
  getFontClass,
  getTemplateById,
  TemplateDefinition,
} from '../../data/templates';
import { CircularLogoRenderer, QrCodeGraphic } from '../CircularLogos';
import {
  getFieldScale,
  PageBorderOverlay,
  PrincipalSignatureImage,
  SelectableBlock,
  shouldShowField,
  TextWithHighlightedUrls,
  WatermarkOverlay,
} from '../CircularCanvasHelpers';
import {
  AdmissionStamp,
  DocumentCheckboxBullet,
  RedPointingHand,
  TemplateRenderProps,
} from './TemplateBmet';

export function BackgroundArtwork({ tpl }: { tpl: TemplateDefinition }) {
  const uid = useId().replace(/:/g, '');
  const { bgPattern, palette } = tpl;

  return (
    <svg
      viewBox="0 0 794 1123"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      <rect width="794" height="1123" fill={palette.canvas} />

      {bgPattern === 'fine-border-paper' && (
        <>
          <circle cx="397" cy="560" r="245" fill={palette.primary} opacity="0.03" />
          <circle cx="397" cy="560" r="195" fill="none" stroke={palette.secondary} strokeWidth="1" opacity="0.14" strokeDasharray="6 4" />
        </>
      )}

      {bgPattern === 'diagonal-shards' && (
        <>
          <polygon points="0,780 280,1123 0,1123" fill={palette.primary} opacity="0.06" />
          <polygon points="794,650 794,1123 510,1123" fill={palette.secondary} opacity="0.08" />
          <polygon points="620,1123 794,940 794,1123" fill={palette.primary} opacity="0.08" />
        </>
      )}

      {bgPattern === 'blueprint-grid' && (
        <>
          <defs>
            <pattern id={`bpGrid_${uid}`} width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke={palette.secondary} strokeWidth="0.6" opacity="0.18" />
            </pattern>
          </defs>
          <rect width="794" height="1123" fill={`url(#bpGrid_${uid})`} />
          <rect x="0" y="0" width="16" height="1123" fill={palette.primary} />
          <rect x="16" y="0" width="4" height="1123" fill={palette.secondary} />
        </>
      )}

      {bgPattern === 'fluid-curves' && (
        <>
          <path d="M 0 850 Q 260 770 540 870 T 794 820 L 794 1123 L 0 1123 Z" fill={palette.secondary} opacity="0.08" />
          <path d="M 0 940 Q 320 880 794 970 L 794 1123 L 0 1123 Z" fill={palette.primary} opacity="0.08" />
        </>
      )}

      {bgPattern === 'parchment-filigree' && (
        <>
          <rect x="0" y="0" width="794" height="1123" fill={palette.secondary} opacity="0.03" />
          <path d="M 0 1000 Q 397 920 794 1000 L 794 1123 L 0 1123 Z" fill={palette.primary} opacity="0.06" />
        </>
      )}

      {bgPattern === 'clean-ivory' && (
        <>
          <rect x="0" y="0" width="794" height="10" fill={palette.secondary} />
          <rect x="0" y="1095" width="794" height="28" fill={palette.primary} opacity="0.06" />
        </>
      )}

      {bgPattern === 'hex-mesh' && (
        <g stroke={palette.primary} strokeWidth="1" fill="none" opacity="0.1">
          <polygon points="730,190 760,208 760,242 730,260 700,242 700,208" />
          <polygon points="670,225 700,243 700,277 670,295 640,277 640,243" />
          <polygon points="60,920 90,938 90,972 60,990 30,972 30,938" />
          <polygon points="120,955 150,973 150,1007 120,1025 90,1007 90,973" />
        </g>
      )}

      {bgPattern === 'minimal-dots' && (
        <>
          <defs>
            <pattern id={`dotGrid_${uid}`} width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill={palette.primary} opacity="0.12" />
            </pattern>
          </defs>
          <rect x="0" y="180" width="794" height="943" fill={`url(#dotGrid_${uid})`} />
        </>
      )}

      {bgPattern === 'tech-nodes' && (
        <g stroke={palette.secondary} strokeWidth="1.2" opacity="0.14" fill="none">
          <path d="M 0 280 L 65 280 L 95 310 L 95 380" />
          <circle cx="95" cy="380" r="4" fill={palette.secondary} />
          <path d="M 794 760 L 720 760 L 685 795 L 685 880" />
          <circle cx="685" cy="880" r="4" fill={palette.primary} />
        </g>
      )}

      {bgPattern === 'slate-hatch' && (
        <>
          <rect x="0" y="0" width="8" height="1123" fill={palette.secondary} />
          <polygon points="0,980 794,900 794,1123 0,1123" fill={palette.primary} opacity="0.06" />
        </>
      )}

      {bgPattern === 'seafoam-wash' && (
        <>
          <circle cx="740" cy="180" r="170" fill={palette.secondary} opacity="0.07" />
          <circle cx="60" cy="960" r="210" fill={palette.primary} opacity="0.06" />
        </>
      )}

      {bgPattern === 'sun-rays' && (
        <g opacity="0.07" fill={palette.secondary}>
          <polygon points="397,110 0,320 0,240" />
          <polygon points="397,110 794,320 794,240" />
          <polygon points="397,110 180,1123 260,1123" />
          <polygon points="397,110 530,1123 610,1123" />
        </g>
      )}

      {bgPattern === 'warm-linen' && (
        <>
          <rect x="0" y="0" width="794" height="1123" fill={palette.secondary} opacity="0.025" />
          <line x1="28" y1="185" x2="766" y2="185" stroke={palette.secondary} strokeWidth="1" opacity="0.35" />
        </>
      )}

      {bgPattern === 'mint-horizon' && (
        <>
          <path d="M 0 880 Q 397 820 794 880 L 794 1123 L 0 1123 Z" fill={palette.primary} opacity="0.06" />
          <circle cx="715" cy="90" r="65" fill={palette.accent} opacity="0.08" />
        </>
      )}
    </svg>
  );
}

export function HeaderSection({
  tpl,
  data,
}: {
  tpl: TemplateDefinition;
  data: TemplateRenderProps['data'];
}) {
  const { headerStyle, palette } = tpl;
  const showLogos = shouldShowField(data, 'logos');
  const showGovt = shouldShowField(data, 'govtTitle');
  const showOffice = shouldShowField(data, 'officeTitle');
  const showLoc = shouldShowField(data, 'location');

  if (headerStyle === 'gazette-crest') {
    return (
      <div className="relative w-full shrink-0 px-8 pt-5 pb-3">
        <div className="w-full h-1.5 mb-3 rounded-full" style={{ backgroundColor: palette.secondary }} />
        <div className="flex items-center justify-between gap-4 pb-3" style={{ borderBottom: `2px solid ${palette.primary}` }}>
          {showLogos && <CircularLogoRenderer config={data.leftLogo} sizeClass="w-[70px] h-[70px]" />}
          <div className="flex-1 text-center">
            {showGovt && <p className="text-[14px] font-bold" style={{ color: palette.headerSubtext }}>{data.govtTitle}</p>}
            {showOffice && <p className="text-[13px] font-semibold" style={{ color: palette.primary }}>{data.officeTitle}</p>}
            <h1 className="text-[28px] font-extrabold leading-tight mt-0.5" style={{ color: palette.headerText }}>
              {data.instituteName}
            </h1>
            {showLoc && <p className="text-[15.5px] font-bold" style={{ color: palette.secondary }}>{data.instituteLocation}</p>}
          </div>
          {showLogos && <CircularLogoRenderer config={data.centerLogo} sizeClass="w-[62px] h-[62px]" />}
        </div>
      </div>
    );
  }

  if (headerStyle === 'blueprint-spine') {
    return (
      <div className="relative w-full shrink-0 pl-9 pr-7 pt-5 pb-3">
        <div
          className="p-3.5 bg-white/90 flex items-center justify-between gap-4"
          style={{
            border: `1.5px solid ${palette.primary}`,
            borderTop: `5px solid ${palette.primary}`,
          }}
        >
          {showLogos && <CircularLogoRenderer config={data.leftLogo} sizeClass="w-[66px] h-[66px]" />}
          <div className="flex-1 text-center">
            {showGovt && <p className="text-[13.5px] font-bold" style={{ color: palette.secondary }}>{data.govtTitle}</p>}
            {showOffice && <p className="text-[12.5px] font-medium text-slate-600">{data.officeTitle}</p>}
            <h1 className="text-[26px] font-extrabold leading-tight mt-0.5" style={{ color: palette.headerText }}>
              {data.instituteName}
            </h1>
            {showLoc && <p className="text-[15px] font-bold" style={{ color: palette.primary }}>{data.instituteLocation}</p>}
          </div>
          {showLogos && <CircularLogoRenderer config={data.rightLogo} sizeClass="w-[62px] h-[62px]" />}
        </div>
      </div>
    );
  }

  if (headerStyle === 'minimal-top-bar') {
    return (
      <div className="relative w-full shrink-0">
        <div className="w-full h-2.5" style={{ backgroundColor: palette.primary }} />
        <div className="px-8 pt-4 pb-3 flex items-center justify-between gap-4 border-b border-slate-300">
          {showLogos && <CircularLogoRenderer config={data.leftLogo} sizeClass="w-[64px] h-[64px]" />}
          <div className="flex-1 text-center">
            {showGovt && <p className="text-[13.5px] font-semibold" style={{ color: palette.headerSubtext }}>{data.govtTitle}</p>}
            {showOffice && <p className="text-[12.5px] text-slate-600">{data.officeTitle}</p>}
            <h1 className="text-[27px] font-extrabold leading-tight mt-0.5" style={{ color: palette.headerText }}>
              {data.instituteName}
            </h1>
            {showLoc && <p className="text-[15px] font-bold" style={{ color: palette.secondary }}>{data.instituteLocation}</p>}
          </div>
          {showLogos && <CircularLogoRenderer config={data.rightLogo} sizeClass="w-[60px] h-[60px]" />}
        </div>
      </div>
    );
  }

  if (headerStyle === 'diagonal-split') {
    return (
      <div className="relative w-full shrink-0 overflow-hidden" style={{ height: '164px' }}>
        <svg viewBox="0 0 794 164" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <polygon points="0,0 794,0 794,126 0,158" fill={palette.primary} />
          <polygon points="0,148 794,116 794,132 0,162" fill={palette.secondary} />
        </svg>
        <div className="relative z-10 h-full px-7 flex items-center justify-between gap-4 pb-3">
          {showLogos && <CircularLogoRenderer config={data.leftLogo} sizeClass="w-[74px] h-[74px]" />}
          <div className="flex-1 text-center">
            {showGovt && <p className="text-[14px] font-semibold" style={{ color: palette.headerSubtext }}>{data.govtTitle}</p>}
            {showOffice && <p className="text-[13px]" style={{ color: palette.headerSubtext }}>{data.officeTitle}</p>}
            <h1 className="text-[28px] font-extrabold leading-tight mt-0.5" style={{ color: palette.headerText }}>
              {data.instituteName}
            </h1>
            {showLoc && <p className="text-[16px] font-bold" style={{ color: palette.headerSubtext }}>{data.instituteLocation}</p>}
          </div>
          {showLogos && <CircularLogoRenderer config={data.rightLogo} sizeClass="w-[68px] h-[68px]" />}
        </div>
      </div>
    );
  }

  if (headerStyle === 'layered-wave') {
    return (
      <div className="relative w-full shrink-0 overflow-hidden" style={{ height: '174px' }}>
        <svg viewBox="0 0 794 174" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <path d="M 0 0 L 794 0 L 794 148 Q 560 174 397 148 T 0 156 Z" fill={palette.secondary} />
          <path d="M 0 0 L 794 0 L 794 134 Q 560 162 397 136 T 0 144 Z" fill={palette.primary} />
        </svg>
        <div className="relative z-10 h-full px-7 flex items-center justify-between gap-4 pb-5">
          {showLogos && <CircularLogoRenderer config={data.leftLogo} sizeClass="w-[72px] h-[72px]" />}
          <div className="flex-1 text-center">
            {showGovt && <p className="text-[14px] font-semibold" style={{ color: palette.headerSubtext }}>{data.govtTitle}</p>}
            {showOffice && <p className="text-[13px]" style={{ color: palette.headerSubtext }}>{data.officeTitle}</p>}
            <h1 className="text-[28px] font-extrabold leading-tight mt-0.5" style={{ color: palette.headerText }}>
              {data.instituteName}
            </h1>
            {showLoc && <p className="text-[16px] font-bold" style={{ color: palette.headerSubtext }}>{data.instituteLocation}</p>}
          </div>
          {showLogos && <CircularLogoRenderer config={data.centerLogo} sizeClass="w-[64px] h-[64px]" />}
        </div>
      </div>
    );
  }

  if (headerStyle === 'heritage-arch') {
    return (
      <div className="relative w-full shrink-0 overflow-hidden" style={{ height: '172px' }}>
        <svg viewBox="0 0 794 172" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <rect width="794" height="156" fill={palette.primary} />
          <path d="M 0 156 Q 198 135 397 166 Q 596 135 794 156 L 794 166 Q 596 146 397 172 Q 198 146 0 166 Z" fill={palette.secondary} />
        </svg>
        <div className="relative z-10 h-full px-8 flex items-center justify-between gap-4 pb-3">
          {showLogos && <CircularLogoRenderer config={data.leftLogo} sizeClass="w-[72px] h-[72px]" />}
          <div className="flex-1 text-center">
            {showGovt && <p className="text-[14px] font-semibold" style={{ color: palette.headerSubtext }}>{data.govtTitle}</p>}
            {showOffice && <p className="text-[13px]" style={{ color: palette.headerSubtext }}>{data.officeTitle}</p>}
            <h1 className="text-[28px] font-extrabold leading-tight mt-0.5" style={{ color: palette.headerText }}>
              {data.instituteName}
            </h1>
            {showLoc && <p className="text-[16px] font-bold" style={{ color: palette.headerSubtext }}>{data.instituteLocation}</p>}
          </div>
          {showLogos && <CircularLogoRenderer config={data.rightLogo} sizeClass="w-[68px] h-[68px]" />}
        </div>
      </div>
    );
  }

  if (headerStyle === 'cobalt-asymmetric') {
    return (
      <div className="relative w-full shrink-0 px-7 pt-5 pb-3">
        <div
          className="w-full p-4 flex items-center justify-between gap-4 text-white"
          style={{
            backgroundColor: palette.primary,
            borderRadius: `${data.borderConfig.sectionRadius}px`,
            borderBottom: `5px solid ${palette.secondary}`,
          }}
        >
          <div className="flex-1 text-left">
            {showGovt && <p className="text-[13px] font-medium" style={{ color: palette.headerSubtext }}>{data.govtTitle} · {showOffice ? data.officeTitle : ''}</p>}
            <h1 className="text-[26px] font-extrabold leading-tight mt-0.5" style={{ color: palette.headerText }}>
              {data.instituteName}
            </h1>
            {showLoc && <p className="text-[15px] font-semibold mt-0.5" style={{ color: palette.headerSubtext }}>{data.instituteLocation}</p>}
          </div>
          {showLogos && (
            <div className="flex items-center gap-2 bg-white/95 px-3 py-2 rounded-md shrink-0">
              <CircularLogoRenderer config={data.leftLogo} sizeClass="w-[54px] h-[54px]" />
              <CircularLogoRenderer config={data.centerLogo} sizeClass="w-[50px] h-[50px]" />
            </div>
          )}
        </div>
      </div>
    );
  }

  if (headerStyle === 'monochrome-double') {
    return (
      <div className="relative w-full shrink-0 px-8 pt-5 pb-3">
        <div className="border-b-4 border-double border-slate-900 pb-3 flex items-center justify-between gap-4">
          {showLogos && <CircularLogoRenderer config={data.leftLogo} sizeClass="w-[68px] h-[68px]" />}
          <div className="flex-1 text-center">
            {showGovt && <p className="text-[14px] font-bold text-slate-800">{data.govtTitle}</p>}
            {showOffice && <p className="text-[13px] font-semibold text-slate-700">{data.officeTitle}</p>}
            <h1 className="text-[28px] font-extrabold text-slate-900 leading-tight mt-0.5">{data.instituteName}</h1>
            {showLoc && <p className="text-[16px] font-bold text-slate-800">{data.instituteLocation}</p>}
          </div>
          {showLogos && <CircularLogoRenderer config={data.rightLogo} sizeClass="w-[64px] h-[64px]" />}
        </div>
      </div>
    );
  }

  if (headerStyle === 'sunburst-poster') {
    return (
      <div className="relative w-full shrink-0 overflow-hidden" style={{ height: '166px', backgroundColor: palette.primary }}>
        <svg viewBox="0 0 794 166" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <circle cx="397" cy="20" r="240" fill={palette.secondary} opacity="0.22" />
          <rect x="0" y="156" width="794" height="10" fill={palette.secondary} />
        </svg>
        <div className="relative z-10 h-full px-7 flex items-center justify-between gap-4">
          {showLogos && <CircularLogoRenderer config={data.leftLogo} sizeClass="w-[74px] h-[74px]" />}
          <div className="flex-1 text-center">
            {showGovt && <p className="text-[14px] font-semibold" style={{ color: palette.headerSubtext }}>{data.govtTitle}</p>}
            {showOffice && <p className="text-[13px]" style={{ color: palette.headerSubtext }}>{data.officeTitle}</p>}
            <h1 className="text-[28px] font-extrabold leading-tight mt-0.5" style={{ color: palette.headerText }}>
              {data.instituteName}
            </h1>
            {showLoc && <p className="text-[16px] font-bold" style={{ color: palette.headerSubtext }}>{data.instituteLocation}</p>}
          </div>
          {showLogos && <CircularLogoRenderer config={data.rightLogo} sizeClass="w-[68px] h-[68px]" />}
        </div>
      </div>
    );
  }

  if (headerStyle === 'exec-band') {
    return (
      <div className="relative w-full shrink-0 px-7 pt-4 pb-3" style={{ backgroundColor: palette.primary }}>
        <div className="border-t-2 border-b-2 py-3 flex items-center justify-between gap-4" style={{ borderColor: palette.secondary }}>
          {showLogos && (
            <div className="bg-white p-1 rounded shrink-0">
              <CircularLogoRenderer config={data.leftLogo} sizeClass="w-[60px] h-[60px]" />
            </div>
          )}
          <div className="flex-1 text-center">
            {showGovt && <p className="text-[13.5px] font-semibold" style={{ color: palette.headerSubtext }}>{data.govtTitle}</p>}
            {showOffice && <p className="text-[12.5px]" style={{ color: palette.headerSubtext }}>{data.officeTitle}</p>}
            <h1 className="text-[27px] font-extrabold leading-tight mt-0.5" style={{ color: palette.headerText }}>
              {data.instituteName}
            </h1>
            {showLoc && <p className="text-[15px] font-bold" style={{ color: palette.headerSubtext }}>{data.instituteLocation}</p>}
          </div>
          {showLogos && (
            <div className="bg-white p-1 rounded shrink-0">
              <CircularLogoRenderer config={data.rightLogo} sizeClass="w-[58px] h-[58px]" />
            </div>
          )}
        </div>
      </div>
    );
  }

  if (headerStyle === 'hex-vocational') {
    return (
      <div className="relative w-full shrink-0 overflow-hidden px-7 py-4" style={{ backgroundColor: palette.primary }}>
        <svg viewBox="0 0 794 150" preserveAspectRatio="none" className="absolute inset-0 w-full h-full opacity-15 pointer-events-none">
          <polygon points="40,10 85,35 85,85 40,110 -5,85 -5,35" fill="#ffffff" />
          <polygon points="750,20 795,45 795,95 750,120 705,95 705,45" fill="#ffffff" />
        </svg>
        <div className="relative z-10 flex items-center justify-between gap-4">
          {showLogos && <div className="bg-white p-1.5 rounded-full"><CircularLogoRenderer config={data.leftLogo} sizeClass="w-[60px] h-[60px]" /></div>}
          <div className="flex-1 text-center">
            {showGovt && <p className="text-[14px] font-semibold" style={{ color: palette.headerSubtext }}>{data.govtTitle}</p>}
            {showOffice && <p className="text-[13px]" style={{ color: palette.headerSubtext }}>{data.officeTitle}</p>}
            <h1 className="text-[27px] font-extrabold leading-tight mt-0.5" style={{ color: palette.headerText }}>
              {data.instituteName}
            </h1>
            {showLoc && <p className="text-[15.5px] font-bold mt-0.5" style={{ color: palette.headerSubtext }}>{data.instituteLocation}</p>}
          </div>
          {showLogos && <div className="bg-white p-1.5 rounded-full"><CircularLogoRenderer config={data.rightLogo} sizeClass="w-[58px] h-[58px]" /></div>}
        </div>
      </div>
    );
  }

  if (headerStyle === 'circuit-tech') {
    return (
      <div className="relative w-full shrink-0 overflow-hidden px-7 py-4" style={{ backgroundColor: palette.primary, borderBottom: `4px solid ${palette.secondary}` }}>
        <svg viewBox="0 0 794 150" preserveAspectRatio="none" className="absolute inset-0 w-full h-full opacity-25 pointer-events-none">
          <path d="M 0 30 L 120 30 L 150 60 L 220 60" stroke="#93c5fd" strokeWidth="2" fill="none" />
          <circle cx="220" cy="60" r="4" fill="#93c5fd" />
          <path d="M 794 120 L 660 120 L 630 90 L 560 90" stroke="#93c5fd" strokeWidth="2" fill="none" />
          <circle cx="560" cy="90" r="4" fill="#93c5fd" />
        </svg>
        <div className="relative z-10 flex items-center justify-between gap-4">
          {showLogos && <div className="bg-white/95 p-1.5 rounded-xl"><CircularLogoRenderer config={data.leftLogo} sizeClass="w-[62px] h-[62px]" /></div>}
          <div className="flex-1 text-center">
            {showGovt && <p className="text-[14px] font-semibold" style={{ color: palette.headerSubtext }}>{data.govtTitle}</p>}
            {showOffice && <p className="text-[13px]" style={{ color: palette.headerSubtext }}>{data.officeTitle}</p>}
            <h1 className="text-[27px] font-extrabold leading-tight mt-0.5" style={{ color: palette.headerText }}>
              {data.instituteName}
            </h1>
            {showLoc && <p className="text-[15.5px] font-bold mt-0.5" style={{ color: palette.headerSubtext }}>{data.instituteLocation}</p>}
          </div>
          {showLogos && <div className="bg-white/95 p-1.5 rounded-xl"><CircularLogoRenderer config={data.rightLogo} sizeClass="w-[60px] h-[60px]" /></div>}
        </div>
      </div>
    );
  }

  if (headerStyle === 'industrial-stripe') {
    return (
      <div className="relative w-full shrink-0" style={{ backgroundColor: palette.primary }}>
        <div className="h-2.5 w-full" style={{ background: `repeating-linear-gradient(-45deg, ${palette.secondary}, ${palette.secondary} 10px, ${palette.primary} 10px, ${palette.primary} 20px)` }} />
        <div className="px-7 py-3.5 flex items-center justify-between gap-4">
          {showLogos && <div className="bg-white p-1.5 rounded"><CircularLogoRenderer config={data.leftLogo} sizeClass="w-[62px] h-[62px]" /></div>}
          <div className="flex-1 text-center">
            {showGovt && <p className="text-[14px] font-semibold" style={{ color: palette.headerSubtext }}>{data.govtTitle}</p>}
            {showOffice && <p className="text-[13px]" style={{ color: palette.headerSubtext }}>{data.officeTitle}</p>}
            <h1 className="text-[27px] font-extrabold leading-tight mt-0.5" style={{ color: palette.headerText }}>
              {data.instituteName}
            </h1>
            {showLoc && <p className="text-[15.5px] font-bold mt-0.5" style={{ color: palette.headerSubtext }}>{data.instituteLocation}</p>}
          </div>
          {showLogos && <div className="bg-white p-1.5 rounded"><CircularLogoRenderer config={data.rightLogo} sizeClass="w-[60px] h-[60px]" /></div>}
        </div>
      </div>
    );
  }

  if (headerStyle === 'copper-diplomat') {
    return (
      <div className="relative w-full shrink-0 px-7 py-4" style={{ backgroundColor: palette.primary, borderBottom: `6px solid ${palette.secondary}` }}>
        <div className="flex items-center justify-between gap-4">
          {showLogos && (
            <div className="p-1.5 rounded-md border-2 bg-white" style={{ borderColor: palette.secondary }}>
              <CircularLogoRenderer config={data.leftLogo} sizeClass="w-[60px] h-[60px]" />
            </div>
          )}
          <div className="flex-1 text-center">
            {showGovt && <p className="text-[14px] font-semibold" style={{ color: palette.headerSubtext }}>{data.govtTitle}</p>}
            {showOffice && <p className="text-[13px]" style={{ color: palette.headerSubtext }}>{data.officeTitle}</p>}
            <h1 className="text-[27px] font-extrabold leading-tight mt-0.5" style={{ color: palette.headerText }}>
              {data.instituteName}
            </h1>
            {showLoc && <p className="text-[15.5px] font-bold mt-0.5" style={{ color: palette.headerSubtext }}>{data.instituteLocation}</p>}
          </div>
          {showLogos && (
            <div className="p-1.5 rounded-md border-2 bg-white" style={{ borderColor: palette.secondary }}>
              <CircularLogoRenderer config={data.centerLogo} sizeClass="w-[56px] h-[56px]" />
            </div>
          )}
        </div>
      </div>
    );
  }

  // bd-triband
  return (
    <div
      className="relative w-full shrink-0 px-7 py-4 overflow-hidden"
      style={{
        backgroundColor: palette.primary,
        borderBottom: `5px solid ${palette.secondary}`,
      }}
    >
      <div className="absolute right-14 top-1/2 -translate-y-1/2 w-28 h-28 rounded-full opacity-25 pointer-events-none" style={{ backgroundColor: palette.accent }} />
      <div className="relative z-10 flex items-center justify-between gap-4">
        {showLogos && (
          <div className="bg-white/95 p-1.5 rounded-lg shrink-0 shadow-sm">
            <CircularLogoRenderer config={data.leftLogo} sizeClass="w-[62px] h-[62px]" />
          </div>
        )}
        <div className="flex-1 text-center">
          {showGovt && (
            <p className="text-[14px] font-semibold" style={{ color: palette.headerSubtext }}>
              {data.govtTitle}
            </p>
          )}
          {showOffice && (
            <p className="text-[13px]" style={{ color: palette.headerSubtext }}>
              {data.officeTitle}
            </p>
          )}
          <h1 className="text-[27px] font-extrabold leading-tight mt-0.5" style={{ color: palette.headerText }}>
            {data.instituteName}
          </h1>
          {showLoc && (
            <p className="text-[15.5px] font-bold mt-0.5" style={{ color: palette.headerSubtext }}>
              {data.instituteLocation}
            </p>
          )}
        </div>
        {showLogos && (
          <div className="bg-white/95 p-1.5 rounded-lg shrink-0 shadow-sm">
            <CircularLogoRenderer config={data.rightLogo} sizeClass="w-[60px] h-[60px]" />
          </div>
        )}
      </div>
    </div>
  );
}

export const TemplateUniversal = React.memo(function TemplateUniversal({
  data,
  selectedFieldId = null,
  onSelectField,
  isExporting = false,
}: TemplateRenderProps) {
  const tpl = getTemplateById(data.templateId);
  const { palette } = tpl;
  const fontClass = getFontClass(data.fontFamily);
  const tbWidth = data.borderConfig.tableBorderWidth;
  const tbColor = data.borderConfig.tableBorderColor || palette.borderDefault;
  const cellBorder: React.CSSProperties = { border: `${tbWidth}px solid ${tbColor}` };
  const paddingLeftExtra = tpl.bgPattern === 'blueprint-grid' ? 'pl-9 pr-7' : 'px-7';

  return (
    <div
      className={`a4-sheet relative text-slate-900 ${fontClass} overflow-hidden flex flex-col justify-between`}
      style={{
        width: '794px',
        minHeight: '1123px',
        height: 'auto',
        backgroundColor: palette.canvas,
      }}
    >
      <PageBorderOverlay config={data.borderConfig} themeColor={palette.borderDefault} />
      <BackgroundArtwork tpl={tpl} />
      <WatermarkOverlay
        watermark={data.watermark}
        leftLogo={data.leftLogo}
        themeColor={palette.primary}
      />

      {/* Header */}
      {shouldShowField(data, 'header') && (
        <SelectableBlock
          fieldId="header"
          label="শীর্ষ ব্যানার ও প্রতিষ্ঠানের নাম"
          selectedFieldId={selectedFieldId}
          onSelectField={onSelectField}
          isExporting={isExporting}
          scale={getFieldScale(data, 'header')}
          className="relative z-10"
        >
          <HeaderSection tpl={tpl} data={data} />
        </SelectableBlock>
      )}

      {/* Main Content */}
      <div className={`relative z-10 flex-1 flex flex-col ${paddingLeftExtra} pt-2.5 pb-3`}>
        {data.showAdmissionStamps && shouldShowField(data, 'stamps') && (
          <SelectableBlock
            fieldId="stamps"
            label="ভর্তি চলছে স্ট্যাম্প"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'stamps')}
            className="flex items-center justify-around px-8 mb-2"
          >
            <AdmissionStamp text={data.stampText} rotation={-8} scale={0.82} color={palette.accent} />
            <AdmissionStamp text={data.stampText} rotation={0} scale={0.96} color={palette.accent} />
            <AdmissionStamp text={data.stampText} rotation={8} scale={0.82} color={palette.accent} />
          </SelectableBlock>
        )}

        {shouldShowField(data, 'pillBadge') && (
          <SelectableBlock
            fieldId="pillBadge"
            label="প্রজেক্ট ব্যাজ"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'pillBadge')}
            className="mb-2.5 flex justify-center"
          >
            <div
              className="px-7 py-1 font-bold text-[17px] tracking-wide shadow-sm"
              style={{
                backgroundColor: palette.pillBg,
                color: palette.pillText,
                borderRadius: `${Math.max(4, data.borderConfig.sectionRadius * 2)}px`,
              }}
            >
              {data.pillBannerText}
            </div>
          </SelectableBlock>
        )}

        {shouldShowField(data, 'description') && (
          <SelectableBlock
            fieldId="description"
            label="মূল বিজ্ঞপ্তি অনুচ্ছেদ"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'description')}
            className="w-full px-4 py-2.5 text-center font-medium shadow-sm"
            style={{
              backgroundColor: palette.bannerBg,
              color: palette.bannerText,
              fontSize: '14px',
              lineHeight: '1.58',
              borderRadius: `${data.borderConfig.sectionRadius}px`,
            }}
          >
            {data.descriptionText}
          </SelectableBlock>
        )}

        {shouldShowField(data, 'courses') && (
          <SelectableBlock
            fieldId="courses"
            label="কোর্স / ট্রেড তালিকা"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'courses')}
            className="mt-3 w-full"
          >
            {data.contentMode === 'bmet-shift' ? (
              <table className="w-full border-collapse text-[13px] bg-white tabular-nums">
                <thead>
                  <tr style={{ backgroundColor: palette.tableHeadBg, color: palette.tableHeadText }} className="font-bold">
                    <th rowSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1.5 w-[48px] text-center">ক্র.নং</th>
                    <th rowSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1.5 w-[125px] text-center">অকুপেশন</th>
                    <th colSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1 w-[124px] text-center">আসন সংখ্যা</th>
                    <th rowSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1.5 w-[108px] text-center">শিক্ষাগত যোগ্যতা</th>
                    <th rowSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1.5 w-[72px] text-center">বয়স</th>
                    <th rowSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1.5 text-center">মন্তব্য</th>
                  </tr>
                  {data.useShiftColumns && (
                    <tr style={{ backgroundColor: palette.tableHeadBg, color: palette.tableHeadText }} className="font-bold text-[12px]">
                      <th style={cellBorder} className="px-1.5 py-1 text-center">{data.shift1Label}</th>
                      <th style={cellBorder} className="px-1.5 py-1 text-center">{data.shift2Label}</th>
                    </tr>
                  )}
                </thead>
                <tbody>
                  {data.bmetCourses.map((row) => (
                    <tr key={row.id}>
                      <td style={cellBorder} className="px-2 py-2 text-center font-medium">{row.sl}</td>
                      <td style={cellBorder} className="px-2 py-2 text-center font-semibold whitespace-pre-line">{row.occupation}</td>
                      {data.useShiftColumns ? (
                        <>
                          <td style={cellBorder} className="px-1.5 py-2 text-center">{row.shift1Seats}</td>
                          <td style={cellBorder} className="px-1.5 py-2 text-center">{row.shift2Seats}</td>
                        </>
                      ) : (
                        <td style={cellBorder} className="px-2 py-2 text-center">{row.singleSeatCount}</td>
                      )}
                      <td style={cellBorder} className="px-2 py-2 text-center whitespace-pre-line">{row.education}</td>
                      <td style={cellBorder} className="px-1.5 py-2 text-center">{row.age}</td>
                      <td style={cellBorder} className="px-2 py-2 text-left whitespace-pre-line text-[12px]">{row.remarks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full border-collapse bg-white text-[12px] tabular-nums">
                <thead>
                  <tr style={{ backgroundColor: palette.tableHeadBg, color: palette.tableHeadText }} className="font-extrabold text-[12px]">
                    <th style={cellBorder} className="px-1 py-1.5 w-[36px] text-center">ক্র/নং</th>
                    <th style={cellBorder} className="px-2 py-1.5 text-center">ট্রেড/কোর্সের নাম</th>
                    <th style={cellBorder} className="px-1.5 py-1.5 w-[54px] text-center">মেয়াদ</th>
                    <th style={cellBorder} className="px-1.5 py-1.5 w-[88px] text-center">লেভেল</th>
                    <th style={cellBorder} className="px-1 py-1.5 w-[38px] text-center">আসন</th>
                    <th style={cellBorder} className="px-1.5 py-1.5 w-[84px] text-center">শিক্ষাগত যোগ্যতা</th>
                    <th style={cellBorder} className="px-1 py-1.5 w-[46px] text-center">বয়স</th>
                    <th style={cellBorder} className="px-1.5 py-1.5 w-[96px] text-center">যোগাযোগ</th>
                  </tr>
                </thead>
                <tbody>
                  {data.assetCourses.map((row, idx) => (
                    <tr key={row.id} className="font-medium">
                      <td style={cellBorder} className="px-1 py-1.5 text-center">{row.sl}</td>
                      <td style={cellBorder} className="px-2 py-1.5 text-center font-semibold">{row.tradeName}</td>
                      {data.mergeDurationColumn ? (
                        idx === 0 && (
                          <td rowSpan={data.assetCourses.length} style={cellBorder} className="px-1 py-1.5 text-center align-middle font-bold">
                            <span className="inline-block whitespace-nowrap" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                              {data.mergedDurationText}
                            </span>
                          </td>
                        )
                      ) : (
                        <td style={cellBorder} className="px-1 py-1.5 text-center text-[11px]">{row.duration}</td>
                      )}
                      <td style={cellBorder} className="px-1.5 py-1.5 text-center text-[11px] whitespace-nowrap">{row.level}</td>
                      <td style={cellBorder} className="px-1 py-1.5 text-center font-semibold">{row.seats}</td>
                      <td style={cellBorder} className="px-1.5 py-1.5 text-center text-[11px]">{row.education}</td>
                      <td style={cellBorder} className="px-1 py-1.5 text-center whitespace-nowrap">{row.age}</td>
                      <td style={cellBorder} className="px-1.5 py-1.5 text-center text-[11.5px] whitespace-nowrap">{row.contact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </SelectableBlock>
        )}

        {data.contentMode === 'bmet-shift' ? (
          <div className="mt-3.5 space-y-3.5">
            {shouldShowField(data, 'schedule') && (
              <SelectableBlock
                fieldId="schedule"
                label="সময়সূচি ও ফরম তথ্য"
                selectedFieldId={selectedFieldId}
                onSelectField={onSelectField}
                isExporting={isExporting}
                scale={getFieldScale(data, 'schedule')}
              >
                <div className="flex justify-center mb-2.5">
                  <div
                    className="px-6 py-1 text-white font-bold text-[15px]"
                    style={{
                      backgroundColor: palette.primary,
                      borderRadius: `${data.borderConfig.sectionRadius}px`,
                    }}
                  >
                    {data.scheduleSectionTitle}
                  </div>
                </div>
                <div
                  className="bg-white/90 p-3 space-y-1.5"
                  style={{
                    ...cellBorder,
                    borderRadius: `${data.borderConfig.sectionRadius}px`,
                  }}
                >
                  {data.scheduleItems.map((item) => (
                    <div key={item.id} className="flex items-start text-[13.5px] leading-snug">
                      <div className="w-[225px] shrink-0 flex items-center gap-2 font-semibold text-slate-900">
                        <RedPointingHand color={palette.secondary} />
                        <span>{item.label}</span>
                      </div>
                      <div className="flex-1 text-slate-900 font-medium">
                        <span className="mr-1.5 font-bold">:</span>
                        <span>{item.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </SelectableBlock>
            )}

            {shouldShowField(data, 'documents') && (
              <SelectableBlock
                fieldId="documents"
                label="প্রয়োজনীয় কাগজপত্র"
                selectedFieldId={selectedFieldId}
                onSelectField={onSelectField}
                isExporting={isExporting}
                scale={getFieldScale(data, 'documents')}
              >
                <div
                  className="inline-block px-4 py-1 text-white font-bold text-[15px] mb-2"
                  style={{
                    backgroundColor: palette.secondary,
                    borderRadius: `${data.borderConfig.sectionRadius}px`,
                  }}
                >
                  {data.documentsSectionTitle}
                </div>
                <ul className="space-y-1.5 pl-1">
                  {data.requiredDocuments.map((doc, i) => (
                    <li key={i} className="flex items-start gap-2 text-[13.5px] font-medium text-slate-900 leading-snug">
                      <DocumentCheckboxBullet primary={palette.primary} accent={palette.secondary} />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </SelectableBlock>
            )}
          </div>
        ) : (
          <div
            style={{
              ...cellBorder,
              borderRadius: `${data.borderConfig.sectionRadius}px`,
            }}
            className="mt-3 bg-white/90 grid grid-cols-12 text-[11.6px] leading-snug overflow-hidden"
          >
            {shouldShowField(data, 'schedule') && (
              <SelectableBlock
                fieldId="schedule"
                label="ভর্তির তথ্যাদি"
                selectedFieldId={selectedFieldId}
                onSelectField={onSelectField}
                isExporting={isExporting}
                scale={getFieldScale(data, 'schedule')}
                className="col-span-7 flex flex-col"
                style={{ borderRight: `${tbWidth}px solid ${tbColor}` }}
              >
                <div
                  className="py-1 px-2 text-center font-extrabold text-[12.5px]"
                  style={{
                    backgroundColor: palette.tableHeadBg,
                    color: palette.tableHeadText,
                    borderBottom: `${tbWidth}px solid ${tbColor}`,
                  }}
                >
                  {data.admissionInfoTitle}
                </div>
                <div className="flex-1 divide-y divide-slate-400">
                  {data.admissionInfoLines.map((line, i) => (
                    <div key={i} className="px-2.5 py-1.5 font-semibold text-slate-900 whitespace-pre-line">
                      <TextWithHighlightedUrls text={line} linkColor={palette.secondary} />
                    </div>
                  ))}
                </div>
              </SelectableBlock>
            )}

            <div className="col-span-5 flex flex-col">
              {shouldShowField(data, 'rules') && (
                <SelectableBlock
                  fieldId="rules"
                  label="আবেদনের নিয়মাবলী"
                  selectedFieldId={selectedFieldId}
                  onSelectField={onSelectField}
                  isExporting={isExporting}
                  scale={getFieldScale(data, 'rules')}
                  className="flex flex-col"
                >
                  <div
                    className="py-1 px-2 text-center font-extrabold text-[12.5px]"
                    style={{
                      backgroundColor: palette.tableHeadBg,
                      color: palette.tableHeadText,
                      borderBottom: `${tbWidth}px solid ${tbColor}`,
                    }}
                  >
                    {data.applicationRulesTitle}
                  </div>
                  <div className="p-2.5 space-y-2 font-semibold text-slate-900">
                    {data.applicationRulesLines.map((line, i) => (
                      <p key={i} className="whitespace-pre-line">
                        <TextWithHighlightedUrls text={line} linkColor={palette.secondary} />
                      </p>
                    ))}
                  </div>
                </SelectableBlock>
              )}

              {data.showQrCode && shouldShowField(data, 'qr') && (
                <SelectableBlock
                  fieldId="qr"
                  label="অনলাইন আবেদন QR"
                  selectedFieldId={selectedFieldId}
                  onSelectField={onSelectField}
                  isExporting={isExporting}
                  className="mt-auto pb-2.5 flex flex-col items-center justify-center text-center pt-1"
                >
                  <QrCodeGraphic url={data.applicationUrl} size={88} />
                  <p className="mt-1 text-[10.5px] font-bold text-slate-900">
                    {data.qrCaption}
                  </p>
                </SelectableBlock>
              )}
            </div>
          </div>
        )}

        {data.specialNote && shouldShowField(data, 'specialNote') && (
          <SelectableBlock
            fieldId="specialNote"
            label="বিশেষ দ্রষ্টব্য"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'specialNote')}
            className="mt-auto pt-2"
          >
            <p className="text-center font-extrabold text-[12.5px] text-slate-900">
              {data.specialNote}
            </p>
          </SelectableBlock>
        )}

        {data.showPdoBanner && shouldShowField(data, 'pdoBanner') && (
          <SelectableBlock
            fieldId="pdoBanner"
            label="PDO ট্রেনিং ব্যানার"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'pdoBanner')}
            className="mt-2"
          >
            <div
              className="w-full px-3 py-1.5 text-center font-bold text-[14px]"
              style={{
                backgroundColor: palette.accent,
                color: '#fef08a',
                borderRadius: `${data.borderConfig.sectionRadius}px`,
              }}
            >
              {data.pdoBannerText}
            </div>
          </SelectableBlock>
        )}
      </div>

      {(shouldShowField(data, 'contact') || shouldShowField(data, 'principal')) && (
        <div
          className={`relative z-10 w-full ${paddingLeftExtra} py-2.5 flex items-center justify-between shrink-0`}
          style={{
            backgroundColor: palette.footerBg,
            color: palette.footerText,
          }}
        >
          {shouldShowField(data, 'contact') ? (
            <SelectableBlock
              fieldId="contact"
              label="যোগাযোগ"
              selectedFieldId={selectedFieldId}
              onSelectField={onSelectField}
              isExporting={isExporting}
              scale={getFieldScale(data, 'contact')}
              className="text-center leading-snug text-[11.5px] min-w-[190px]"
            >
              <div className="font-bold text-[12.5px]">{data.contactHeading}</div>
              <div className="font-semibold mt-0.5">{data.contactPhone}</div>
              <div>{data.contactAddress}</div>
            </SelectableBlock>
          ) : <div />}

          {shouldShowField(data, 'principal') && (
            <SelectableBlock
              fieldId="principal"
              label="অধ্যক্ষের স্বাক্ষর"
              selectedFieldId={selectedFieldId}
              onSelectField={onSelectField}
              isExporting={isExporting}
              scale={getFieldScale(data, 'principal')}
              className="text-center leading-snug text-[11.5px] min-w-[230px]"
            >
              <PrincipalSignatureImage url={data.principalSignatureUrl} onDarkBg />
              <div className="font-bold text-[12.5px]">{data.principalName}</div>
              <div className="font-semibold">{data.principalDesignation}</div>
              <div>{data.principalInstitute}</div>
              <div>{data.principalAddress}</div>
            </SelectableBlock>
          )}
        </div>
      )}
    </div>
  );
});
