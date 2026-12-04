import React from 'react';
import { getFontClass, getTemplateById } from '../../data/templates';
import { QrCodeGraphic } from '../CircularLogos';
import {
  getFieldScale,
  PageBorderOverlay,
  PrincipalSignatureImage,
  SelectableBlock,
  shouldShowField,
  TextWithHighlightedUrls,
  WatermarkOverlay,
} from '../CircularCanvasHelpers';
import { AdmissionStamp, TemplateRenderProps } from './TemplateBmet';
import { BackgroundArtwork, HeaderSection } from './TemplateUniversal';

export const TemplateJob = React.memo(function TemplateJob({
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

      <div className="relative z-10 flex-1 flex flex-col px-7 pt-2 pb-2.5">
        {shouldShowField(data, 'memoBar') && (
          <SelectableBlock
            fieldId="memoBar"
            label="স্মারক নং ও তারিখ"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            className="flex items-center justify-between text-[12px] font-semibold text-slate-800 pb-1.5 mb-2"
            style={{ borderBottom: `1px solid ${palette.primary}33` }}
          >
            <span>{data.memoNumber}</span>
            <span>{data.publishDate}</span>
          </SelectableBlock>
        )}

        {data.showAdmissionStamps && shouldShowField(data, 'stamps') && (
          <SelectableBlock
            fieldId="stamps"
            label="আবেদন চলছে স্ট্যাম্প"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'stamps')}
            className="flex items-center justify-around px-10 mb-1.5"
          >
            <AdmissionStamp text={data.stampText || 'আবেদন চলছে'} rotation={-6} scale={0.78} color={palette.accent} />
            <AdmissionStamp text={data.stampText || 'আবেদন চলছে'} rotation={0} scale={0.9} color={palette.accent} />
            <AdmissionStamp text={data.stampText || 'আবেদন চলছে'} rotation={6} scale={0.78} color={palette.accent} />
          </SelectableBlock>
        )}

        {shouldShowField(data, 'pillBadge') && (
          <SelectableBlock
            fieldId="pillBadge"
            label="নিয়োগ শিরোনাম"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'pillBadge')}
            className="mb-2 flex flex-col items-center text-center"
          >
            <div
              className="px-8 py-1 font-extrabold text-[18px] tracking-wide shadow-sm"
              style={{
                backgroundColor: palette.pillBg,
                color: palette.pillText,
                borderRadius: `${Math.max(4, data.borderConfig.sectionRadius * 2)}px`,
              }}
            >
              {data.jobHeadline || data.pillBannerText}
            </div>
            {data.jobSubHeadline && (
              <p className="mt-1 text-[13px] font-bold" style={{ color: palette.primary }}>
                {data.jobSubHeadline}
              </p>
            )}
          </SelectableBlock>
        )}

        {shouldShowField(data, 'description') && (
          <SelectableBlock
            fieldId="description"
            label="নিয়োগ বিজ্ঞপ্তির সূচনা"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'description')}
            className="w-full px-4 py-2 text-justify font-medium shadow-sm"
            style={{
              backgroundColor: palette.bannerBg,
              color: palette.bannerText,
              fontSize: '13.2px',
              lineHeight: '1.55',
              borderRadius: `${data.borderConfig.sectionRadius}px`,
            }}
          >
            {data.descriptionText}
          </SelectableBlock>
        )}

        {/* Deadline & Fee Quick Strip */}
        <div
          className="mt-2 px-3 py-1.5 bg-white/95 flex flex-wrap items-center justify-between gap-2 text-[11.8px] font-semibold"
          style={{
            border: `${tbWidth}px solid ${tbColor}`,
            borderRadius: `${data.borderConfig.sectionRadius}px`,
          }}
        >
          <span>
            <strong style={{ color: palette.primary }}>আবেদনের শেষ সময়:</strong> {data.jobDeadlineText}
          </span>
          <span>
            <strong style={{ color: palette.secondary }}>আবেদন ফি:</strong> {data.jobApplicationFee}
          </span>
        </div>

        {/* Job Posts Table */}
        {shouldShowField(data, 'courses') && (
          <SelectableBlock
            fieldId="courses"
            label="পদের তালিকা টেবিল"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'courses')}
            className="mt-2.5 w-full"
          >
            <table className="w-full border-collapse bg-white text-[12px] tabular-nums">
              <thead>
                <tr style={{ backgroundColor: palette.tableHeadBg, color: palette.tableHeadText }} className="font-extrabold">
                  <th style={cellBorder} className="px-1.5 py-1.5 w-[38px] text-center">ক্র/নং</th>
                  <th style={cellBorder} className="px-2 py-1.5 w-[155px] text-center">পদের নাম ও পদ সংখ্যা</th>
                  <th style={cellBorder} className="px-2 py-1.5 w-[135px] text-center">বেতন স্কেল / সম্মানী</th>
                  <th style={cellBorder} className="px-2 py-1.5 text-center">শিক্ষাগত যোগ্যতা ও অভিজ্ঞতা</th>
                  <th style={cellBorder} className="px-1.5 py-1.5 w-[82px] text-center">বয়সসীমা</th>
                </tr>
              </thead>
              <tbody>
                {data.jobPosts.map((post) => (
                  <tr key={post.id}>
                    <td style={cellBorder} className="px-1.5 py-2 text-center font-semibold">{post.sl}</td>
                    <td style={cellBorder} className="px-2 py-2 text-left">
                      <div className="font-bold text-slate-900 leading-snug">{post.postTitle}</div>
                      <div
                        className="inline-block mt-1 px-1.5 py-0.5 text-[10.5px] font-bold rounded"
                        style={{ backgroundColor: `${palette.primary}15`, color: palette.primary }}
                      >
                        পদ: {post.vacancies}
                      </div>
                    </td>
                    <td style={cellBorder} className="px-2 py-2 text-center font-medium text-[11.5px]">{post.salaryGrade}</td>
                    <td style={cellBorder} className="px-2 py-2 text-left text-[11.5px] leading-snug whitespace-pre-line">{post.qualification}</td>
                    <td style={cellBorder} className="px-1.5 py-2 text-center font-semibold text-[11.5px]">{post.ageLimit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SelectableBlock>
        )}

        {/* Conditions + Application Method & QR */}
        <div
          style={{
            ...cellBorder,
            borderRadius: `${data.borderConfig.sectionRadius}px`,
          }}
          className="mt-2.5 bg-white/95 grid grid-cols-12 text-[11.4px] leading-snug overflow-hidden"
        >
          {shouldShowField(data, 'schedule') && (
            <SelectableBlock
              fieldId="schedule"
              label="আবেদনের শর্তাবলী"
              selectedFieldId={selectedFieldId}
              onSelectField={onSelectField}
              isExporting={isExporting}
              scale={getFieldScale(data, 'schedule')}
              className="col-span-7 flex flex-col"
              style={{ borderRight: `${tbWidth}px solid ${tbColor}` }}
            >
              <div
                className="py-1 px-2.5 font-extrabold text-[12.2px]"
                style={{
                  backgroundColor: palette.tableHeadBg,
                  color: palette.tableHeadText,
                  borderBottom: `${tbWidth}px solid ${tbColor}`,
                }}
              >
                {data.jobConditionsTitle}
              </div>
              <div className="p-2.5 space-y-1.5 font-medium text-slate-900">
                {data.jobConditionsLines.map((line, i) => (
                  <p key={i} className="whitespace-pre-line">
                    <TextWithHighlightedUrls text={line} linkColor={palette.secondary} />
                  </p>
                ))}
              </div>
            </SelectableBlock>
          )}

          <div className="col-span-5 flex flex-col justify-between">
            {shouldShowField(data, 'rules') && (
              <SelectableBlock
                fieldId="rules"
                label="আবেদন দাখিলের পদ্ধতি"
                selectedFieldId={selectedFieldId}
                onSelectField={onSelectField}
                isExporting={isExporting}
                scale={getFieldScale(data, 'rules')}
                className="flex flex-col"
              >
                <div
                  className="py-1 px-2.5 font-extrabold text-[12.2px]"
                  style={{
                    backgroundColor: palette.tableHeadBg,
                    color: palette.tableHeadText,
                    borderBottom: `${tbWidth}px solid ${tbColor}`,
                  }}
                >
                  {data.jobApplyMethodTitle}
                </div>
                <div className="p-2.5 space-y-1.5 font-medium text-slate-900">
                  {data.jobApplyMethodLines.map((line, i) => (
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
                label="বিজ্ঞপ্তি QR Code"
                selectedFieldId={selectedFieldId}
                onSelectField={onSelectField}
                isExporting={isExporting}
                className="pb-2 pt-1 flex flex-col items-center justify-center text-center"
              >
                <QrCodeGraphic url={data.applicationUrl} size={78} />
                <p className="mt-1 text-[10px] font-bold text-slate-800">{data.qrCaption}</p>
              </SelectableBlock>
            )}
          </div>
        </div>

        {data.specialNote && shouldShowField(data, 'specialNote') && (
          <SelectableBlock
            fieldId="specialNote"
            label="বিশেষ দ্রষ্টব্য"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'specialNote')}
            className="mt-auto pt-1.5"
          >
            <p className="text-center font-extrabold text-[12px] text-slate-900">{data.specialNote}</p>
          </SelectableBlock>
        )}
      </div>

      {(shouldShowField(data, 'contact') || shouldShowField(data, 'principal')) && (
        <div
          className="relative z-10 w-full px-7 py-2.5 flex items-center justify-between shrink-0"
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
          ) : (
            <div />
          )}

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
