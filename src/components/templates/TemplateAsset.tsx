import React, { useId } from 'react';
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
import {
  DocumentCheckboxBullet,
  RedPointingHand,
  TemplateRenderProps,
} from './TemplateBmet';

export const TemplateAsset = React.memo(function TemplateAsset({
  data,
  selectedFieldId = null,
  onSelectField,
  isExporting = false,
}: TemplateRenderProps) {
  const uid = useId().replace(/:/g, '');
  const skyGradId = `assetSkyBase_${uid}`;

  const fontClass = getFontClass(data.fontFamily);
  const tbWidth = data.borderConfig.tableBorderWidth;
  const tbColor = data.borderConfig.tableBorderColor || '#0f172a';
  const cellBorder: React.CSSProperties = { border: `${tbWidth}px solid ${tbColor}` };

  return (
    <div
      className={`a4-sheet relative bg-[#e3f3fa] text-slate-900 ${fontClass} overflow-hidden flex flex-col justify-between`}
      style={{
        width: '794px',
        minHeight: '1123px',
        height: 'auto',
      }}
    >
      <PageBorderOverlay config={data.borderConfig} themeColor="#13577b" />

      {/* Low-Poly Geometric Sky-Blue Background */}
      <svg
        viewBox="0 0 794 1123"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={skyGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d7eef8" />
            <stop offset="50%" stopColor="#eef8fc" />
            <stop offset="100%" stopColor="#cce8f6" />
          </linearGradient>
        </defs>
        <rect width="794" height="1123" fill={`url(#${skyGradId})`} />
        <polygon points="0,0 260,0 130,190" fill="#c6e6f5" opacity="0.65" />
        <polygon points="260,0 540,0 380,150" fill="#e6f5fc" opacity="0.8" />
        <polygon points="540,0 794,0 670,210" fill="#bee2f3" opacity="0.65" />
        <polygon points="0,0 130,190 0,420" fill="#d9eff9" opacity="0.7" />
        <polygon points="794,0 794,350 670,210" fill="#d4ecf8" opacity="0.7" />
        <polygon points="0,420 180,550 0,740" fill="#c4e5f5" opacity="0.55" />
        <polygon points="794,350 794,690 610,510" fill="#c7e7f6" opacity="0.55" />
        <polygon points="0,740 220,900 0,1123" fill="#b7def2" opacity="0.6" />
        <polygon points="794,690 794,1123 590,920" fill="#bee3f5" opacity="0.6" />
        <g stroke="#9fd3ec" strokeWidth="0.8" opacity="0.55" fill="none">
          <line x1="0" y1="120" x2="210" y2="0" />
          <line x1="590" y1="0" x2="794" y2="180" />
          <line x1="0" y1="620" x2="150" y2="830" />
          <line x1="650" y1="760" x2="794" y2="590" />
        </g>
      </svg>

      <WatermarkOverlay
        watermark={data.watermark}
        leftLogo={data.leftLogo}
        themeColor="#13577b"
      />

      {/* Top Content Container */}
      <div className="relative z-10 flex-1 flex flex-col px-7 pt-5 pb-3">
        {/* 3-Logo Top Bar */}
        {shouldShowField(data, 'logos') && (
          <SelectableBlock
            fieldId="logos"
            label="লোগো বার"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            className="flex items-center justify-between px-2"
          >
            <div className="w-[82px] flex justify-start">
              <CircularLogoRenderer config={data.leftLogo} sizeClass="w-[68px] h-[68px]" />
            </div>
            <div className="flex-1 flex justify-center">
              <CircularLogoRenderer config={data.centerLogo} sizeClass="w-[62px] h-[62px]" />
            </div>
            <div className="w-[82px] flex justify-end">
              <CircularLogoRenderer config={data.rightLogo} sizeClass="w-[66px] h-[66px]" />
            </div>
          </SelectableBlock>
        )}

        {/* Institute Title & Location */}
        {shouldShowField(data, 'header') && (
          <SelectableBlock
            fieldId="header"
            label="প্রতিষ্ঠানের নাম ও ঠিকানা"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'header')}
            className="text-center mt-1.5"
          >
            <h1 className="font-extrabold text-[#0f172a] leading-tight" style={{ fontSize: '30px' }}>
              {data.instituteName}
            </h1>
            {shouldShowField(data, 'location') && (
              <p className="font-bold text-[#0f172a] leading-snug mt-0.5" style={{ fontSize: '21px' }}>
                {data.instituteLocation}
              </p>
            )}
          </SelectableBlock>
        )}

        {/* Teal Capsule Banner */}
        {shouldShowField(data, 'pillBadge') && (
          <SelectableBlock
            fieldId="pillBadge"
            label="প্রজেক্ট ব্যাজ"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'pillBadge')}
            className="mt-2 flex justify-center"
          >
            <div
              className="px-8 py-1.5 rounded-full text-white font-bold shadow-sm"
              style={{
                backgroundColor: '#13577b',
                fontSize: '20px',
              }}
            >
              {data.pillBannerText}
            </div>
          </SelectableBlock>
        )}

        {/* Intro Paragraph */}
        {shouldShowField(data, 'description') && (
          <SelectableBlock
            fieldId="description"
            label="মূল বিজ্ঞপ্তি অনুচ্ছেদ"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'description')}
            className="mt-2.5"
          >
            <p
              className="text-center font-bold text-[#0f172a] px-2"
              style={{
                fontSize: '13.2px',
                lineHeight: '1.52',
              }}
            >
              {data.descriptionText}
            </p>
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
            className="mt-2.5 w-full"
          >
            {data.contentMode === 'asset-grid' ? (
              <table className="w-full border-collapse bg-white/80 text-[12px] tabular-nums">
                <thead>
                  <tr className="bg-white/95 font-extrabold text-[#0f172a] text-[12.5px]">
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
                    <tr key={row.id} className="text-[#0f172a] font-medium">
                      <td style={cellBorder} className="px-1 py-1.5 text-center">{row.sl}</td>
                      <td style={cellBorder} className="px-2 py-1.5 text-center font-semibold leading-tight">
                        {row.tradeName}
                      </td>
                      {data.mergeDurationColumn ? (
                        idx === 0 && (
                          <td
                            rowSpan={data.assetCourses.length}
                            style={cellBorder}
                            className="px-1 py-1.5 text-center align-middle font-bold"
                          >
                            <div className="flex items-center justify-center h-full">
                              <span
                                className="inline-block whitespace-nowrap"
                                style={{
                                  writingMode: 'vertical-rl',
                                  transform: 'rotate(180deg)',
                                }}
                              >
                                {data.mergedDurationText}
                              </span>
                            </div>
                          </td>
                        )
                      ) : (
                        <td style={cellBorder} className="px-1 py-1.5 text-center text-[11px] leading-tight">
                          {row.duration}
                        </td>
                      )}
                      <td style={cellBorder} className="px-1.5 py-1.5 text-center text-[11.5px] whitespace-nowrap">
                        {row.level}
                      </td>
                      <td style={cellBorder} className="px-1 py-1.5 text-center font-semibold">
                        {row.seats}
                      </td>
                      <td style={cellBorder} className="px-1.5 py-1.5 text-center text-[11.5px]">
                        {row.education}
                      </td>
                      <td style={cellBorder} className="px-1 py-1.5 text-center whitespace-nowrap">
                        {row.age}
                      </td>
                      <td style={cellBorder} className="px-1.5 py-1.5 text-center text-[11.5px] whitespace-nowrap">
                        {row.contact}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full border-collapse text-[13px] bg-white/85 tabular-nums">
                <thead>
                  <tr className="bg-white/95 font-bold text-slate-900">
                    <th rowSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1.5 w-[48px] text-center">ক্র.নং</th>
                    <th rowSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1.5 w-[125px] text-center">অকুপেশন</th>
                    <th colSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1 w-[125px] text-center">আসন সংখ্যা</th>
                    <th rowSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1.5 w-[110px] text-center">শিক্ষাগত যোগ্যতা</th>
                    <th rowSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1.5 w-[72px] text-center">বয়স</th>
                    <th rowSpan={data.useShiftColumns ? 2 : 1} style={cellBorder} className="px-2 py-1.5 text-center">মন্তব্য</th>
                  </tr>
                  {data.useShiftColumns && (
                    <tr className="bg-white/95 font-bold text-slate-900 text-[12px]">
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
            )}
          </SelectableBlock>
        )}

        {/* Info & Rules OR Schedule & Documents */}
        {data.contentMode === 'asset-grid' ? (
          <div style={cellBorder} className="mt-3 bg-white/75 grid grid-cols-12 text-[11.8px] leading-snug">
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
                  className="py-1 px-2 text-center font-extrabold text-[13px] bg-white/60"
                  style={{ borderBottom: `${tbWidth}px solid ${tbColor}` }}
                >
                  {data.admissionInfoTitle}
                </div>
                <div className="flex-1 divide-y divide-slate-700">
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
                    className="py-1 px-2 text-center font-extrabold text-[13px] bg-white/60"
                    style={{ borderBottom: `${tbWidth}px solid ${tbColor}` }}
                  >
                    {data.applicationRulesTitle}
                  </div>
                  <div className="p-2.5 space-y-2.5 font-semibold text-slate-900">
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
                  className="mt-auto pb-2.5 flex flex-col items-center justify-center text-center pt-1"
                >
                  <QrCodeGraphic url={data.applicationUrl} size={94} />
                  <p className="mt-1 text-[10.5px] font-bold text-slate-900">
                    {data.qrCaption}
                  </p>
                </SelectableBlock>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-3.5 space-y-4">
            {shouldShowField(data, 'schedule') && (
              <SelectableBlock
                fieldId="schedule"
                label="সময়সূচি"
                selectedFieldId={selectedFieldId}
                onSelectField={onSelectField}
                isExporting={isExporting}
                scale={getFieldScale(data, 'schedule')}
              >
                <div className="flex justify-center mb-2.5">
                  <div className="px-6 py-1 rounded-full text-white font-bold text-[15px]" style={{ backgroundColor: '#13577b' }}>
                    {data.scheduleSectionTitle}
                  </div>
                </div>
                <div className="bg-white/80 p-3 space-y-1.5" style={cellBorder}>
                  {data.scheduleItems.map((item) => (
                    <div key={item.id} className="flex items-start text-[13.5px]">
                      <div className="w-[220px] shrink-0 flex items-center gap-2 font-semibold">
                        <RedPointingHand color="#13577b" />
                        <span>{item.label}</span>
                      </div>
                      <div className="flex-1 font-medium">: {item.value}</div>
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
                <div className="font-bold text-[15px] text-[#13577b] mb-1.5">{data.documentsSectionTitle}</div>
                <ul className="space-y-1 pl-1">
                  {data.requiredDocuments.map((doc, i) => (
                    <li key={i} className="flex items-start gap-2 text-[13.5px] font-medium">
                      <DocumentCheckboxBullet primary="#13577b" accent="#38bdf8" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </SelectableBlock>
            )}
          </div>
        )}

        {/* Special Note */}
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
            <p className="text-center font-extrabold text-[13px] text-slate-900">
              {data.specialNote}
            </p>
          </SelectableBlock>
        )}

        {/* Green PDO Notice Strip */}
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
              className="w-full px-3 py-1.5 text-center font-bold text-[15px] tracking-tight"
              style={{
                backgroundColor: '#0e582e',
                color: '#fef08a',
              }}
            >
              {data.pdoBannerText}
            </div>
          </SelectableBlock>
        )}
      </div>

      {/* Deep Navy Bottom Footer */}
      {(shouldShowField(data, 'contact') || shouldShowField(data, 'principal')) && (
        <div
          className="relative z-10 w-full px-7 py-2.5 text-white flex items-center justify-between shrink-0"
          style={{ backgroundColor: '#1b1d70' }}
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
