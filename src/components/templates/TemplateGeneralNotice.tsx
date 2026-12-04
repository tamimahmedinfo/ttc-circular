import React from 'react';
import { getFontClass, getTemplateById } from '../../data/templates';
import {
  getFieldScale,
  PageBorderOverlay,
  PrincipalSignatureImage,
  SelectableBlock,
  shouldShowField,
  TextWithHighlightedUrls,
  WatermarkOverlay,
} from '../CircularCanvasHelpers';
import { RedPointingHand, TemplateRenderProps } from './TemplateBmet';
import { BackgroundArtwork, HeaderSection } from './TemplateUniversal';

export const TemplateGeneralNotice = React.memo(function TemplateGeneralNotice({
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

      <div className="relative z-10 flex-1 flex flex-col px-8 pt-3 pb-3">
        {shouldShowField(data, 'memoBar') && (
          <SelectableBlock
            fieldId="memoBar"
            label="স্মারক নং ও তারিখ"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            className="flex items-center justify-between text-[12.5px] font-semibold text-slate-800 pb-2 mb-3"
            style={{ borderBottom: `1.5px solid ${palette.primary}33` }}
          >
            <span>{data.memoNumber}</span>
            <span>{data.publishDate}</span>
          </SelectableBlock>
        )}

        {shouldShowField(data, 'pillBadge') && (
          <SelectableBlock
            fieldId="pillBadge"
            label="নোটিশ শিরোনাম"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'pillBadge')}
            className="mb-3 flex justify-center"
          >
            <div
              className="px-9 py-1 font-extrabold text-[19px] tracking-wider shadow-sm"
              style={{
                backgroundColor: palette.pillBg,
                color: palette.pillText,
                borderRadius: `${Math.max(4, data.borderConfig.sectionRadius * 2)}px`,
              }}
            >
              {data.noticeHeadline || data.pillBannerText}
            </div>
          </SelectableBlock>
        )}

        {/* Subject & Reference Box */}
        <div
          className="px-4 py-2.5 bg-white/95 mb-3 space-y-1 text-[13.5px]"
          style={{
            borderLeft: `4px solid ${palette.primary}`,
            borderTop: `1px solid ${palette.primary}25`,
            borderRight: `1px solid ${palette.primary}25`,
            borderBottom: `1px solid ${palette.primary}25`,
            borderRadius: `${data.borderConfig.sectionRadius}px`,
          }}
        >
          <div>
            <strong style={{ color: palette.primary }}>বিষয়: </strong>
            <span className="font-bold text-slate-900">{data.noticeSubject}</span>
          </div>
          {data.noticeReference && (
            <div className="text-[12.5px] text-slate-700">
              <strong>সূত্র: </strong>
              <span>{data.noticeReference}</span>
            </div>
          )}
        </div>

        {/* Body Paragraphs */}
        {shouldShowField(data, 'description') && (
          <SelectableBlock
            fieldId="description"
            label="নোটিশের মূল বক্তব্য"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'description')}
            className="space-y-3 text-[14px] leading-[1.7] text-justify font-medium text-slate-900 bg-white/80 px-4 py-3"
            style={{
              ...cellBorder,
              borderRadius: `${data.borderConfig.sectionRadius}px`,
            }}
          >
            <p>{data.descriptionText}</p>
            {data.noticeBodyParagraphs.map((para, idx) => (
              <p key={idx} className="whitespace-pre-line">
                <TextWithHighlightedUrls text={para} linkColor={palette.secondary} />
              </p>
            ))}
          </SelectableBlock>
        )}

        {/* Notice Schedule / Highlights */}
        {data.noticeScheduleRows.length > 0 && shouldShowField(data, 'schedule') && (
          <SelectableBlock
            fieldId="schedule"
            label="সময়সূচি / নির্দেশনা তালিকা"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'schedule')}
            className="mt-3.5"
          >
            <div
              className="bg-white/95 p-3 space-y-1.5"
              style={{
                ...cellBorder,
                borderRadius: `${data.borderConfig.sectionRadius}px`,
              }}
            >
              {data.noticeScheduleRows.map((item) => (
                <div key={item.id} className="flex items-start text-[13.2px] leading-snug">
                  <div className="w-[235px] shrink-0 flex items-center gap-2 font-bold text-slate-900">
                    <RedPointingHand color={palette.secondary} />
                    <span>{item.label}</span>
                  </div>
                  <div className="flex-1 font-medium text-slate-900">
                    <span className="mr-1.5 font-bold">:</span>
                    <span>{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </SelectableBlock>
        )}

        {/* Principal Signature on Right (Classic Govt Notice Style) */}
        {shouldShowField(data, 'principal') && (
          <div className="mt-6 flex justify-end">
            <SelectableBlock
              fieldId="principal"
              label="অধ্যক্ষের স্বাক্ষর"
              selectedFieldId={selectedFieldId}
              onSelectField={onSelectField}
              isExporting={isExporting}
              scale={getFieldScale(data, 'principal')}
              className="text-center text-[13px] leading-snug min-w-[240px]"
            >
              {data.principalSignatureUrl ? (
                <PrincipalSignatureImage url={data.principalSignatureUrl} onDarkBg={false} />
              ) : (
                <div className="h-7 border-b border-dashed border-slate-400 w-44 mx-auto mb-1" />
              )}
              <div className="font-bold text-[13.5px] text-slate-900">{data.principalName}</div>
              <div className="font-semibold text-slate-800">{data.principalDesignation}</div>
              <div className="text-slate-800">{data.principalInstitute}</div>
              <div className="text-slate-700">{data.principalAddress}</div>
            </SelectableBlock>
          </div>
        )}

        {/* Copy-To / অনুলিপি */}
        {shouldShowField(data, 'copyTo') && data.noticeCopyToList.length > 0 && (
          <SelectableBlock
            fieldId="copyTo"
            label="অনুলিপি তালিকা"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'copyTo')}
            className="mt-auto pt-3 border-t border-slate-300 text-[12px] leading-relaxed text-slate-800"
          >
            <div className="font-bold underline underline-offset-2 mb-1">{data.noticeCopyToTitle}</div>
            <ul className="space-y-0.5 pl-1">
              {data.noticeCopyToList.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </SelectableBlock>
        )}

        {data.specialNote && shouldShowField(data, 'specialNote') && (
          <SelectableBlock
            fieldId="specialNote"
            label="বিশেষ দ্রষ্টব্য"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'specialNote')}
            className="pt-2"
          >
            <p className="text-center font-extrabold text-[12px] text-slate-900">{data.specialNote}</p>
          </SelectableBlock>
        )}
      </div>

      {shouldShowField(data, 'contact') && (
        <div
          className="relative z-10 w-full px-8 py-2 flex items-center justify-between shrink-0 text-[11.5px]"
          style={{
            backgroundColor: palette.footerBg,
            color: palette.footerText,
          }}
        >
          <SelectableBlock
            fieldId="contact"
            label="যোগাযোগ"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'contact')}
            className="flex flex-wrap items-center justify-between w-full gap-2"
          >
            <span className="font-bold">{data.contactHeading}: {data.contactPhone}</span>
            <span>{data.contactAddress}</span>
          </SelectableBlock>
        </div>
      )}
    </div>
  );
});
