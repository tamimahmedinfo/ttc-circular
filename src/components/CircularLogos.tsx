import React, { useEffect, useId, useState } from 'react';
import QRCode from 'qrcode';
import { LogoConfig } from '../types/circular';

export const TtcFenchuganjCrest = React.memo(function TtcFenchuganjCrest({
  className = 'w-16 h-16',
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `ttcGearBlue_${uid}`;
  const arcId = `ttcTopArc_${uid}`;

  return (
    <svg viewBox="0 0 120 120" className={className} aria-label="ফেঞ্চুগঞ্জ সরকারি কারিগরি প্রশিক্ষণ কেন্দ্রের লোগো">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      <g transform="translate(60,60)">
        {Array.from({ length: 16 }).map((_, idx) => (
          <rect
            key={idx}
            x="-5.5"
            y="-54"
            width="11"
            height="12"
            rx="1.5"
            fill="#1e3a8a"
            transform={`rotate(${idx * 22.5})`}
          />
        ))}
        <circle r="45" fill={`url(#${gradId})`} stroke="#fbbf24" strokeWidth="2.5" />
        <circle r="33" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.5" />
        <circle r="22" fill="#dc2626" />
        <path
          d="M -14 2 L 0 -13 L 14 2 L 9 2 L 9 12 L -9 12 L -9 2 Z"
          fill="#ffffff"
          opacity="0.95"
        />
        <circle cx="0" cy="2" r="4.5" fill="#f59e0b" />
        <path id={arcId} d="M -36 0 A 36 36 0 1 1 36 0" fill="none" />
        <text fontSize="6.4" fontWeight="700" fill="#1e3a8a" textAnchor="middle">
          <textPath href={`#${arcId}`} startOffset="50%">
            ফেঞ্চুগঞ্জ কারিগরি প্রশিক্ষণ কেন্দ্র
          </textPath>
        </text>
        <text x="0" y="31" fontSize="5.8" fontWeight="700" fill="#1e3a8a" textAnchor="middle">
          স্থাপিতঃ ২০২০
        </text>
      </g>
      <path d="M 16 97 Q 60 112 104 97 L 100 109 Q 60 122 20 109 Z" fill="#1e3a8a" stroke="#fbbf24" strokeWidth="1.2" />
      <text x="60" y="108" fontSize="6.5" fontWeight="700" fill="#ffffff" textAnchor="middle">
        ফেঞ্চুগঞ্জ, সিলেট-৩১১৬
      </text>
    </svg>
  );
});

export const BdGovtSeal = React.memo(function BdGovtSeal({
  className = 'w-14 h-14',
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label="গণপ্রজাতন্ত্রী বাংলাদেশ সরকার মনোগ্রাম">
      <circle cx="50" cy="50" r="46" fill="#006a4e" stroke="#f59e0b" strokeWidth="3" />
      <circle cx="50" cy="50" r="36" fill="none" stroke="#fef08a" strokeWidth="1.2" strokeDasharray="3 2" />
      <circle cx="50" cy="50" r="24" fill="#f42a41" />
      <path
        d="M50 32 C54 38, 56 44, 50 54 C44 44, 46 38, 50 32 Z M38 42 C44 44, 48 49, 48 56 C41 53, 37 48, 38 42 Z M62 42 C56 44, 52 49, 52 56 C59 53, 63 48, 62 42 Z"
        fill="#fef08a"
      />
      <rect x="37" y="59" width="26" height="3" rx="1.5" fill="#fef08a" />
      <rect x="41" y="64" width="18" height="2.5" rx="1.2" fill="#fef08a" />
    </svg>
  );
});

export const AssetProjectBadge = React.memo(function AssetProjectBadge({
  className = 'h-12',
}: {
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <BdGovtSeal className="w-11 h-11 shrink-0" />
      <div className="h-9 w-[1.5px] bg-slate-400" />
      <div className="flex flex-col leading-none text-left font-times-en">
        <div className="text-[22px] font-extrabold tracking-tight flex items-center">
          <span style={{ color: '#334155' }}>A</span>
          <span style={{ color: '#0284c7' }}>S</span>
          <span style={{ color: '#dc2626' }}>S</span>
          <span style={{ color: '#16a34a' }}>E</span>
          <span style={{ color: '#ea580c' }}>T</span>
        </div>
        <div className="text-[11px] font-medium tracking-[0.22em] text-slate-600 mt-0.5">
          Project
        </div>
      </div>
    </div>
  );
});

export const DteBmetCrest = React.memo(function DteBmetCrest({
  className = 'w-16 h-16',
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 110 110" className={className} aria-label="কারিগরি শিক্ষা অধিদপ্তর / বিএমইটি লোগো">
      <g transform="translate(55,55)">
        {Array.from({ length: 14 }).map((_, idx) => (
          <rect
            key={idx}
            x="-4.5"
            y="-48"
            width="9"
            height="10"
            rx="1.5"
            fill="#1e40af"
            transform={`rotate(${idx * (360 / 14)})`}
          />
        ))}
        <circle r="40" fill="#eff6ff" stroke="#1e40af" strokeWidth="3" />
        <circle r="30" fill="none" stroke="#1e40af" strokeWidth="1.5" />
        <circle r="19" fill="#1e40af" />
        <path d="M-9 5 L0 -11 L9 5 Z" fill="#ffffff" />
        <circle cx="0" cy="-2" r="3" fill="#fbbf24" />
        <text x="0" y="27" fontSize="6.5" fontWeight="700" fill="#1e40af" textAnchor="middle" style={{ fontFamily: "'Times New Roman', Tinos, serif" }}>
          BMET / DTE
        </text>
      </g>
    </svg>
  );
});

export const CircularLogoRenderer = React.memo(function CircularLogoRenderer({
  config,
  sizeClass = 'w-16 h-16',
}: {
  config: LogoConfig;
  sizeClass?: string;
}) {
  if (config.preset === 'none') return null;
  if (config.preset === 'custom' && config.customUrl) {
    return (
      <img
        src={config.customUrl}
        alt="প্রতিষ্ঠানের লোগো"
        referrerPolicy="no-referrer"
        className={`${sizeClass} object-contain`}
      />
    );
  }
  if (config.preset === 'ttc-fenchuganj') {
    return <TtcFenchuganjCrest className={sizeClass} />;
  }
  if (config.preset === 'bd-govt') {
    return <BdGovtSeal className={sizeClass} />;
  }
  if (config.preset === 'asset-project') {
    return <AssetProjectBadge className="h-12" />;
  }
  return <DteBmetCrest className={sizeClass} />;
});

export const QrCodeGraphic = React.memo(function QrCodeGraphic({
  url,
  size = 86,
}: {
  url: string;
  size?: number;
}) {
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    const target = url.trim() || 'https://employee.oep.gov.bd/employee/registration';
    QRCode.toDataURL(target, {
      margin: 1,
      width: size * 2,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    })
      .then((res) => {
        if (active) setDataUrl(res);
      })
      .catch(() => {
        if (active) setDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [url, size]);

  if (!dataUrl) {
    return (
      <div
        style={{ width: size, height: size }}
        className="bg-white border border-slate-300 flex items-center justify-center text-[10px] text-slate-500 font-times-en"
      >
        QR
      </div>
    );
  }

  return (
    <img
      src={dataUrl}
      alt="আবেদনের QR Code"
      width={size}
      height={size}
      className="bg-white p-1 border border-slate-300 inline-block"
      style={{ width: size, height: size }}
    />
  );
});
