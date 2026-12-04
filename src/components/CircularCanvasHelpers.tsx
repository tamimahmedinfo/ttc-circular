import React from 'react';
import {
  BorderConfig,
  CircularData,
  LogoConfig,
  SelectableFieldId,
  WatermarkConfig,
} from '../types/circular';
import { CircularLogoRenderer } from './CircularLogos';

export function WatermarkOverlay({
  watermark,
  leftLogo,
  themeColor = '#1e293b',
}: {
  watermark?: WatermarkConfig;
  leftLogo: LogoConfig;
  themeColor?: string;
}) {
  if (!watermark?.enabled) return null;
  const opacity = Math.max(0.02, Math.min(0.25, watermark.opacity ?? 0.08));

  return (
    <div
      className="absolute inset-0 pointer-events-none z-[1] flex items-center justify-center overflow-hidden select-none"
      aria-hidden="true"
    >
      {watermark.mode === 'logo' ? (
        <div style={{ opacity }}>
          <CircularLogoRenderer config={leftLogo} sizeClass="w-[340px] h-[340px]" />
        </div>
      ) : (
        <div
          className="text-center font-extrabold tracking-wide px-10 leading-tight"
          style={{
            color: themeColor,
            opacity,
            fontSize: '44px',
            transform: 'rotate(-32deg)',
            maxWidth: '720px',
            wordBreak: 'break-word',
          }}
        >
          {watermark.text || 'ফেঞ্চুগঞ্জ সরকারি কারিগরি প্রশিক্ষণ কেন্দ্র'}
        </div>
      )}
    </div>
  );
}

export function PrincipalSignatureImage({
  url,
  onDarkBg = false,
}: {
  url?: string;
  onDarkBg?: boolean;
}) {
  if (!url) return null;
  if (onDarkBg) {
    return (
      <div className="inline-flex items-center justify-center bg-white/95 px-2.5 py-0.5 rounded-sm mb-1 shadow-xs">
        <img
          src={url}
          alt="অধ্যক্ষের স্বাক্ষর"
          referrerPolicy="no-referrer"
          className="max-h-8 w-auto object-contain"
        />
      </div>
    );
  }
  return (
    <div className="flex justify-center mb-1">
      <img
        src={url}
        alt="অধ্যক্ষের স্বাক্ষর"
        referrerPolicy="no-referrer"
        className="max-h-10 w-auto object-contain"
      />
    </div>
  );
}

export function PageBorderOverlay({
  config,
  themeColor,
}: {
  config: BorderConfig;
  themeColor: string;
}) {
  if (config.outerStyle === 'none') return null;

  const color = config.useThemeColor ? themeColor : config.outerColor;
  const inset = Math.max(0, Math.min(28, config.outerInset));
  const width = Math.max(1, Math.min(10, config.outerWidth));
  const radius = Math.max(0, Math.min(28, config.outerRadius));

  if (config.outerStyle === 'ornamental') {
    const innerInset = inset + width + 4;
    return (
      <div className="absolute inset-0 pointer-events-none z-30">
        {/* Outer frame */}
        <div
          style={{
            position: 'absolute',
            inset: `${inset}px`,
            border: `${width}px solid ${color}`,
            borderRadius: `${radius}px`,
          }}
        />
        {/* Inner thin frame */}
        <div
          style={{
            position: 'absolute',
            inset: `${innerInset}px`,
            border: `1px solid ${color}`,
            borderRadius: `${Math.max(0, radius - 3)}px`,
            opacity: 0.75,
          }}
        />
        {/* Four ornamental corner brackets */}
        {[
          { top: inset - 1, left: inset - 1, rotate: '0deg' },
          { top: inset - 1, right: inset - 1, rotate: '90deg' },
          { bottom: inset - 1, right: inset - 1, rotate: '180deg' },
          { bottom: inset - 1, left: inset - 1, rotate: '270deg' },
        ].map((pos, idx) => (
          <svg
            key={idx}
            viewBox="0 0 32 32"
            className="w-7 h-7 absolute"
            style={{
              ...pos,
              transform: `rotate(${pos.rotate})`,
            }}
            aria-hidden="true"
          >
            <path d="M 2 22 L 2 2 L 22 2" fill="none" stroke={color} strokeWidth="3.5" />
            <path d="M 7 16 L 7 7 L 16 7" fill="none" stroke={color} strokeWidth="1.5" />
            <circle cx="7" cy="7" r="2.2" fill={color} />
          </svg>
        ))}
      </div>
    );
  }

  return (
    <div
      className="absolute pointer-events-none z-30"
      style={{
        inset: `${inset}px`,
        borderStyle: config.outerStyle,
        borderWidth: `${config.outerStyle === 'double' ? Math.max(3, width) : width}px`,
        borderColor: color,
        borderRadius: `${radius}px`,
      }}
    />
  );
}

interface SelectableBlockProps {
  fieldId: SelectableFieldId;
  label: string;
  selectedFieldId: SelectableFieldId | null;
  onSelectField?: (id: SelectableFieldId) => void;
  isExporting?: boolean;
  scale?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export function SelectableBlock({
  fieldId,
  label,
  selectedFieldId,
  onSelectField,
  isExporting = false,
  scale = 1,
  className = '',
  style,
  children,
}: SelectableBlockProps) {
  const isSelected = !isExporting && selectedFieldId === fieldId;

  return (
    <div
      onClick={(e) => {
        if (onSelectField && !isExporting) {
          e.stopPropagation();
          onSelectField(fieldId);
        }
      }}
      style={{
        ...style,
        fontSize: scale !== 1 ? `${scale * 100}%` : style?.fontSize,
      }}
      className={`relative group ${onSelectField && !isExporting ? 'cursor-pointer' : ''} ${
        isSelected
          ? 'selection-ring-active outline-2 outline-offset-2 outline-sky-500 rounded-sm'
          : !isExporting && onSelectField
            ? 'hover:outline-1 hover:outline-dashed hover:outline-sky-400/70 hover:outline-offset-1'
            : ''
      } ${className}`}
    >
      {isSelected && (
        <span className="no-print absolute -top-5 left-0 z-40 px-1.5 py-0.5 text-[10px] font-semibold bg-sky-600 text-white rounded-sm shadow-sm pointer-events-none whitespace-nowrap">
          {label}
        </span>
      )}
      {children}
    </div>
  );
}

export function TextWithHighlightedUrls({
  text,
  linkColor = '#0284c7',
}: {
  text: string;
  linkColor?: string;
}) {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (/^https?:\/\//.test(part)) {
          return (
            <span
              key={idx}
              style={{ color: linkColor }}
              className="font-bold underline break-all"
            >
              {part}
            </span>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

export function shouldShowField(data: CircularData, id: SelectableFieldId): boolean {
  return data.fieldVisibility?.[id] !== false;
}

export function getFieldScale(data: CircularData, id: SelectableFieldId): number {
  return data.fieldScales?.[id] ?? 1;
}
