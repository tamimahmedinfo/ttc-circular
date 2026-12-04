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
import { TemplateRenderProps } from './TemplateBmet';
import { BackgroundArtwork, HeaderSection } from './TemplateUniversal';

function parseRollTokens(raw: string): string[] {
  return raw
    .split(/[\s,;|\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export const TemplateResult = React.memo(function TemplateResult({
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

  const selectedRolls = parseRollTokens(data.resultSelectedRollsText || '');
  const waitingRolls = parseRollTokens(data.resultWaitingRollsText || '');
  const showTable = data.resultDisplayStyle === 'table' || data.resultDisplayStyle === 'both';
  const showRollGrid = data.resultDisplayStyle === 'roll-grid' || data.resultDisplayStyle === 'both';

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

      <div className={`relative z-10 flex-1 flex flex-col ${paddingLeftExtra} pt-2 pb-2.5`}>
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

        {shouldShowField(data, 'pillBadge') && (
          <SelectableBlock
            fieldId="pillBadge"
            label="ফলাফল শিরোনাম"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'pillBadge')}
            className="mb-2 flex flex-col items-center text-center"
          >
            <div
              className="px-7 py-1 font-extrabold text-[17px] tracking-wide shadow-sm"
              style={{
                backgroundColor: palette.pillBg,
                color: palette.pillText,
                borderRadius: `${Math.max(4, data.borderConfig.sectionRadius * 2)}px`,
              }}
            >
              {data.resultHeadline || data.pillBannerText}
            </div>
            {data.resultExamTitle && (
              <p className="mt-1 text-[12.5px] font-bold" style={{ color: palette.primary }}>
                {data.resultExamTitle} · সেশন: {data.sessionName}
              </p>
            )}
          </SelectableBlock>
        )}

        {shouldShowField(data, 'description') && (
          <SelectableBlock
            fieldId="description"
            label="ফলাফল ঘোষণা অনুচ্ছেদ"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'description')}
            className="w-full px-4 py-2 text-justify font-medium shadow-sm"
            style={{
              backgroundColor: palette.bannerBg,
              color: palette.bannerText,
              fontSize: '13.2px',
              lineHeight: '1.52',
              borderRadius: `${data.borderConfig.sectionRadius}px`,
            }}
          >
            {data.descriptionText}
          </SelectableBlock>
        )}

        {/* Result List Table and/or Roll Grid */}
        {shouldShowField(data, 'courses') && (
          <SelectableBlock
            fieldId="courses"
            label="ফলাফল ও মেধা তালিকা"
            selectedFieldId={selectedFieldId}
            onSelectField={onSelectField}
            isExporting={isExporting}
            scale={getFieldScale(data, 'courses')}
            className="mt-2.5 w-full space-y-2.5"
          >
            {showTable && data.resultEntries.length > 0 && (
              <table className="w-full border-collapse bg-white text-[11.8px] tabular-nums">
                <thead>
                  <tr style={{ backgroundColor: palette.tableHeadBg, color: palette.tableHeadText }} className="font-extrabold">
                    <th style={cellBorder} className="px-1.5 py-1.5 w-[38px] text-center">ক্র/নং</th>
                    <th style={cellBorder} className="px-2 py-1.5 w-[82px] text-center">রোল নং</th>
                    <th style={cellBorder} className="px-2 py-1.5 text-left">প্রার্থীর নাম</th>
                    <th style={cellBorder} className="px-2 py-1.5 w-[150px] text-center">ট্রেড / বিভাগ</th>
                    <th style={cellBorder} className="px-1.5 py-1.5 w-[82px] text-center">মেধাক্রম</th>
                    <th style={cellBorder} className="px-1.5 py-1.5 w-[92px] text-center">অবস্থা</th>
                  </tr>
                </thead>
                <tbody>
                  {data.resultEntries.map((row) => {
                    const isWaiting = row.status.includes('অপেক্ষ');
                    return (
                      <tr key={row.id}>
                        <td style={cellBorder} className="px-1.5 py-1.5 text-center font-medium">{row.sl}</td>
                        <td style={cellBorder} className="px-2 py-1.5 text-center font-bold text-slate-900">{row.rollNo}</td>
                        <td style={cellBorder} className="px-2 py-1.5 text-left font-semibold text-slate-900">{row.candidateName}</td>
                        <td style={cellBorder} className="px-2 py-1.5 text-center text-[11.2px]">{row.tradeOrGroup}</td>
                        <td style={cellBorder} className="px-1.5 py-1.5 text-center font-semibold">{row.meritPosition}</td>
                        <td style={cellBorder} className="px-1.5 py-1.5 text-center">
                          <span
                            className={`inline-block px-2 py-0.5 rounded text-[10.5px] font-bold ${
                              isWaiting
                                ? 'bg-amber-100 text-amber-900'
                                : 'bg-emerald-100 text-emerald-900'
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}

            {showRollGrid && (selectedRolls.length > 0 || waitingRolls.length > 0) && (
              <div
                className="bg-white/95 p-2.5 space-y-2"
                style={{
                  ...cellBorder,
                  borderRadius: `${data.borderConfig.sectionRadius}px`,
                }}
              >
                <div className="text-[12px] font-extrabold text-center" style={{ color: palette.primary }}>
                  {data.resultRollSummaryTitle}
                </div>

                {selectedRolls.length > 0 && (
                  <div>
                    <div className="text-[11px] font-bold text-emerald-800 mb-1">
                      মেধা তালিকায় নির্বাচিত রোল নম্বর ({selectedRolls.length} জন):
                    </div>
                    <div className="flex flex-wrap gap-1.5 tabular-nums">
                      {selectedRolls.map((roll, idx) => (
                        <span
                          key={`${roll}-${idx}`}
                          className="px-2 py-0.5 text-[11.5px] font-bold bg-emerald-50 text-emerald-950 border border-emerald-300 rounded"
                        >
                          {roll}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {waitingRolls.length > 0 && (
                  <div className="pt-1 border-t border-slate-200">
                    <div className="text-[11px] font-bold text-amber-900 mb-1">
                      অপেক্ষমাণ তালিকার রোল নম্বর ({waitingRolls.length} জন):
                    </div>
                    <div className="flex flex-wrap gap-1.5 tabular-nums">
                      {waitingRolls.map((roll, idx) => (
                        <span
                          key={`w-${roll}-${idx}`}
                          className="px-2 py-0.5 text-[11.5px] font-bold bg-amber-50 text-amber-950 border border-amber-300 rounded"
                        >
                          {roll}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </SelectableBlock>
        )}

        {/* Admission Instructions + QR */}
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
              label="ভর্তি নির্দেশনাবলী"
              selectedFieldId={selectedFieldId}
              onSelectField={onSelectField}
              isExporting={isExporting}
              scale={getFieldScale(data, 'schedule')}
              className={`${data.showQrCode && shouldShowField(data, 'qr') ? 'col-span-9' : 'col-span-12'} flex flex-col`}
              style={
                data.showQrCode && shouldShowField(data, 'qr')
                  ? { borderRight: `${tbWidth}px solid ${tbColor}` }
                  : undefined
              }
            >
              <div
                className="py-1 px-3 font-extrabold text-[12.2px]"
                style={{
                  backgroundColor: palette.tableHeadBg,
                  color: palette.tableHeadText,
                  borderBottom: `${tbWidth}px solid ${tbColor}`,
                }}
              >
                {data.resultInstructionsTitle}
              </div>
              <div className="p-2.5 space-y-1.5 font-medium text-slate-900">
                {data.resultInstructionsLines.map((line, i) => (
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
              label="ফলাফল ওয়েবসাইট QR"
              selectedFieldId={selectedFieldId}
              onSelectField={onSelectField}
              isExporting={isExporting}
              className="col-span-3 p-2 flex flex-col items-center justify-center text-center"
            >
              <QrCodeGraphic url={data.applicationUrl} size={78} />
              <p className="mt-1 text-[10px] font-bold text-slate-800 leading-tight">{data.qrCaption}</p>
            </SelectableBlock>
          )}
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
