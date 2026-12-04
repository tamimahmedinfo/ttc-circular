import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Plus,
  Trash2,
  Wand2,
  Upload,
  Languages,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  SlidersHorizontal,
  Edit3,
  RotateCcw,
  BookmarkCheck,
  Building2,
  Check,
  Droplets,
  PenTool,
} from 'lucide-react';
import {
  AssetCourseRow,
  BanglaFontId,
  BmetCourseRow,
  BorderConfig,
  CircularCategory,
  CircularData,
  CircularTemplateId,
  LogoConfig,
  LogoPresetId,
  OuterBorderStyle,
  SelectableFieldId,
  WatermarkConfig,
} from '../types/circular';
import {
  applyInstituteProfile,
  DEFAULT_WATERMARK,
  generateDescriptionParagraph,
  loadSavedInstituteProfile,
  saveInstituteProfileFromCircular,
  toBanglaDigits,
} from '../data/presets';
import {
  BANGLA_FONTS,
  CATEGORY_CATALOG,
  DEFAULT_BORDER_CONFIG,
  DEFAULT_FIELD_VISIBILITY,
  FIELD_METADATA,
  getTemplateById,
  getTemplatesByCategory,
  TEMPLATE_CATALOG,
} from '../data/templates';
import {
  GeneralNoticeBodyEditorSection,
  GeneralNoticeCopyToEditorSection,
  JobPostsEditorSection,
  JobScheduleEditorSection,
  ResultInstructionsEditorSection,
  ResultListEditorSection,
} from './CategoryFormSections';

export type EditorTab = 'design' | 'fields' | 'project' | 'courses' | 'schedule' | 'footer';

interface CircularEditorProps {
  data: CircularData;
  activeTab: EditorTab;
  onTabChange: (tab: EditorTab) => void;
  selectedFieldId: SelectableFieldId | null;
  onSelectField: (id: SelectableFieldId | null) => void;
  onChange: (updater: (prev: CircularData) => CircularData) => void;
}

const LOGO_OPTIONS: { value: LogoPresetId; label: string }[] = [
  { value: 'ttc-fenchuganj', label: 'ফেঞ্চুগঞ্জ টিটিসি লোগো' },
  { value: 'bd-govt', label: 'বাংলাদেশ সরকার মনোগ্রাম' },
  { value: 'asset-project', label: 'ASSET Project লোগো' },
  { value: 'dte-bmet', label: 'BMET / DTE লোগো' },
  { value: 'custom', label: 'নিজস্ব ছবি আপলোড' },
  { value: 'none', label: 'লোগো ছাড়া' },
];

const OUTER_BORDER_STYLES: { value: OuterBorderStyle; label: string }[] = [
  { value: 'none', label: 'বর্ডার নেই' },
  { value: 'solid', label: 'একক সাধারণ বর্ডার' },
  { value: 'double', label: 'ডাবল ক্লাসিক বর্ডার' },
  { value: 'dashed', label: 'ড্যাশড বর্ডার' },
  { value: 'ornamental', label: 'অর্নামেন্টাল কর্নার ফ্রেম' },
];

export function CircularEditor({
  data,
  activeTab,
  onTabChange,
  selectedFieldId,
  onSelectField,
  onChange,
}: CircularEditorProps) {
  const [profileNotice, setProfileNotice] = useState<string>('');
  const [hasSavedProfile, setHasSavedProfile] = useState<boolean>(() => Boolean(loadSavedInstituteProfile()));

  const flashProfileNotice = (msg: string) => {
    setProfileNotice(msg);
    window.setTimeout(() => setProfileNotice(''), 2400);
  };

  const updateField = <K extends keyof CircularData>(key: K, value: CircularData[K]) => {
    onChange((prev) => ({ ...prev, [key]: value, updatedAt: new Date().toISOString() }));
  };

  const updateBorder = <K extends keyof BorderConfig>(key: K, value: BorderConfig[K]) => {
    onChange((prev) => ({
      ...prev,
      borderConfig: { ...prev.borderConfig, [key]: value },
      updatedAt: new Date().toISOString(),
    }));
  };

  const updateWatermark = <K extends keyof WatermarkConfig>(key: K, value: WatermarkConfig[K]) => {
    onChange((prev) => ({
      ...prev,
      watermark: { ...(prev.watermark ?? DEFAULT_WATERMARK), [key]: value },
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleSaveProfile = () => {
    saveInstituteProfileFromCircular(data);
    setHasSavedProfile(true);
    flashProfileNotice('প্রতিষ্ঠানের ডিফল্ট প্রোফাইল সংরক্ষিত হয়েছে');
  };

  const handleApplyProfile = () => {
    const profile = loadSavedInstituteProfile();
    if (!profile) return;
    onChange((prev) => applyInstituteProfile(prev, profile));
    flashProfileNotice('সংরক্ষিত প্রোফাইল প্রয়োগ করা হয়েছে');
  };

  const handleConvertAllBanglaDigits = () => {
    onChange((prev) => ({
      ...prev,
      memoNumber: toBanglaDigits(prev.memoNumber),
      publishDate: toBanglaDigits(prev.publishDate),
      sessionName: toBanglaDigits(prev.sessionName),
      courseDurationText: toBanglaDigits(prev.courseDurationText),
      descriptionText: toBanglaDigits(prev.descriptionText),
      pillBannerText: toBanglaDigits(prev.pillBannerText),
      specialNote: toBanglaDigits(prev.specialNote),
      jobHeadline: toBanglaDigits(prev.jobHeadline),
      jobSubHeadline: toBanglaDigits(prev.jobSubHeadline),
      jobDeadlineText: toBanglaDigits(prev.jobDeadlineText),
      jobApplicationFee: toBanglaDigits(prev.jobApplicationFee),
      resultHeadline: toBanglaDigits(prev.resultHeadline),
      resultExamTitle: toBanglaDigits(prev.resultExamTitle),
      noticeHeadline: toBanglaDigits(prev.noticeHeadline),
      noticeSubject: toBanglaDigits(prev.noticeSubject),
      noticeReference: toBanglaDigits(prev.noticeReference),
      bmetCourses: prev.bmetCourses.map((c) => ({
        ...c,
        sl: toBanglaDigits(c.sl),
        shift1Seats: toBanglaDigits(c.shift1Seats),
        shift2Seats: toBanglaDigits(c.shift2Seats),
        singleSeatCount: toBanglaDigits(c.singleSeatCount),
        age: toBanglaDigits(c.age),
        remarks: toBanglaDigits(c.remarks),
      })),
      assetCourses: prev.assetCourses.map((c) => ({
        ...c,
        sl: toBanglaDigits(c.sl),
        duration: toBanglaDigits(c.duration),
        seats: toBanglaDigits(c.seats),
        age: toBanglaDigits(c.age),
      })),
      scheduleItems: prev.scheduleItems.map((s) => ({
        ...s,
        value: toBanglaDigits(s.value),
      })),
      jobPosts: prev.jobPosts.map((p) => ({
        ...p,
        sl: toBanglaDigits(p.sl),
        vacancies: toBanglaDigits(p.vacancies),
        ageLimit: toBanglaDigits(p.ageLimit),
      })),
      resultEntries: prev.resultEntries.map((r) => ({
        ...r,
        sl: toBanglaDigits(r.sl),
        meritPosition: toBanglaDigits(r.meritPosition),
      })),
      noticeScheduleRows: prev.noticeScheduleRows.map((r) => ({
        ...r,
        value: toBanglaDigits(r.value),
      })),
      updatedAt: new Date().toISOString(),
    }));
    flashProfileNotice('সকল সংখ্যা বাংলায় রূপান্তরিত হয়েছে');
  };

  const handleSignatureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('principalSignatureUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const selectTemplateDesign = (templateId: CircularTemplateId) => {
    const tpl = getTemplateById(templateId);
    onChange((prev) => ({
      ...prev,
      category: tpl.category,
      templateId,
      borderConfig: prev.borderConfig.useThemeColor
        ? { ...prev.borderConfig, outerColor: tpl.palette.borderDefault }
        : prev.borderConfig,
      updatedAt: new Date().toISOString(),
    }));
  };

  const switchCategory = (category: CircularCategory) => {
    if (data.category === category) return;
    const catTpls = getTemplatesByCategory(category);
    const nextTpl = catTpls[0] ?? TEMPLATE_CATALOG[0];
    onChange((prev) => ({
      ...prev,
      category,
      templateId: nextTpl.id,
      borderConfig: prev.borderConfig.useThemeColor
        ? { ...prev.borderConfig, outerColor: nextTpl.palette.borderDefault }
        : prev.borderConfig,
      updatedAt: new Date().toISOString(),
    }));
  };

  const toggleFieldVisibility = (fieldId: SelectableFieldId) => {
    onChange((prev) => {
      const nextVal = !(prev.fieldVisibility?.[fieldId] !== false);
      const nextVisibility = {
        ...prev.fieldVisibility,
        [fieldId]: nextVal,
      };
      const shouldAutoShowBmetFooter =
        prev.templateId === 'bmet-single' &&
        (fieldId === 'contact' || fieldId === 'principal') &&
        nextVal
          ? true
          : prev.showBmetFooter;
      return {
        ...prev,
        showBmetFooter: shouldAutoShowBmetFooter,
        fieldVisibility: nextVisibility,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const adjustFieldScale = (fieldId: SelectableFieldId, delta: number) => {
    onChange((prev) => {
      const current = prev.fieldScales?.[fieldId] ?? 1;
      const next = Math.max(0.75, Math.min(1.3, Number((current + delta).toFixed(2))));
      return {
        ...prev,
        fieldScales: { ...prev.fieldScales, [fieldId]: next },
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const handleLogoUpload = (
    slot: 'leftLogo' | 'centerLogo' | 'rightLogo',
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField(slot, { preset: 'custom', customUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const renderLogoControl = (
    title: string,
    slot: 'leftLogo' | 'centerLogo' | 'rightLogo',
    config: LogoConfig
  ) => (
    <div className="py-2.5 border-b border-slate-100 last:border-b-0">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">{title}</span>
        <div className="flex items-center gap-1.5">
          <select
            value={config.preset}
            onChange={(e) =>
              updateField(slot, {
                ...config,
                preset: e.target.value as LogoPresetId,
              })
            }
            className="text-xs border border-slate-200 rounded-md px-2 py-1.5 bg-white text-slate-800 focus:outline-none focus:border-slate-900"
          >
            {LOGO_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <label className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-md hover:bg-slate-100 cursor-pointer whitespace-nowrap">
            <Upload className="w-3.5 h-3.5" />
            <span>আপলোড</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleLogoUpload(slot, e)}
            />
          </label>
        </div>
      </div>
    </div>
  );

  // Course CRUD for BMET
  const addBmetRow = () => {
    const nextNum = toBanglaDigits(String(data.bmetCourses.length + 1));
    const newRow: BmetCourseRow = {
      id: `bmet-${Date.now()}`,
      sl: `${nextNum}.`,
      occupation: 'নতুন কোর্সের নাম',
      shift1Seats: '২০ জন',
      shift2Seats: '২০ জন',
      singleSeatCount: '২৪ জন',
      education: 'এসএসসি/সমমান',
      age: '১৮-৪৫ বছর',
      remarks: 'আবেদন সংক্রান্ত শর্তাবলী লিখুন।',
    };
    updateField('bmetCourses', [...data.bmetCourses, newRow]);
  };

  const updateBmetRow = (id: string, patch: Partial<BmetCourseRow>) => {
    updateField(
      'bmetCourses',
      data.bmetCourses.map((r) => (r.id === id ? { ...r, ...patch } : r))
    );
  };

  const removeBmetRow = (id: string) => {
    if (data.bmetCourses.length <= 1) return;
    updateField(
      'bmetCourses',
      data.bmetCourses.filter((r) => r.id !== id)
    );
  };

  // Course CRUD for ASSET
  const addAssetRow = () => {
    const nextNum = toBanglaDigits(String(data.assetCourses.length + 1));
    const newRow: AssetCourseRow = {
      id: `asset-${Date.now()}`,
      sl: nextNum,
      tradeName: 'নতুন ট্রেডের নাম',
      duration: '৩৬০ ঘন্টা / ৩ মাস',
      level: 'BNQF Level-3',
      seats: '২৪',
      education: 'এসএসসি/সমমান',
      age: '১৮-৪৫',
      contact: '01401-891407',
    };
    updateField('assetCourses', [...data.assetCourses, newRow]);
  };

  const updateAssetRow = (id: string, patch: Partial<AssetCourseRow>) => {
    updateField(
      'assetCourses',
      data.assetCourses.map((r) => (r.id === id ? { ...r, ...patch } : r))
    );
  };

  const removeAssetRow = (id: string) => {
    if (data.assetCourses.length <= 1) return;
    updateField(
      'assetCourses',
      data.assetCourses.filter((r) => r.id !== id)
    );
  };

  const addScheduleItem = () => {
    updateField('scheduleItems', [
      ...data.scheduleItems,
      { id: `sch-${Date.now()}`, label: 'নতুন শিরোনাম', value: 'তারিখ ও সময় লিখুন।' },
    ]);
  };

  const moveScheduleItem = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= data.scheduleItems.length) return;
    const next = [...data.scheduleItems];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    updateField('scheduleItems', next);
  };

  const tabLabelsByCategory: Record<CircularCategory, { courses: string; schedule: string; project: string }> = {
    admission: { project: 'প্রতিষ্ঠান ও প্রকল্প', courses: 'কোর্স ও আসন', schedule: 'সময়সূচি ও নিয়ম' },
    job: { project: 'প্রতিষ্ঠান ও নিয়োগ', courses: 'পদের তালিকা', schedule: 'শর্তাবলী ও আবেদন' },
    result: { project: 'প্রতিষ্ঠান ও ফলাফল', courses: 'প্রার্থী / রোল তালিকা', schedule: 'ভর্তি নির্দেশনা' },
    notice: { project: 'প্রতিষ্ঠান ও বিষয়', courses: 'নোটিশ ও সময়সূচি', schedule: 'অনুলিপি তালিকা' },
  };
  const catTabLabels = tabLabelsByCategory[data.category] ?? tabLabelsByCategory.admission;

  const currentTpl = getTemplateById(data.templateId);
  const categoryTemplates = getTemplatesByCategory(data.category);
  const categoryFields = FIELD_METADATA.filter(
    (f) => !f.categories || f.categories.includes(data.category)
  );
  const hiddenCount = categoryFields.filter(
    (f) => data.fieldVisibility?.[f.id] === false
  ).length;

  const tabs: { id: EditorTab; label: string }[] = [
    { id: 'design', label: 'ডিজাইন ও বর্ডার' },
    {
      id: 'fields',
      label:
        hiddenCount > 0
          ? `ফিল্ড সিলেকশন (${toBanglaDigits(String(hiddenCount))} লুকানো)`
          : 'ফিল্ড সিলেকশন',
    },
    { id: 'project', label: catTabLabels.project },
    { id: 'courses', label: catTabLabels.courses },
    { id: 'schedule', label: catTabLabels.schedule },
    { id: 'footer', label: 'যোগাযোগ ও স্বাক্ষর' },
  ];

  return (
    <div className="flex flex-col h-full bg-white border border-slate-200 rounded-lg overflow-hidden">
      {/* Editor Tab Switcher */}
      <div className="border-b border-slate-200 bg-slate-50 px-2.5 pt-2 flex items-center gap-1 overflow-x-auto workspace-scroll shrink-0">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`px-2.5 py-2 text-xs font-semibold rounded-t-md border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-white text-slate-900 border-slate-900'
                  : 'text-slate-600 border-transparent hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Form Body */}
      <div className="flex-1 overflow-y-auto workspace-scroll p-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="space-y-5"
          >
        {activeTab === 'design' && (
          <>
            {/* Category Switcher */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold text-slate-900">ক্যাটাগরি নির্বাচন করুন</h3>
                <span className="text-[11px] text-slate-500">৪টি ধরন</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORY_CATALOG.map((cat) => {
                  const activeCat = data.category === cat.id;
                  const count = getTemplatesByCategory(cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => switchCategory(cat.id)}
                      className={`px-2.5 py-2 rounded-md border text-left transition-colors ${
                        activeCat
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold truncate">{cat.shortLabelBn}</span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                            activeCat ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {toBanglaDigits(String(count))}টি
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Templates Picker for Active Category */}
            <div className="pt-3 border-t border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold text-slate-900">
                  ডিজাইন টেমপ্লেট ({currentTpl.nameBn})
                </h3>
                <span className="text-[11px] text-slate-500">
                  {toBanglaDigits(String(categoryTemplates.length))}টি ডিজাইন
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 max-h-[240px] overflow-y-auto workspace-scroll pr-1">
                {categoryTemplates.map((tpl) => {
                  const selected = data.templateId === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => selectTemplateDesign(tpl.id)}
                      className={`p-2 text-left rounded-md border transition-colors flex items-start gap-2.5 ${
                        selected
                          ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                          : 'border-slate-200 bg-white hover:border-slate-400'
                      }`}
                    >
                      <div
                        className="w-7 h-9 rounded-sm border border-slate-300 shrink-0 overflow-hidden flex flex-col"
                        style={{ backgroundColor: tpl.palette.canvas }}
                      >
                        <div className="h-3 w-full" style={{ backgroundColor: tpl.palette.primary }} />
                        <div className="h-1 w-full" style={{ backgroundColor: tpl.palette.secondary }} />
                        <div className="flex-1 p-0.5 flex flex-col justify-end">
                          <div className="h-1 w-full rounded-xs" style={{ backgroundColor: tpl.palette.accent }} />
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-900 truncate">{tpl.nameBn}</div>
                        <div className="text-[10.5px] text-slate-500 truncate mt-0.5">{tpl.conceptTag}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bangla Font Selector (Nikosh + Others) */}
            <div className="pt-3 border-t border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold text-slate-900">বাংলা ফন্ট নির্বাচন (নিকষ সহ)</h3>
                <span className="text-[10.5px] font-medium text-emerald-700 font-times-en">
                  English: Auto Times New Roman
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {BANGLA_FONTS.map((f) => {
                  const active = data.fontFamily === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => updateField('fontFamily', f.id as BanglaFontId)}
                      className={`p-2.5 rounded-md border text-left transition-colors ${
                        active
                          ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                          : 'border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <div className={`text-xs font-bold text-slate-900 ${f.cssClass}`}>{f.label}</div>
                      <div className="text-[10.5px] text-slate-500 mt-0.5">{f.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Full Border Control */}
            <div className="pt-3 border-t border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>বর্ডার কন্ট্রোল (পেজ ও টেবিল)</span>
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    updateField('borderConfig', {
                      ...DEFAULT_BORDER_CONFIG,
                      outerColor: currentTpl.palette.borderDefault,
                    })
                  }
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 hover:text-slate-900"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>রিসেট</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    পেজ আউটার বর্ডার স্টাইল
                  </label>
                  <select
                    value={data.borderConfig.outerStyle}
                    onChange={(e) => updateBorder('outerStyle', e.target.value as OuterBorderStyle)}
                    className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md bg-white"
                  >
                    {OUTER_BORDER_STYLES.map((st) => (
                      <option key={st.value} value={st.value}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    বর্ডার কালার
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={
                        data.borderConfig.useThemeColor
                          ? currentTpl.palette.borderDefault
                          : data.borderConfig.outerColor
                      }
                      onChange={(e) => {
                        onChange((prev) => ({
                          ...prev,
                          borderConfig: {
                            ...prev.borderConfig,
                            useThemeColor: false,
                            outerColor: e.target.value,
                          },
                        }));
                      }}
                      className="w-8 h-7 border border-slate-200 rounded cursor-pointer p-0.5 bg-white"
                    />
                    <label className="inline-flex items-center gap-1.5 text-[11px] text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={data.borderConfig.useThemeColor}
                        onChange={(e) => updateBorder('useThemeColor', e.target.checked)}
                      />
                      <span>থিম কালার</span>
                    </label>
                  </div>
                </div>
              </div>

              {data.borderConfig.outerStyle !== 'none' && (
                <div className="grid grid-cols-3 gap-3 bg-slate-50 p-2.5 rounded-md border border-slate-200">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">
                      পুরুত্ব: {data.borderConfig.outerWidth}px
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={8}
                      value={data.borderConfig.outerWidth}
                      onChange={(e) => updateBorder('outerWidth', Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">
                      মার্জিন: {data.borderConfig.outerInset}px
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={24}
                      value={data.borderConfig.outerInset}
                      onChange={(e) => updateBorder('outerInset', Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">
                      কোণা গোল: {data.borderConfig.outerRadius}px
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={24}
                      value={data.borderConfig.outerRadius}
                      onChange={(e) => updateBorder('outerRadius', Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                </div>
              )}

              {/* Table & Section Borders */}
              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    টেবিল বর্ডার
                  </label>
                  <select
                    value={data.borderConfig.tableBorderWidth}
                    onChange={(e) => updateBorder('tableBorderWidth', Number(e.target.value))}
                    className="w-full px-2 py-1.5 text-xs border border-slate-200 rounded-md bg-white"
                  >
                    <option value={1}>চিকন (1px)</option>
                    <option value={1.5}>মাঝারি (1.5px)</option>
                    <option value={2}>গাঢ় (2px)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    টেবিল বর্ডার কালার
                  </label>
                  <input
                    type="color"
                    value={data.borderConfig.tableBorderColor}
                    onChange={(e) => updateBorder('tableBorderColor', e.target.value)}
                    className="w-full h-[30px] border border-slate-200 rounded cursor-pointer p-0.5 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    বক্স রেডিয়াস
                  </label>
                  <select
                    value={data.borderConfig.sectionRadius}
                    onChange={(e) => updateBorder('sectionRadius', Number(e.target.value))}
                    className="w-full px-2 py-1.5 text-xs border border-slate-200 rounded-md bg-white"
                  >
                    <option value={0}>চৌকো (0px)</option>
                    <option value={4}>হালকা (4px)</option>
                    <option value={8}>মাঝারি (8px)</option>
                    <option value={14}>বেশি গোল (14px)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Page Watermark Control */}
            <div className="pt-3 border-t border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5" />
                  <span>পৃষ্ঠার ওয়াটারমার্ক / জলছাপ</span>
                </h3>
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(data.watermark?.enabled)}
                    onChange={(e) => updateWatermark('enabled', e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  <span>চালু করুন</span>
                </label>
              </div>

              {data.watermark?.enabled && (
                <div className="bg-slate-50 border border-slate-200 rounded-md p-3 space-y-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateWatermark('mode', 'text')}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded border ${
                        data.watermark.mode === 'text'
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      টেক্সট জলছাপ
                    </button>
                    <button
                      type="button"
                      onClick={() => updateWatermark('mode', 'logo')}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded border ${
                        data.watermark.mode === 'logo'
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      প্রতিষ্ঠানের লোগো জলছাপ
                    </button>
                  </div>

                  {data.watermark.mode === 'text' && (
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">
                        জলছাপ টেক্সট
                      </label>
                      <input
                        type="text"
                        value={data.watermark.text}
                        onChange={(e) => updateWatermark('text', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded bg-white"
                      />
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between text-[11px] font-medium text-slate-600 mb-1">
                      <span>জলছাপের স্বচ্ছতা (Opacity)</span>
                      <span className="font-mono-tabular">
                        {Math.round((data.watermark.opacity ?? 0.08) * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.03}
                      max={0.2}
                      step={0.01}
                      value={data.watermark.opacity ?? 0.08}
                      onChange={(e) => updateWatermark('opacity', Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'fields' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xs font-bold text-slate-900">ফিল্ড সিলেকশন, দৃশ্যমানতা ও সাইজ কন্ট্রোল</h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  ডান পাশের প্রিভিউতে যেকোনো অংশে সরাসরি ক্লিক করেও ফিল্ড সিলেক্ট ও এডিট করতে পারবেন।
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  updateField('fieldVisibility', { ...DEFAULT_FIELD_VISIBILITY });
                  updateField('fieldScales', {});
                }}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" />
                <span>সব চালু করুন</span>
              </button>
            </div>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden">
              {categoryFields.map((field) => {
                const visible = data.fieldVisibility?.[field.id] !== false;
                const selected = selectedFieldId === field.id;
                const scale = data.fieldScales?.[field.id] ?? 1;

                return (
                  <div
                    key={field.id}
                    className={`px-3 py-2 flex items-center justify-between gap-2 transition-colors ${
                      selected ? 'bg-sky-50' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <button
                        type="button"
                        onClick={() => toggleFieldVisibility(field.id)}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded border text-[11px] font-semibold cursor-pointer ${
                          visible
                            ? 'text-emerald-700 bg-emerald-50 border-emerald-200 hover:bg-emerald-100'
                            : 'text-indigo-700 bg-indigo-50 border-indigo-200 hover:bg-indigo-600 hover:text-white'
                        }`}
                        title={visible ? 'লুকান' : 'দেখান'}
                      >
                        {visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        <span>{visible ? 'চালু' : 'দেখান'}</span>
                      </button>
                      <span
                        className={`text-xs font-medium truncate ${
                          visible ? 'text-slate-900' : 'text-slate-400 line-through'
                        }`}
                      >
                        {field.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {field.scalable && (
                        <div className="flex items-center border border-slate-200 rounded bg-white text-[11px]">
                          <button
                            type="button"
                            onClick={() => adjustFieldScale(field.id, -0.05)}
                            className="px-1.5 py-0.5 text-slate-600 hover:bg-slate-100"
                            title="ফন্ট ছোট করুন"
                          >
                            A-
                          </button>
                          <span className="px-1 font-mono-tabular text-[10px] text-slate-600">
                            {Math.round(scale * 100)}%
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustFieldScale(field.id, 0.05)}
                            className="px-1.5 py-0.5 text-slate-600 hover:bg-slate-100"
                            title="ফন্ট বড় করুন"
                          >
                            A+
                          </button>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          onSelectField(field.id);
                          onTabChange(field.editorTab);
                        }}
                        className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-slate-700 bg-slate-100 rounded hover:bg-slate-200 whitespace-nowrap"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>এডিট</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'project' && (
          <>
            {/* Institute Profile Save/Apply & Quick Actions */}
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-slate-700" />
                  <span>প্রতিষ্ঠান প্রোফাইল ও দ্রুত টুলস</span>
                </span>
                {profileNotice && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                    <Check className="w-3 h-3" />
                    {profileNotice}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveProfile}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold text-slate-800 bg-white border border-slate-200 rounded hover:border-slate-400"
                >
                  <BookmarkCheck className="w-3.5 h-3.5 text-emerald-700" />
                  <span>ডিফল্ট প্রোফাইল সেভ</span>
                </button>
                <button
                  type="button"
                  onClick={handleApplyProfile}
                  disabled={!hasSavedProfile}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold text-slate-800 bg-white border border-slate-200 rounded hover:border-slate-400 disabled:opacity-40"
                >
                  <Building2 className="w-3.5 h-3.5 text-sky-700" />
                  <span>প্রোফাইল লোড</span>
                </button>
                <button
                  type="button"
                  onClick={handleConvertAllBanglaDigits}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold text-slate-800 bg-white border border-slate-200 rounded hover:border-slate-400"
                >
                  <Languages className="w-3.5 h-3.5 text-slate-700" />
                  <span>পুরো সার্কুলারের সংখ্যা বাংলা করুন</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                সার্কুলার সংরক্ষণের নাম (আপনার রেফারেন্সের জন্য)
              </label>
              <input
                type="text"
                value={data.savedTitle}
                onChange={(e) => updateField('savedTitle', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-slate-900"
              />
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-3">
              <h3 className="text-xs font-bold text-slate-900">প্রতিষ্ঠানের তথ্য</h3>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">সরকার শিরোনাম</label>
                  <input
                    type="text"
                    value={data.govtTitle}
                    onChange={(e) => updateField('govtTitle', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">কার্যালয় শিরোনাম</label>
                  <input
                    type="text"
                    value={data.officeTitle}
                    onChange={(e) => updateField('officeTitle', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">প্রতিষ্ঠানের নাম</label>
                  <input
                    type="text"
                    value={data.instituteName}
                    onChange={(e) => updateField('instituteName', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">ঠিকানা / অবস্থান</label>
                  <input
                    type="text"
                    value={data.instituteLocation}
                    onChange={(e) => updateField('instituteLocation', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                  />
                </div>
                {data.category !== 'admission' && (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">স্মারক নম্বর</label>
                      <input
                        type="text"
                        value={data.memoNumber}
                        onChange={(e) => updateField('memoNumber', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">প্রকাশের তারিখ</label>
                      <input
                        type="text"
                        value={data.publishDate}
                        onChange={(e) => updateField('publishDate', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                      />
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-900">
                  {data.category === 'job'
                    ? 'নিয়োগ শিরোনাম ও সময়সীমা'
                    : data.category === 'result'
                    ? 'ফলাফল শিরোনাম ও পরীক্ষা'
                    : data.category === 'notice'
                    ? 'নোটিশের বিষয় ও সূত্র'
                    : 'প্রকল্প ও সেশনের বিবরণ'}
                </h3>
                <button
                  type="button"
                  onClick={() => updateField('descriptionText', generateDescriptionParagraph(data))}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md hover:bg-emerald-100 whitespace-nowrap"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  <span>স্বয়ংক্রিয় অনুচ্ছেদ তৈরি</span>
                </button>
              </div>

              {data.category === 'admission' && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-slate-600 mb-1">প্রকল্পের নাম</label>
                    <input
                      type="text"
                      value={data.projectName}
                      onChange={(e) => updateField('projectName', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-slate-600 mb-1">বাস্তবায়নকারী সংস্থা / মন্ত্রণালয়</label>
                    <input
                      type="text"
                      value={data.implementingAgency}
                      onChange={(e) => updateField('implementingAgency', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">সেশন</label>
                    <input
                      type="text"
                      value={data.sessionName}
                      onChange={(e) => updateField('sessionName', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">মেয়াদ</label>
                    <input
                      type="text"
                      value={data.courseDurationText}
                      onChange={(e) => updateField('courseDurationText', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">হাইলাইট ব্যাজ টেক্সট</label>
                    <input
                      type="text"
                      value={data.pillBannerText}
                      onChange={(e) => updateField('pillBannerText', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>
                  <div className="flex items-end pb-1">
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={data.showAdmissionStamps}
                        onChange={(e) => updateField('showAdmissionStamps', e.target.checked)}
                        className="rounded border-slate-300"
                      />
                      <span>"ভর্তি চলছে" স্ট্যাম্প দেখান</span>
                    </label>
                  </div>
                </div>
              )}

              {data.category === 'job' && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-slate-600 mb-1">নিয়োগ বিজ্ঞপ্তির মূল শিরোনাম</label>
                    <input
                      type="text"
                      value={data.jobHeadline}
                      onChange={(e) => updateField('jobHeadline', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-slate-600 mb-1">উপ-শিরোনাম (প্রজেক্ট/ধরন)</label>
                    <input
                      type="text"
                      value={data.jobSubHeadline}
                      onChange={(e) => updateField('jobSubHeadline', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">আবেদনের শেষ সময়</label>
                    <input
                      type="text"
                      value={data.jobDeadlineText}
                      onChange={(e) => updateField('jobDeadlineText', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">আবেদন ফি</label>
                    <input
                      type="text"
                      value={data.jobApplicationFee}
                      onChange={(e) => updateField('jobApplicationFee', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={data.showAdmissionStamps}
                        onChange={(e) => updateField('showAdmissionStamps', e.target.checked)}
                        className="rounded border-slate-300"
                      />
                      <span>"আবেদন চলছে" স্ট্যাম্প দেখান</span>
                    </label>
                  </div>
                </div>
              )}

              {data.category === 'result' && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-slate-600 mb-1">ফলাফল শিরোনাম</label>
                    <input
                      type="text"
                      value={data.resultHeadline}
                      onChange={(e) => updateField('resultHeadline', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">পরীক্ষার নাম</label>
                    <input
                      type="text"
                      value={data.resultExamTitle}
                      onChange={(e) => updateField('resultExamTitle', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">সেশন</label>
                    <input
                      type="text"
                      value={data.sessionName}
                      onChange={(e) => updateField('sessionName', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>
                </div>
              )}

              {data.category === 'notice' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">নোটিশ শিরোনাম</label>
                    <input
                      type="text"
                      value={data.noticeHeadline}
                      onChange={(e) => updateField('noticeHeadline', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">সূত্র (ঐচ্ছিক)</label>
                    <input
                      type="text"
                      value={data.noticeReference}
                      onChange={(e) => updateField('noticeReference', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-slate-600 mb-1">বিষয় (Subject)</label>
                    <input
                      type="text"
                      value={data.noticeSubject}
                      onChange={(e) => updateField('noticeSubject', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-medium text-slate-600">মূল বিজ্ঞপ্তি অনুচ্ছেদ</label>
                  <button
                    type="button"
                    onClick={() => updateField('descriptionText', toBanglaDigits(data.descriptionText))}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 hover:text-slate-900"
                  >
                    <Languages className="w-3 h-3" />
                    <span>সংখ্যা বাংলা করুন</span>
                  </button>
                </div>
                <textarea
                  rows={4}
                  value={data.descriptionText}
                  onChange={(e) => updateField('descriptionText', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md leading-relaxed"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100">
              <h3 className="text-xs font-bold text-slate-900 mb-2">লোগো নির্বাচন বা আপলোড</h3>
              {renderLogoControl('বাম পাশের লোগো', 'leftLogo', data.leftLogo)}
              {renderLogoControl('মাঝখানের লোগো', 'centerLogo', data.centerLogo)}
              {renderLogoControl('ডান পাশের লোগো', 'rightLogo', data.rightLogo)}
            </div>
          </>
        )}

        {activeTab === 'courses' && data.category === 'job' && (
          <JobPostsEditorSection data={data} updateField={updateField} />
        )}

        {activeTab === 'courses' && data.category === 'result' && (
          <ResultListEditorSection data={data} updateField={updateField} />
        )}

        {activeTab === 'courses' && data.category === 'notice' && (
          <GeneralNoticeBodyEditorSection data={data} updateField={updateField} />
        )}

        {activeTab === 'courses' && data.category === 'admission' && (
          <>
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-md flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">কোর্স টেবিল মোড:</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => updateField('contentMode', 'bmet-shift')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded ${
                    data.contentMode === 'bmet-shift' ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 border border-slate-200'
                  }`}
                >
                  শিফট / একক কোর্স
                </button>
                <button
                  type="button"
                  onClick={() => updateField('contentMode', 'asset-grid')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded ${
                    data.contentMode === 'asset-grid' ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 border border-slate-200'
                  }`}
                >
                  বহু-ট্রেড (ASSET স্টাইল)
                </button>
              </div>
            </div>

            {data.contentMode === 'bmet-shift' ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={data.useShiftColumns}
                      onChange={(e) => updateField('useShiftColumns', e.target.checked)}
                      className="rounded border-slate-300"
                    />
                    <span>১ম ও ২য় শিফট কলাম আলাদা রাখুন</span>
                  </label>

                  <button
                    type="button"
                    onClick={addBmetRow}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800 whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>নতুন কোর্স যোগ</span>
                  </button>
                </div>

                {data.useShiftColumns && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">শিফট ১ শিরোনাম</label>
                      <input
                        type="text"
                        value={data.shift1Label}
                        onChange={(e) => updateField('shift1Label', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">শিফট ২ শিরোনাম</label>
                      <input
                        type="text"
                        value={data.shift2Label}
                        onChange={(e) => updateField('shift2Label', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  {data.bmetCourses.map((row, index) => (
                    <div key={row.id} className="p-3.5 border border-slate-200 rounded-lg space-y-3 bg-slate-50/50">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800">কোর্স #{toBanglaDigits(String(index + 1))}</span>
                        {data.bmetCourses.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeBmetRow(row.id)}
                            className="inline-flex items-center gap-1 text-xs text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>মুছুন</span>
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-6 gap-2.5">
                        <div className="col-span-1">
                          <label className="block text-[11px] font-medium text-slate-600 mb-1">ক্র.নং</label>
                          <input
                            type="text"
                            value={row.sl}
                            onChange={(e) => updateBmetRow(row.id, { sl: e.target.value })}
                            className="w-full px-2 py-1.5 text-sm border border-slate-200 rounded bg-white"
                          />
                        </div>
                        <div className="col-span-5">
                          <label className="block text-[11px] font-medium text-slate-600 mb-1">অকুপেশন / কোর্সের নাম</label>
                          <textarea
                            rows={2}
                            value={row.occupation}
                            onChange={(e) => updateBmetRow(row.id, { occupation: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded bg-white"
                          />
                        </div>

                        {data.useShiftColumns ? (
                          <>
                            <div className="col-span-3">
                              <label className="block text-[11px] font-medium text-slate-600 mb-1">{data.shift1Label} আসন</label>
                              <input
                                type="text"
                                value={row.shift1Seats}
                                onChange={(e) => updateBmetRow(row.id, { shift1Seats: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded bg-white"
                              />
                            </div>
                            <div className="col-span-3">
                              <label className="block text-[11px] font-medium text-slate-600 mb-1">{data.shift2Label} আসন</label>
                              <input
                                type="text"
                                value={row.shift2Seats}
                                onChange={(e) => updateBmetRow(row.id, { shift2Seats: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded bg-white"
                              />
                            </div>
                          </>
                        ) : (
                          <div className="col-span-2">
                            <label className="block text-[11px] font-medium text-slate-600 mb-1">মোট আসন সংখ্যা</label>
                            <input
                              type="text"
                              value={row.singleSeatCount}
                              onChange={(e) => updateBmetRow(row.id, { singleSeatCount: e.target.value })}
                              className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded bg-white"
                            />
                          </div>
                        )}

                        <div className={data.useShiftColumns ? 'col-span-4' : 'col-span-2'}>
                          <label className="block text-[11px] font-medium text-slate-600 mb-1">শিক্ষাগত যোগ্যতা</label>
                          <input
                            type="text"
                            value={row.education}
                            onChange={(e) => updateBmetRow(row.id, { education: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded bg-white"
                          />
                        </div>
                        <div className="col-span-2">
                          <label className="block text-[11px] font-medium text-slate-600 mb-1">বয়স</label>
                          <input
                            type="text"
                            value={row.age}
                            onChange={(e) => updateBmetRow(row.id, { age: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded bg-white"
                          />
                        </div>
                        <div className="col-span-6">
                          <label className="block text-[11px] font-medium text-slate-600 mb-1">মন্তব্য / শর্তাবলী</label>
                          <textarea
                            rows={3}
                            value={row.remarks}
                            onChange={(e) => updateBmetRow(row.id, { remarks: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={data.mergeDurationColumn}
                      onChange={(e) => updateField('mergeDurationColumn', e.target.checked)}
                      className="rounded border-slate-300"
                    />
                    <span>সব ট্রেডের মেয়াদ একসাথে লম্বালম্বি দেখান</span>
                  </label>

                  <button
                    type="button"
                    onClick={addAssetRow}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800 whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>ট্রেড যোগ</span>
                  </button>
                </div>

                {data.mergeDurationColumn && (
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">সমন্বিত মেয়াদ টেক্সট</label>
                    <input
                      type="text"
                      value={data.mergedDurationText}
                      onChange={(e) => updateField('mergedDurationText', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>
                )}

                <div className="space-y-3">
                  {data.assetCourses.map((row, idx) => (
                    <div key={row.id} className="p-3 border border-slate-200 rounded-lg space-y-2.5 bg-slate-50/50">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800">
                          ট্রেড #{toBanglaDigits(String(idx + 1))}
                        </span>
                        {data.assetCourses.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeAssetRow(row.id)}
                            className="inline-flex items-center gap-1 text-xs text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>মুছুন</span>
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-6 gap-2">
                        <div className="col-span-1">
                          <label className="block text-[11px] font-medium text-slate-600 mb-0.5">ক্র/নং</label>
                          <input
                            type="text"
                            value={row.sl}
                            onChange={(e) => updateAssetRow(row.id, { sl: e.target.value })}
                            className="w-full px-2 py-1 text-xs border border-slate-200 rounded bg-white"
                          />
                        </div>
                        <div className="col-span-5">
                          <label className="block text-[11px] font-medium text-slate-600 mb-0.5">ট্রেড/কোর্সের নাম</label>
                          <input
                            type="text"
                            value={row.tradeName}
                            onChange={(e) => updateAssetRow(row.id, { tradeName: e.target.value })}
                            className="w-full px-2 py-1 text-xs border border-slate-200 rounded bg-white"
                          />
                        </div>
                        {!data.mergeDurationColumn && (
                          <div className="col-span-3">
                            <label className="block text-[11px] font-medium text-slate-600 mb-0.5">মেয়াদ</label>
                            <input
                              type="text"
                              value={row.duration}
                              onChange={(e) => updateAssetRow(row.id, { duration: e.target.value })}
                              className="w-full px-2 py-1 text-xs border border-slate-200 rounded bg-white"
                            />
                          </div>
                        )}
                        <div className={data.mergeDurationColumn ? 'col-span-2' : 'col-span-3'}>
                          <label className="block text-[11px] font-medium text-slate-600 mb-0.5">লেভেল</label>
                          <input
                            type="text"
                            value={row.level}
                            onChange={(e) => updateAssetRow(row.id, { level: e.target.value })}
                            className="w-full px-2 py-1 text-xs border border-slate-200 rounded bg-white"
                          />
                        </div>
                        <div className="col-span-1">
                          <label className="block text-[11px] font-medium text-slate-600 mb-0.5">আসন</label>
                          <input
                            type="text"
                            value={row.seats}
                            onChange={(e) => updateAssetRow(row.id, { seats: e.target.value })}
                            className="w-full px-2 py-1 text-xs border border-slate-200 rounded bg-white"
                          />
                        </div>
                        <div className="col-span-3">
                          <label className="block text-[11px] font-medium text-slate-600 mb-0.5">শিক্ষাগত যোগ্যতা</label>
                          <input
                            type="text"
                            value={row.education}
                            onChange={(e) => updateAssetRow(row.id, { education: e.target.value })}
                            className="w-full px-2 py-1 text-xs border border-slate-200 rounded bg-white"
                          />
                        </div>
                        <div className="col-span-2">
                          <label className="block text-[11px] font-medium text-slate-600 mb-0.5">বয়স</label>
                          <input
                            type="text"
                            value={row.age}
                            onChange={(e) => updateAssetRow(row.id, { age: e.target.value })}
                            className="w-full px-2 py-1 text-xs border border-slate-200 rounded bg-white"
                          />
                        </div>
                        <div className="col-span-4">
                          <label className="block text-[11px] font-medium text-slate-600 mb-0.5">যোগাযোগ নম্বর</label>
                          <input
                            type="text"
                            value={row.contact}
                            onChange={(e) => updateAssetRow(row.id, { contact: e.target.value })}
                            className="w-full px-2 py-1 text-xs font-mono-tabular border border-slate-200 rounded bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === 'schedule' && data.category === 'job' && (
          <JobScheduleEditorSection data={data} updateField={updateField} />
        )}

        {activeTab === 'schedule' && data.category === 'result' && (
          <ResultInstructionsEditorSection data={data} updateField={updateField} />
        )}

        {activeTab === 'schedule' && data.category === 'notice' && (
          <GeneralNoticeCopyToEditorSection data={data} updateField={updateField} />
        )}

        {activeTab === 'schedule' && data.category === 'admission' && (
          <>
            {data.contentMode === 'bmet-shift' ? (
              <div className="space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xs font-bold text-slate-900">সময়সূচি ও ফরম তথ্য</h3>
                    <button
                      type="button"
                      onClick={addScheduleItem}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>সারি যোগ</span>
                    </button>
                  </div>

                  <div className="mb-3">
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">সেকশন শিরোনাম</label>
                    <input
                      type="text"
                      value={data.scheduleSectionTitle}
                      onChange={(e) => updateField('scheduleSectionTitle', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>

                  <div className="space-y-2">
                    {data.scheduleItems.map((item, idx) => (
                      <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
                        <input
                          type="text"
                          value={item.label}
                          onChange={(e) =>
                            updateField(
                              'scheduleItems',
                              data.scheduleItems.map((s) =>
                                s.id === item.id ? { ...s, label: e.target.value } : s
                              )
                            )
                          }
                          className="col-span-5 px-2.5 py-1.5 text-xs font-medium border border-slate-200 rounded-md"
                        />
                        <input
                          type="text"
                          value={item.value}
                          onChange={(e) =>
                            updateField(
                              'scheduleItems',
                              data.scheduleItems.map((s) =>
                                s.id === item.id ? { ...s, value: e.target.value } : s
                              )
                            )
                          }
                          className="col-span-5 px-2.5 py-1.5 text-xs border border-slate-200 rounded-md"
                        />
                        <div className="col-span-2 flex items-center justify-end gap-0.5">
                          <button
                            type="button"
                            onClick={() => moveScheduleItem(idx, -1)}
                            disabled={idx === 0}
                            className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveScheduleItem(idx, 1)}
                            disabled={idx === data.scheduleItems.length - 1}
                            className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateField(
                                'scheduleItems',
                                data.scheduleItems.filter((s) => s.id !== item.id)
                              )
                            }
                            className="p-1 text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xs font-bold text-slate-900">প্রয়োজনীয় কাগজপত্র</h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateField('requiredDocuments', [
                          ...data.requiredDocuments,
                          'নতুন কাগজপত্রের বিবরণ।',
                        ])
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>যোগ</span>
                    </button>
                  </div>

                  <div className="mb-3">
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">রিবন শিরোনাম</label>
                    <input
                      type="text"
                      value={data.documentsSectionTitle}
                      onChange={(e) => updateField('documentsSectionTitle', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                    />
                  </div>

                  <div className="space-y-2">
                    {data.requiredDocuments.map((doc, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={doc}
                          onChange={(e) =>
                            updateField(
                              'requiredDocuments',
                              data.requiredDocuments.map((d, i) => (i === idx ? e.target.value : d))
                            )
                          }
                          className="flex-1 px-2.5 py-1.5 text-xs border border-slate-200 rounded-md"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateField(
                              'requiredDocuments',
                              data.requiredDocuments.filter((_, i) => i !== idx)
                            )
                          }
                          className="p-1.5 text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xs font-bold text-slate-900">ভর্তির তথ্যাদি (বাম কলাম)</h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateField('admissionInfoLines', [
                          ...data.admissionInfoLines,
                          `${toBanglaDigits(String(data.admissionInfoLines.length + 1))}. নতুন তথ্য লিখুন।`,
                        ])
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>সারি যোগ</span>
                    </button>
                  </div>
                  <div className="space-y-2">
                    {data.admissionInfoLines.map((line, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <textarea
                          rows={2}
                          value={line}
                          onChange={(e) =>
                            updateField(
                              'admissionInfoLines',
                              data.admissionInfoLines.map((l, i) => (i === idx ? e.target.value : l))
                            )
                          }
                          className="flex-1 px-2.5 py-1.5 text-xs border border-slate-200 rounded-md leading-relaxed"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateField(
                              'admissionInfoLines',
                              data.admissionInfoLines.filter((_, i) => i !== idx)
                            )
                          }
                          className="p-1.5 text-red-500 hover:text-red-700 mt-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-900">আবেদনের নিয়মাবলী ও QR Code</h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateField('applicationRulesLines', [
                          ...data.applicationRulesLines,
                          `${toBanglaDigits(String(data.applicationRulesLines.length + 1))}. নতুন নিয়ম লিখুন।`,
                        ])
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>নিয়ম যোগ</span>
                    </button>
                  </div>

                  <div className="space-y-2">
                    {data.applicationRulesLines.map((line, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <textarea
                          rows={2}
                          value={line}
                          onChange={(e) =>
                            updateField(
                              'applicationRulesLines',
                              data.applicationRulesLines.map((l, i) => (i === idx ? e.target.value : l))
                            )
                          }
                          className="flex-1 px-2.5 py-1.5 text-xs border border-slate-200 rounded-md leading-relaxed"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateField(
                              'applicationRulesLines',
                              data.applicationRulesLines.filter((_, i) => i !== idx)
                            )
                          }
                          className="p-1.5 text-red-500 hover:text-red-700 mt-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={data.showQrCode}
                        onChange={(e) => updateField('showQrCode', e.target.checked)}
                        className="rounded border-slate-300"
                      />
                      <span>আবেদন লিংকের স্ক্যানযোগ্য QR Code দেখান</span>
                    </label>

                    {data.showQrCode && (
                      <div className="space-y-2">
                        <div>
                          <label className="block text-[11px] font-medium text-slate-600 mb-1">
                            অনলাইন আবেদনের লিংক (URL দিলে QR অটো তৈরি হবে)
                          </label>
                          <input
                            type="url"
                            value={data.applicationUrl}
                            onChange={(e) => updateField('applicationUrl', e.target.value)}
                            className="w-full px-2.5 py-1.5 text-xs font-mono-tabular border border-slate-200 rounded bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-medium text-slate-600 mb-1">QR কোডের নিচের লেখা</label>
                          <input
                            type="text"
                            value={data.qrCaption}
                            onChange={(e) => updateField('qrCaption', e.target.value)}
                            className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded bg-white"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === 'footer' && (
          <div className="space-y-4">
            {data.templateId === 'bmet-single' && (
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer pb-2 border-b border-slate-100 w-full">
                <input
                  type="checkbox"
                  checked={data.showBmetFooter}
                  onChange={(e) => updateField('showBmetFooter', e.target.checked)}
                  className="rounded border-slate-300"
                />
                <span>নিচে যোগাযোগ ও অধ্যক্ষের স্বাক্ষর ব্লক দেখান</span>
              </label>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">বিশেষ দ্রষ্টব্য</label>
              <input
                type="text"
                value={data.specialNote}
                onChange={(e) => updateField('specialNote', e.target.value)}
                className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
              />
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={data.showPdoBanner}
                  onChange={(e) => updateField('showPdoBanner', e.target.checked)}
                  className="rounded border-slate-300"
                />
                <span>সবুজ PDO ট্রেনিং ব্যানার দেখান</span>
              </label>
              {data.showPdoBanner && (
                <input
                  type="text"
                  value={data.pdoBannerText}
                  onChange={(e) => updateField('pdoBannerText', e.target.value)}
                  className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded bg-white"
                />
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
              <div className="col-span-2">
                <h3 className="text-xs font-bold text-slate-900">ভর্তির জন্য যোগাযোগ (বাম পাশ)</h3>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">শিরোনাম</label>
                <input
                  type="text"
                  value={data.contactHeading}
                  onChange={(e) => updateField('contactHeading', e.target.value)}
                  className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">শাখা ও মোবাইল</label>
                <input
                  type="text"
                  value={data.contactPhone}
                  onChange={(e) => updateField('contactPhone', e.target.value)}
                  className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-medium text-slate-600 mb-1">ঠিকানা</label>
                <input
                  type="text"
                  value={data.contactAddress}
                  onChange={(e) => updateField('contactAddress', e.target.value)}
                  className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
              <div className="col-span-2">
                <h3 className="text-xs font-bold text-slate-900">অধ্যক্ষ / কর্তৃপক্ষ (ডান পাশ)</h3>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">অধ্যক্ষের নাম</label>
                <input
                  type="text"
                  value={data.principalName}
                  onChange={(e) => updateField('principalName', e.target.value)}
                  className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">পদবি</label>
                <input
                  type="text"
                  value={data.principalDesignation}
                  onChange={(e) => updateField('principalDesignation', e.target.value)}
                  className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">প্রতিষ্ঠান</label>
                <input
                  type="text"
                  value={data.principalInstitute}
                  onChange={(e) => updateField('principalInstitute', e.target.value)}
                  className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">জেলা/ঠিকানা</label>
                <input
                  type="text"
                  value={data.principalAddress}
                  onChange={(e) => updateField('principalAddress', e.target.value)}
                  className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md"
                />
              </div>

              <div className="col-span-2 p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                    <PenTool className="w-3.5 h-3.5 text-slate-600" />
                    <span>অধ্যক্ষের ডিজিটাল স্বাক্ষর (ঐচ্ছিক PNG/JPG)</span>
                  </span>
                  <label className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded hover:bg-slate-100 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>স্বাক্ষর আপলোড</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleSignatureUpload}
                    />
                  </label>
                </div>

                {data.principalSignatureUrl ? (
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <div className="bg-white border border-slate-200 rounded px-3 py-1.5 inline-flex items-center">
                      <img
                        src={data.principalSignatureUrl}
                        alt="স্বাক্ষর প্রিভিউ"
                        className="max-h-9 w-auto object-contain"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => updateField('principalSignatureUrl', '')}
                      className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>স্বাক্ষর মুছুন</span>
                    </button>
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-500">
                    স্বচ্ছ ব্যাকগ্রাউন্ড (PNG) স্বাক্ষর আপলোড করলে অধ্যক্ষের নামের উপরে স্বাক্ষর প্রদর্শিত হবে।
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
