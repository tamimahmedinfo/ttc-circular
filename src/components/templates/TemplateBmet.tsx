import React, { useId } from 'react';
import { CircularData, SelectableFieldId } from '../../types/circular';
import { getFontClass } from '../../data/templates';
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

export interface TemplateRenderProps {
  data: CircularData;
  selectedFieldId?: SelectableFieldId | null;
  onSelectField?: (id: SelectableFieldId) => void;
  isExporting?: boolean;
}

export function AdmissionStamp({
  text,
  rotation,
  scale = 1,
  color = '#dc2626',
}: {
  text: string;
  rotation: number;
  scale?: number;
  color?: string;
}) {
  const words = text.trim().split(/\s+/);
  const line1 = words[0] || 'ভর্তি';
  const line2 = words.slice(1).join(' ') || 'চলছে';

  return (
    <div
      style={{
        transform: `rotate(${rotation}deg) scale(${scale})`,
      }}
      className="inline-flex flex-col items-center justify-center select-none leading-[0.95] text-center"
    >
      <span
        className="font-extrabold tracking-tight"
        style={{
          fontSize: '30px',
          color,
          WebkitTextStroke: '1.8px #111827',
          textShadow: '2.5px 2.5px 0px #111827',
        }}
      >
        {line1}
      </span>
      <span
        className="font-extrabold tracking-tight -mt-0.5"
        style={{
          fontSize: '29px',
          color,
          WebkitTextStroke: '1.8px #111827',
          textShadow: '2.5px 2.5px 0px #111827',
        }}
      >
        {line2}
      </span>
    </div>
  );
}

export function RedPointingHand({ color = '#dc2626' }: { color?: string }) {
  return (
    <svg viewBox="0 0 24 18" className="w-5 h-4 shrink-0" aria-hidden="true">
      <path
        d="M2 5.5 C2 4.4 2.9 3.5 4 3.5 L14.5 3.5 L14.5 2 C14.5 1.2 15.4 0.8 16 1.3 L22.2 6.8 C22.8 7.3 22.8 8.2 22.2 8.7 L16 14.2 C15.4 14.7 14.5 14.3 14.5 13.5 L14.5 12 L10.5 12 C9.5 12 8.8 12.8 8.3 13.5 C7.8 14.2 6.7 14.5 5.8 14.1 L3.3 13 C2.5 12.6 2 11.8 2 10.9 Z"
        fill={color}
      />
    </svg>
  );
}

export function DocumentCheckboxBullet({
  primary = '#15803d',
  accent = '#eab308',
}: {
  primary?: string;
  accent?: string;
}) {
  return (
    <svg viewBox="0 0 18 18" className="w-3.5 h-3.5 shrink-0 mt-1" aria-hidden="true">
      <rect x="2" y="2" width="14" height="14" rx="1.5" fill={primary} stroke="#14532d" strokeWidth="1" />
      <path d="M2 2 L16 2 L9 9 Z" fill={accent} />
      <path d="M5.5 9.2 L8.2 11.8 L13.2 6.5" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const TemplateBmet = React.memo(function TemplateBmet({
  data,
  selectedFieldId = null,
  onSelectField,
  isExporting = false,
}: TemplateRenderProps) {
  const uid = useId().replace(/:/g, '');
  const washId = `bmetBgWash_${uid}`;
  const patId = `bmetSubtleSquares_${uid}`;

  const fontClass = getFontClass(data.fontFamily);
  const tbWidth = data.borderConfig.tableBorderWidth;
  const tbColor = data.borderConfig.tableBorderColor || '#1e293b';
  const cellBorder: React.CSSProperties = { border: `${tbWidth}px solid ${tbColor}` };

  return (
    <div
      className={`a4-sheet relative bg-white text-slate-900 ${fontClass} overflow-hidden flex flex-col justify-between`}
      style={{
        width: '794px',
        minHeight: '1123px',
        height: 'auto',
        backgroundColor: '#fbfcfe',
      }}
    >
      <PageBorderOverlay config={data.borderConfig} themeColor="#173e83" />

      {/* Subtle Light Blue-Cream Wave & Diagonal Grid Background */}
      <svg
        viewBox="0 0 794 1123"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={washId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#f4f8fc" />
            <stop offset="100%" stopColor="#dcebf7" />
          </linearGradient>
          <pattern id={patId} width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
            <rect width="34" height="34" fill="none" stroke="#dbeafe" strokeWidth="0.8" opacity="0.65" />
          </pattern>
        </defs>
        <rect width="794" height="1123" fill={`url(#${washId})`} />
        <path d="M 0 650 Q 410 560 794 690 L 794 1123 L 0 1123 Z" fill={`url(#${patId})`} opacity="0.7" />
        <path d="M 0 880 Q 430 780 794 910 L 794 1123 L 0 1123 Z" fill="#dbeafe" opacity="0.35" />
        <path d="M 0 970 Q 450 885 794 1005 L 794 1123 L 0 1123 Z" fill="#fef3c7" opacity="0.28" />
      </svg>

      <WatermarkOverlay
        watermark={data.watermark}
        leftLogo={data.leftLogo}
        themeColor="#173e83"
      />

      {/* Top Curved Navy & Gold Header */}
      {shouldShowField(data, 'header') && (
        <SelectableBlock
          fieldId="header"
          label="শীর্ষ ব্যানার ও প্রতিষ্ঠানের নাম"
          selectedFieldId={selectedFieldId}
          onSelectField={onSelectField}
          isExporting={isExporting}
          scale={getFieldScale(data, 'header')}
          className="relative w-full shrink-0"
          style={{ height: '198px' }}
        >
          <svg
            viewBox="0 0 794 205"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <path d="M 0 0 L 794 0 L 794 185 Q 397 128 0 198 Z" fill="#e89a0c" />
            <path d="M 0 0 L 794 0 L 794 176 Q 397 118 0 186 Z" fill="#173e83" />
            <path d="M 0 0 L 116 0 L 112 96 Q 60 120 0 112 Z" fill="#f3a818" />
          </svg>

          {shouldShowField(data, 'logos') && (
            <div className="absolute top-2.5 left-3.5 w-[88px] h-[88px] flex items-center justify-center z-10">
              <CircularLogoRenderer config={data.leftLogo} sizeClass="w-[82px] h-[82px]" />
            </div>
          )}

          <div className="relative z-10 pt-3.5 px-24 text-center flex flex-col items-center">
            {shouldShowField(data, 'govtTitle') && (
              <p className="text-white text-[17px] font-semibold tracking-wide leading-snug">
                {data.govtTitle}
              </p>
            )}
            {shouldShowField(data, 'officeTitle') && (
              <p className="text-white text-[15.5px] font-medium leading-snug mt-0.5">
                {data.officeTitle}
              </p>
            )}
            <h1
              className="font-extrabold leading-tight mt-1"
              style={{
                fontSize: '32px',
                color: '#fde047',
                textShadow: '0 2px 3px rgba(0,0,0,0.75), 1px 1px 0 #1e293b',
              }}
            >
              {data.instituteName}
            </h1>
            {shouldShowField(data, 'location') && (
              <p className="text-white text-[18px] font-bold leading-snug mt-0.5">
                {data.instituteLocation}
              </p>
            )}
          </div>
        </SelectableBlock>
      )}

      {/* Main Content Body */}
      <div className="relative z-10 flex-1 flex flex-col px-7 pb-4">
        {data.showAdmissionStamps && shouldShowField(data, 'stamps') && (
          <SelectableBlock
            fieldId="stamps"
            label="ভর্তি চলছে স্ট্যাম্প"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'stamps')}
            className="flex items-center justify-around px-6 -mt-3 mb-2.5"
          >
            <AdmissionStamp text={data.stampText} rotation={-11} scale={0.92} />
            <AdmissionStamp text={data.stampText} rotation={-2} scale={1.14} />
            <AdmissionStamp text={data.stampText} rotation={12} scale={0.9} />
          </SelectableBlock>
        )}

        {shouldShowField(data, 'pillBadge') && data.contentMode === 'asset-grid' && (
          <SelectableBlock
            fieldId="pillBadge"
            label="হাইলাইট ব্যাজ"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'pillBadge')}
            className="mt-1 mb-2 flex justify-center"
          >
            <div
              className="px-7 py-1 rounded-full text-white font-bold text-[18px]"
              style={{ backgroundColor: '#173e83' }}
            >
              {data.pillBannerText}
            </div>
          </SelectableBlock>
        )}

        {/* Dark Green Description Banner */}
        {shouldShowField(data, 'description') && (
          <SelectableBlock
            fieldId="description"
            label="মূল বিজ্ঞপ্তি অনুচ্ছেদ"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'description')}
            className="w-full px-5 py-3 text-center text-white font-medium shadow-sm"
            style={{
              backgroundColor: '#165831',
              fontSize: '15px',
              lineHeight: '1.58',
              borderRadius: `${data.borderConfig.sectionRadius}px`,
            }}
          >
            {data.descriptionText}
          </SelectableBlock>
        )}

        {/* Course Table */}
        {shouldShowField(data, 'courses') && (
          <SelectableBlock
            fieldId="courses"
            label="কোর্স / ট্রেড তালিকা"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'courses')}
            className="mt-3.5 w-full"
          >
            {data.contentMode === 'bmet-shift' ? (
              <table className="w-full border-collapse text-[13.5px] bg-white/95 tabular-nums">
                <thead>
                  <tr className="bg-slate-50 font-bold text-slate-900">
                    <th rowSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1.5 w-[52px] text-center">
                      ক্র.নং
                    </th>
                    <th rowSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1.5 w-[125px] text-center">
                      অকুপেশন
                    </th>
                    <th colSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1 w-[128px] text-center">
                      আসন সংখ্যা
                    </th>
                    <th rowSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1.5 w-[112px] text-center">
                      শিক্ষাগত যোগ্যতা
                    </th>
                    <th rowSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1.5 w-[76px] text-center">
                      বয়স
                    </th>
                    <th rowSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1.5 text-center">
                      মন্তব্য
                    </th>
                  </tr>
                  {data.useShiftColumns && (
                    <tr className="bg-slate-50 font-bold text-slate-900 text-[12.5px]">
                      <th style={cellBorder} className="px-1.5 py-1 text-center">{data.shift1Label}</th>
                      <th style={cellBorder} className="px-1.5 py-1 text-center">{data.shift2Label}</th>
                    </tr>
                  )}
                </thead>
                <tbody>
                  {data.bmetCourses.map((row) => (
                    <tr key={row.id} className="text-slate-900">
                      <td style={cellBorder} className="px-2 py-2.5 text-center font-medium align-middle">
                        {row.sl}
                      </td>
                      <td style={cellBorder} className="px-2 py-2.5 text-center font-semibold whitespace-pre-line align-middle leading-snug">
                        {row.occupation}
                      </td>
                      {data.useShiftColumns ? (
                        <>
                          <td style={cellBorder} className="px-1.5 py-2.5 text-center align-middle">
                            {row.shift1Seats}
                          </td>
                          <td style={cellBorder} className="px-1.5 py-2.5 text-center align-middle">
                            {row.shift2Seats}
                          </td>
                        </>
                      ) : (
                        <td style={cellBorder} className="px-2 py-2.5 text-center align-middle">
                          {row.singleSeatCount}
                        </td>
                      )}
                      <td style={cellBorder} className="px-2 py-2.5 text-center whitespace-pre-line align-middle leading-snug">
                        {row.education}
                      </td>
                      <td style={cellBorder} className="px-1.5 py-2.5 text-center align-middle">
                        {row.age}
                      </td>
                      <td style={cellBorder} className="px-2.5 py-2 text-left whitespace-pre-line align-middle text-[12.5px] leading-snug">
                        {row.remarks}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full border-collapse bg-white/95 text-[12px] tabular-nums">
                <thead>
                  <tr className="bg-slate-50 font-extrabold text-slate-900 text-[12.5px]">
                    <th style={cellBorder} className="px-1 py-1.5 w-[38px] text-center">ক্র/নং</th>
                    <th style={cellBorder} className="px-2 py-1.5 text-center">ট্রেড/কোর্সের নাম</th>
                    <th style={cellBorder} className="px-1.5 py-1.5 w-[56px] text-center">মেয়াদ</th>
                    <th style={cellBorder} className="px-1.5 py-1.5 w-[90px] text-center">লেভেল</th>
                    <th style={cellBorder} className="px-1 py-1.5 w-[40px] text-center">আসন</th>
                    <th style={cellBorder} className="px-1.5 py-1.5 w-[86px] text-center">শিক্ষাগত যোগ্যতা</th>
                    <th style={cellBorder} className="px-1 py-1.5 w-[48px] text-center">বয়স</th>
                    <th style={cellBorder} className="px-1.5 py-1.5 w-[98px] text-center">যোগাযোগ</th>
                  </tr>
                </thead>
                <tbody>
                  {data.assetCourses.map((row, idx) => (
                    <tr key={row.id} className="text-slate-900 font-medium">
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
                      <td style={cellBorder} className="px-1.5 py-1.5 text-center text-[11.5px] whitespace-nowrap">{row.level}</td>
                      <td style={cellBorder} className="px-1 py-1.5 text-center font-semibold">{row.seats}</td>
                      <td style={cellBorder} className="px-1.5 py-1.5 text-center text-[11.5px]">{row.education}</td>
                      <td style={cellBorder} className="px-1 py-1.5 text-center whitespace-nowrap">{row.age}</td>
                      <td style={cellBorder} className="px-1.5 py-1.5 text-center text-[11px] whitespace-nowrap">{row.contact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </SelectableBlock>
        )}

        {/* Schedule & Documents OR Info & Rules */}
        {data.contentMode === 'bmet-shift' ? (
          <>
            {shouldShowField(data, 'schedule') && (
              <SelectableBlock
                fieldId="schedule"
                label="সময়সূচি ও ফরম তথ্য"
                selectedFieldId={selectedFieldId}
                onSelectField={onSelectField}
                isExporting={isExporting}
                scale={getFieldScale(data, 'schedule')}
                className="mt-4"
              >
                <div className="flex justify-center">
                  <div
                    className="px-6 py-1.5 rounded-xl text-white font-bold text-[16px] tracking-wide shadow-sm"
                    style={{ backgroundColor: '#165831' }}
                  >
                    {data.scheduleSectionTitle}
                  </div>
                </div>
                <div className="mt-3.5 space-y-1.5 pl-1">
                  {data.scheduleItems.map((item) => (
                    <div key={item.id} className="flex items-start text-[14.5px] leading-snug">
                      <div className="w-[235px] shrink-0 flex items-center gap-2.5 font-semibold text-slate-900">
                        <RedPointingHand />
                        <span>{item.label}</span>
                      </div>
                      <div className="flex-1 text-slate-900 font-medium pl-1">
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
                className="mt-5"
              >
                <div className="relative inline-block mb-3">
                  <div
                    className="absolute -bottom-2.5 left-3 w-8 h-3"
                    style={{
                      backgroundColor: '#0c3a1f',
                      clipPath: 'polygon(0 0, 100% 0, 35% 100%)',
                    }}
                  />
                  <div
                    className="relative z-10 text-white font-bold text-[17px] pl-4 pr-8 py-1.5"
                    style={{
                      backgroundColor: '#165831',
                      clipPath: 'polygon(0 0, 100% 0, 93% 100%, 0 100%)',
                    }}
                  >
                    {data.documentsSectionTitle}
                  </div>
                </div>
                <ul className="space-y-1.5 pl-2">
                  {data.requiredDocuments.map((doc, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[14.5px] font-medium text-slate-900 leading-snug">
                      <DocumentCheckboxBullet />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </SelectableBlock>
            )}
          </>
        ) : (
          <div style={cellBorder} className="mt-3 bg-white/85 grid grid-cols-12 text-[11.8px] leading-snug">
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
                  className="py-1 px-2 text-center font-extrabold text-[13px] bg-slate-50"
                  style={{ borderBottom: `${tbWidth}px solid ${tbColor}` }}
                >
                  {data.admissionInfoTitle}
                </div>
                <div className="flex-1 divide-y divide-slate-600">
                  {data.admissionInfoLines.map((line, i) => (
                    <div key={i} className="px-2.5 py-1.5 font-semibold text-slate-900 whitespace-pre-line">
                      <TextWithHighlightedUrls text={line} />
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
                    className="py-1 px-2 text-center font-extrabold text-[13px] bg-slate-50"
                    style={{ borderBottom: `${tbWidth}px solid ${tbColor}` }}
                  >
                    {data.applicationRulesTitle}
                  </div>
                  <div className="p-2.5 space-y-2 font-semibold text-slate-900">
                    {data.applicationRulesLines.map((line, i) => (
                      <p key={i} className="whitespace-pre-line">
                        <TextWithHighlightedUrls text={line} />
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
                  className="mt-auto pb-2.5 flex flex-col items-center text-center"
                >
                  <QrCodeGraphic url={data.applicationUrl} size={86} />
                  <p className="mt-1 text-[10.5px] font-bold text-slate-900">{data.qrCaption}</p>
                </SelectableBlock>
              )}
            </div>
          </div>
        )}

        {/* Bottom Notes & Optional Footer */}
        <div className="mt-auto pt-3 space-y-2">
          {data.specialNote && shouldShowField(data, 'specialNote') && (data.showBmetFooter || data.contentMode === 'asset-grid') && (
            <SelectableBlock
              fieldId="specialNote"
              label="বিশেষ দ্রষ্টব্য"
              selectedFieldId={selectedFieldId}
              onSelectField={onSelectField}
              isExporting={isExporting}
              scale={getFieldScale(data, 'specialNote')}
            >
              <p className="text-center text-[12px] font-bold text-slate-800">{data.specialNote}</p>
            </SelectableBlock>
          )}
          {data.showPdoBanner && shouldShowField(data, 'pdoBanner') && (
            <SelectableBlock
              fieldId="pdoBanner"
              label="PDO ব্যানার"
              selectedFieldId={selectedFieldId}
              onSelectField={onSelectField}
              isExporting={isExporting}
              scale={getFieldScale(data, 'pdoBanner')}
            >
              <div className="w-full px-3 py-1.5 text-center font-bold text-[14px]" style={{ backgroundColor: '#165831', color: '#fef08a' }}>
                {data.pdoBannerText}
              </div>
            </SelectableBlock>
          )}
          {data.showBmetFooter && (shouldShowField(data, 'contact') || shouldShowField(data, 'principal')) && (
            <div
              className="w-full px-5 py-2.5 text-white flex items-center justify-between text-[12.5px] rounded-sm"
              style={{ backgroundColor: '#173e83' }}
            >
              {shouldShowField(data, 'contact') ? (
                <SelectableBlock
                  fieldId="contact"
                  label="যোগাযোগ"
                  selectedFieldId={selectedFieldId}
                  onSelectField={onSelectField}
                  isExporting={isExporting}
                  scale={getFieldScale(data, 'contact')}
                  className="leading-snug"
                >
                  <div className="font-bold text-[#fde047]">{data.contactHeading}</div>
                  <div>{data.contactPhone}</div>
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
                  className="text-center leading-snug"
                >
                  <PrincipalSignatureImage url={data.principalSignatureUrl} onDarkBg />
                  <div className="font-bold text-[#fde047]">{data.principalName}</div>
                  <div className="font-semibold">{data.principalDesignation}</div>
                  <div>{data.principalInstitute}</div>
                  <div>{data.principalAddress}</div>
                </SelectableBlock>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
});
