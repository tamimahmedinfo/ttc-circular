import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BookmarkCheck,
  Building2,
  Download,
  FileCheck2,
  FilePlus2,
  FolderOpen,
  Layers,
  Lock,
  PenTool,
  Printer,
  QrCode,
  ShieldCheck,
  Sparkles,
  Type,
  Upload,
} from 'lucide-react';
import {
  CircularCategory,
  CircularData,
  SavedCircularRecord,
} from '../types/circular';
import {
  BUILTIN_PRESETS,
  loadSavedInstituteProfile,
  PRESET_DRIVING_BMET,
  PRESET_JOB_TRAINER,
  PRESET_NOTICE_OFFICE_ORDER,
  PRESET_RESULT_MERIT,
  toBanglaDigits,
} from '../data/presets';
import {
  CATEGORY_CATALOG,
  getCategoryInfo,
  getTemplateById,
  getTemplatesByCategory,
  TEMPLATE_CATALOG,
} from '../data/templates';
import { TemplateBmet } from './templates/TemplateBmet';
import { TemplateAsset } from './templates/TemplateAsset';
import { TemplateUniversal } from './templates/TemplateUniversal';
import { TemplateJob } from './templates/TemplateJob';
import { TemplateResult } from './templates/TemplateResult';
import { TemplateGeneralNotice } from './templates/TemplateGeneralNotice';

export type AppViewTarget =
  | 'home'
  | 'editor'
  | 'templates'
  | 'saved'
  | 'guide'
  | 'developer';

interface HomeViewProps {
  currentCircular: CircularData;
  savedList: SavedCircularRecord[];
  onNavigate: (view: AppViewTarget) => void;
  onStartCategory: (category: CircularCategory) => void;
  onLoadPreset: (preset: CircularData) => void;
  onOpenSaved: (record: SavedCircularRecord) => void;
  onOpenTemplatesByCategory: (category: CircularCategory) => void;
  onExportBackup: () => void;
  onImportBackup: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onLockSystem: () => void;
}

const PREVIEW_SAMPLES: Record<CircularCategory, CircularData> = {
  admission: PRESET_DRIVING_BMET,
  job: PRESET_JOB_TRAINER,
  result: PRESET_RESULT_MERIT,
  notice: PRESET_NOTICE_OFFICE_ORDER,
};

const CATEGORY_THEMES: Record<
  CircularCategory,
  {
    topBar: string;
    softBg: string;
    borderHover: string;
    accentText: string;
    buttonBg: string;
    tabBg: string;
    glowBg: string;
  }
> = {
  admission: {
    topBar: 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500',
    softBg: 'bg-emerald-50/75',
    borderHover: 'hover:border-emerald-400',
    accentText: 'text-emerald-700',
    buttonBg: 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700',
    tabBg: 'bg-emerald-600 text-white border-emerald-600',
    glowBg: 'from-emerald-50 via-teal-50/60 to-cyan-50/50 border-emerald-200/80',
  },
  job: {
    topBar: 'bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500',
    softBg: 'bg-blue-50/75',
    borderHover: 'hover:border-blue-400',
    accentText: 'text-blue-700',
    buttonBg: 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700',
    tabBg: 'bg-blue-600 text-white border-blue-600',
    glowBg: 'from-blue-50 via-indigo-50/60 to-sky-50/50 border-blue-200/80',
  },
  result: {
    topBar: 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500',
    softBg: 'bg-amber-50/75',
    borderHover: 'hover:border-amber-400',
    accentText: 'text-amber-700',
    buttonBg: 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700',
    tabBg: 'bg-amber-600 text-white border-amber-600',
    glowBg: 'from-amber-50 via-orange-50/60 to-yellow-50/50 border-amber-200/80',
  },
  notice: {
    topBar: 'bg-gradient-to-r from-rose-500 via-fuchsia-500 to-purple-600',
    softBg: 'bg-rose-50/75',
    borderHover: 'hover:border-rose-400',
    accentText: 'text-rose-700',
    buttonBg: 'bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-700 hover:to-purple-700',
    tabBg: 'bg-rose-600 text-white border-rose-600',
    glowBg: 'from-rose-50 via-fuchsia-50/50 to-purple-50/60 border-rose-200/80',
  },
};

const CAPABILITY_PALETTES = [
  {
    iconBox: 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white',
    numText: 'text-emerald-700',
    cardHover: 'hover:border-emerald-300',
    topStripe: 'bg-gradient-to-r from-emerald-500 to-teal-500',
  },
  {
    iconBox: 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white',
    numText: 'text-blue-700',
    cardHover: 'hover:border-blue-300',
    topStripe: 'bg-gradient-to-r from-blue-600 to-indigo-500',
  },
  {
    iconBox: 'bg-gradient-to-br from-amber-500 to-orange-600 text-white',
    numText: 'text-amber-700',
    cardHover: 'hover:border-amber-300',
    topStripe: 'bg-gradient-to-r from-amber-500 to-orange-500',
  },
  {
    iconBox: 'bg-gradient-to-br from-violet-600 to-purple-600 text-white',
    numText: 'text-violet-700',
    cardHover: 'hover:border-violet-300',
    topStripe: 'bg-gradient-to-r from-violet-600 to-purple-500',
  },
  {
    iconBox: 'bg-gradient-to-br from-cyan-600 to-sky-600 text-white',
    numText: 'text-cyan-700',
    cardHover: 'hover:border-cyan-300',
    topStripe: 'bg-gradient-to-r from-cyan-500 to-sky-500',
  },
  {
    iconBox: 'bg-gradient-to-br from-rose-500 to-pink-600 text-white',
    numText: 'text-rose-700',
    cardHover: 'hover:border-rose-300',
    topStripe: 'bg-gradient-to-r from-rose-500 to-pink-500',
  },
];

function LiveMiniA4Preview({ data }: { data: CircularData }) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState<number>(0.45);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setScale(w / 794);
      }
    };
    updateScale();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateScale);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const renderSheet = () => {
    const props = { data, isExporting: true };
    const tpl = getTemplateById(data.templateId);
    if (tpl.category === 'job') return <TemplateJob {...props} />;
    if (tpl.category === 'result') return <TemplateResult {...props} />;
    if (tpl.category === 'notice') return <TemplateGeneralNotice {...props} />;
    if (data.templateId === 'bmet-single') return <TemplateBmet {...props} />;
    if (data.templateId === 'asset-multi') return <TemplateAsset {...props} />;
    return <TemplateUniversal {...props} />;
  };

  return (
    <div
      ref={frameRef}
      className="relative w-full aspect-[794/1123] overflow-hidden bg-white border border-slate-200 rounded-xl shadow-md"
    >
      <div
        style={{
          width: '794px',
          height: '1123px',
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="pointer-events-none select-none"
      >
        {renderSheet()}
      </div>
    </div>
  );
}

export function HomeView({
  currentCircular,
  savedList,
  onNavigate,
  onStartCategory,
  onLoadPreset,
  onOpenSaved,
  onOpenTemplatesByCategory,
  onExportBackup,
  onImportBackup,
  onLockSystem,
}: HomeViewProps) {
  const [showcaseCat, setShowcaseCat] = useState<CircularCategory>('admission');
  const savedProfile = loadSavedInstituteProfile();
  const showcaseData = PREVIEW_SAMPLES[showcaseCat];
  const showcaseCategoryInfo = getCategoryInfo(showcaseCat);
  const showcaseTheme = CATEGORY_THEMES[showcaseCat];
  const currentCategoryInfo = getCategoryInfo(currentCircular.category);
  const currentTemplateInfo = getTemplateById(currentCircular.templateId);

  const featuredPresets = [
    PRESET_DRIVING_BMET,
    PRESET_JOB_TRAINER,
    PRESET_RESULT_MERIT,
    PRESET_NOTICE_OFFICE_ORDER,
  ];

  const capabilities = [
    {
      num: '০১',
      icon: Type,
      title: 'নিকষ ও স্বয়ংক্রিয় Times New Roman ফন্ট',
      desc: 'সকল বাংলা শিরোনাম ও অনুচ্ছেদ সরকারি নিকষ ফন্টে এবং ইংরেজি লেখা, নম্বর, গ্রেড ও ওয়েব লিংক স্বয়ংক্রিয়ভাবে Times New Roman-এ বিন্যস্ত হয়।',
    },
    {
      num: '০২',
      icon: PenTool,
      title: 'অধ্যক্ষের ডিজিটাল স্বাক্ষর ও ওয়াটারমার্ক',
      desc: 'যেকোনো সার্কুলারে PNG ডিজিটাল স্বাক্ষর যুক্ত করুন এবং কাস্টম টেক্সট বা প্রতিষ্ঠানের লোগো জলছাপ (Opacity নিয়ন্ত্রণসহ) প্রয়োগ করুন।',
    },
    {
      num: '০৩',
      icon: Sparkles,
      title: 'ক্লিক-টু-এডিট ফিল্ড ও অটো-ফিট A4',
      desc: 'লাইভ প্রিভিউর যেকোনো অংশে ক্লিক করে সরাসরি লেখা সম্পাদনা, A-/A+ সাইজ পরিবর্তন, ফিল্ড লুকানো এবং ১-ক্লিকে A4 পৃষ্ঠায় ফিট করুন।',
    },
    {
      num: '০৪',
      icon: QrCode,
      title: 'বাল্ক রোল গ্রিড ও স্বয়ংক্রিয় QR কোড',
      desc: 'ভর্তি ফলাফলের জন্য কমা বা স্পেস দিয়ে রোল নম্বর পেস্ট করে মুহূর্তেই ব্যাজ গ্রিড এবং অনলাইন আবেদনের স্ক্যানযোগ্য QR কোড তৈরি করুন।',
    },
    {
      num: '০৫',
      icon: BookmarkCheck,
      title: 'প্রতিষ্ঠান ডিফল্ট প্রোফাইল ও JSON ব্যাকআপ',
      desc: 'প্রতিষ্ঠানের নাম, ৩টি লোগো, যোগাযোগ ও স্বাক্ষর একবার ডিফল্ট হিসেবে সেভ করে রাখুন এবং যেকোনো কম্পিউটারে JSON ব্যাকআপ রিস্টোর করুন।',
    },
    {
      num: '০৬',
      icon: Layers,
      title: 'পূর্ণ পেজ বর্ডার ও হাই-রেজ PNG/PDF',
      desc: 'একক, ডাবল, ড্যাশড ও অর্নামেন্টাল কর্নার বর্ডার নিয়ন্ত্রণসহ নোটিশ বোর্ডের A4 প্রিন্ট এবং সোশ্যাল মিডিয়ার জন্য হাই-রেজোলিউশন PNG এক্সপোর্ট।',
    },
  ];

  const recentSaved = savedList.slice(0, 4);

  return (
    <div className="no-print flex-1 flex flex-col bg-[#f8fafc] text-slate-900">
      {/* 1. Colorful Editorial Hero + Live Interactive A4 Showcase */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50/80 via-white to-sky-50/85 border-b border-slate-200">
        {/* Ambient drifting color orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-20 w-80 h-80 rounded-full bg-emerald-300/25 blur-3xl animate-ambient-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-sky-300/25 blur-3xl animate-ambient-reverse"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 right-10 w-72 h-72 rounded-full bg-amber-300/20 blur-3xl animate-ambient-slow"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Editorial Pitch */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <p className="text-xs font-bold tracking-wide text-emerald-700">
                {currentCircular.instituteName || 'ফেঞ্চুগঞ্জ সরকারি কারিগরি প্রশিক্ষণ কেন্দ্র'} · অফিশিয়াল ডকুমেন্ট স্টুডিও
              </p>

              <h1
                className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 leading-[1.2] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                ভর্তি, নিয়োগ, ফলাফল ও দাপ্তরিক নোটিশ তৈরির{' '}
                <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 bg-clip-text text-transparent">
                  পেশাদার A4 ওয়ার্কস্পেস
                </span>
              </h1>

              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                আলাদা ওয়ার্ড বা গ্রাফিক সফটওয়্যারের ঝামেলা ছাড়াই নির্ভুল A4 মাপে প্রাতিষ্ঠানিক সার্কুলার তৈরি করুন।
                নিকষ বাংলা ফন্ট, স্বয়ংক্রিয় Times New Roman ইংরেজি, ডিজিটাল স্বাক্ষর, জলছাপ ও QR কোড সহ সবকিছু প্রস্তুত।
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => onNavigate('editor')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 hover:from-emerald-700 hover:via-teal-700 hover:to-sky-700 rounded-xl shadow-md transition-all cursor-pointer"
                >
                  <FilePlus2 className="w-4 h-4" />
                  <span>সার্কুলার তৈরি শুরু করুন</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => onNavigate('templates')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-indigo-900 bg-white/90 border border-indigo-200 rounded-xl hover:border-indigo-500 hover:bg-indigo-50/60 transition-colors cursor-pointer"
                >
                  <Layers className="w-4 h-4 text-indigo-600" />
                  <span>সব টেমপ্লেট দেখুন ({toBanglaDigits(String(TEMPLATE_CATALOG.length))}টি)</span>
                </motion.button>

                <button
                  type="button"
                  onClick={() => onNavigate('guide')}
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-slate-700 hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  <span>ব্যবহারবিধি ও গাইড</span>
                </button>
              </div>

              {/* Unboxed Metadata Bar */}
              <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-600 tabular-nums">
                <span>
                  <strong className="text-emerald-700 font-bold">{toBanglaDigits(String(TEMPLATE_CATALOG.length))}টি</strong> ডিজাইন টেমপ্লেট
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong className="text-blue-700 font-bold">৪টি</strong> ডকুমেন্ট ক্যাটাগরি
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong className="text-amber-700 font-bold">{toBanglaDigits(String(savedList.length))}টি</strong> সংরক্ষিত ফাইল
                </span>
                <span aria-hidden="true">·</span>
                <span>অফলাইন ব্রাউজার ও Cloudflare রেডি</span>
              </div>
            </div>
          </motion.div>

          {/* Right Live Interactive Circular Preview */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:col-span-5 bg-gradient-to-br ${showcaseTheme.glowBg} border rounded-2xl p-4 flex flex-col justify-between gap-3 transition-colors duration-300 shadow-sm`}
          >
            {/* Category Switcher Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {CATEGORY_CATALOG.map((cat) => {
                const active = showcaseCat === cat.id;
                const catTheme = CATEGORY_THEMES[cat.id];
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setShowcaseCat(cat.id)}
                    className={`px-2.5 py-1.5 text-xs font-bold rounded-lg border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? `${catTheme.tabBg} shadow-xs`
                        : 'bg-white/90 text-slate-700 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {cat.shortLabelBn}
                  </button>
                );
              })}
            </div>

            {/* Scaled Live A4 Specimen */}
            <div className="flex-1 flex items-center justify-center px-2">
              <div className="w-full max-w-[330px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={showcaseCat}
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <LiveMiniA4Preview data={showcaseData} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Preview Footer Action */}
            <div className="pt-2.5 border-t border-slate-200/80 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-900 truncate">
                  {showcaseCategoryInfo.labelBn}
                </div>
                <div className={`text-[11px] font-semibold truncate ${showcaseTheme.accentText}`}>
                  {getTemplateById(showcaseData.templateId).nameBn}
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => onLoadPreset(showcaseData)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white ${showcaseTheme.buttonBg} rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-xs`}
              >
                <span>এই ফরম্যাটে শুরু করুন</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Four Category Quick-Start Hub */}
      <section className="max-w-7xl w-full mx-auto px-6 py-10 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              ক্যাটাগরি অনুযায়ী সার্কুলার তৈরি করুন
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              যেকোনো ধরন নির্বাচন করে সরাসরি প্রস্তুত ডেটা বা নিজস্ব ফরম্যাটে কাজ শুরু করুন।
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('templates')}
            className="text-xs font-bold text-indigo-700 hover:text-indigo-900 underline underline-offset-4 cursor-pointer"
          >
            সকল ক্যাটাগরি ও ডিজাইন দেখুন
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORY_CATALOG.map((cat, idx) => {
            const templates = getTemplatesByCategory(cat.id);
            const firstTpl = templates[0];
            const catTheme = CATEGORY_THEMES[cat.id];
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22, delay: idx * 0.05 }}
                className={`bg-white border border-slate-200 ${catTheme.borderHover} rounded-xl overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md transition-all`}
              >
                <div className={`h-1.5 w-full ${catTheme.topBar}`} />
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        <span
                          className="w-6 h-2 rounded-xs"
                          style={{ backgroundColor: firstTpl.palette.primary }}
                        />
                        <span
                          className="w-3 h-2 rounded-xs"
                          style={{ backgroundColor: firstTpl.palette.secondary }}
                        />
                        <span
                          className="w-2 h-2 rounded-xs"
                          style={{ backgroundColor: firstTpl.palette.accent }}
                        />
                      </div>
                      <span className={`text-[11px] font-bold tabular-nums ${catTheme.accentText}`}>
                        {toBanglaDigits(String(templates.length))}টি ডিজাইন
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900">{cat.labelBn}</h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {cat.descriptionBn}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenTemplatesByCategory(cat.id)}
                      className={`text-xs font-bold ${catTheme.accentText} hover:underline cursor-pointer`}
                    >
                      টেমপ্লেট দেখুন
                    </button>
                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      type="button"
                      onClick={() => onStartCategory(cat.id)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-white ${catTheme.buttonBg} rounded-lg transition-all cursor-pointer shadow-xs`}
                    >
                      <span>এডিটর খুলুন</span>
                      <ArrowRight className="w-3 h-3" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. Resume Work, Recent Saved & Built-in Presets */}
      <section className="max-w-7xl w-full mx-auto px-6 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Current Active Draft + Recent Saved List */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.26 }}
            className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-5 shadow-xs"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    সর্বশেষ কাজ ও সংরক্ষিত সার্কুলার
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    অসমাপ্ত ড্রাফট বা সংরক্ষিত ফাইল এক ক্লিকে খুলুন
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('saved')}
                  className="text-xs font-bold text-emerald-700 hover:text-emerald-900 underline underline-offset-4 cursor-pointer"
                >
                  সব সংরক্ষিত ({toBanglaDigits(String(savedList.length))})
                </button>
              </div>

              {/* Active Working Draft Highlight */}
              <div className="mt-4 p-4 bg-gradient-to-r from-emerald-50 via-teal-50/70 to-sky-50/80 border border-emerald-200 rounded-xl flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-bold text-emerald-800">
                    বর্তমানে সক্রিয় ড্রাফট · {currentCategoryInfo.shortLabelBn} · {currentTemplateInfo.nameBn}
                  </div>
                  <div className="text-sm font-bold text-slate-900 truncate mt-0.5">
                    {currentCircular.savedTitle}
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => onNavigate('editor')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 rounded-lg transition-all whitespace-nowrap cursor-pointer shadow-xs"
                >
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>কাজ চালিয়ে যান</span>
                </motion.button>
              </div>

              {/* Recent Saved Table */}
              <div className="mt-4 divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                {recentSaved.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-500">
                    এখনো কোনো সংরক্ষিত সার্কুলার নেই।
                  </div>
                ) : (
                  recentSaved.map((item) => {
                    const tpl = getTemplateById(item.templateId);
                    const theme = CATEGORY_THEMES[tpl.category];
                    return (
                      <div
                        key={item.id}
                        className="px-4 py-2.5 bg-white hover:bg-slate-50/90 flex items-center justify-between gap-3 transition-colors"
                      >
                        <div className="min-w-0 flex-1 flex items-center gap-2.5">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: tpl.palette.primary }}
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 truncate">
                              {item.savedTitle}
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                              <span className={`font-semibold ${theme.accentText}`}>{tpl.nameBn}</span> ·{' '}
                              {new Date(item.updatedAt).toLocaleDateString('bn-BD')}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenSaved(item)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 rounded-lg hover:bg-emerald-600 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <FolderOpen className="w-3.5 h-3.5" />
                          <span>খুলুন</span>
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Backup & Restore Bar */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-600 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-indigo-600" />
                <span>
                  প্রতিষ্ঠান ডিফল্ট প্রোফাইল:{' '}
                  <strong className="text-slate-900">
                    {savedProfile ? 'সংরক্ষিত আছে' : 'এখনো সেট করা হয়নি'}
                  </strong>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onExportBackup}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50/70 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>ব্যাকআপ (JSON)</span>
                </button>
                <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50/70 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>রিস্টোর</span>
                  <input
                    type="file"
                    accept=".json,application/json"
                    className="hidden"
                    onChange={onImportBackup}
                  />
                </label>
              </div>
            </div>
          </motion.div>

          {/* Right: Ready-Made Presets */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.26, delay: 0.05 }}
            className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    প্রস্তুত নমুনা প্রিসেট (১-ক্লিক শুরু)
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    সবগুলো নমুনা আগে থেকেই পূর্ণাঙ্গ ডেটাসহ সাজানো
                  </p>
                </div>
                <span className="text-xs font-bold text-indigo-700 tabular-nums">
                  {toBanglaDigits(String(BUILTIN_PRESETS.length))}টি প্রিসেট
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {featuredPresets.map((preset) => {
                  const cat = getCategoryInfo(preset.category);
                  const tpl = getTemplateById(preset.templateId);
                  const theme = CATEGORY_THEMES[preset.category];
                  return (
                    <motion.div
                      whileHover={{ x: 2 }}
                      key={preset.id}
                      className={`p-3 border border-slate-200 ${theme.borderHover} rounded-xl transition-all flex items-center justify-between gap-3 bg-gradient-to-r from-white to-slate-50/60`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className={`text-[11px] font-bold ${theme.accentText}`}>
                          {cat.shortLabelBn} · {tpl.nameBn}
                        </div>
                        <div className="text-xs font-bold text-slate-900 truncate mt-0.5">
                          {preset.savedTitle}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onLoadPreset(preset)}
                        className={`px-3 py-1.5 text-xs font-bold text-white ${theme.buttonBg} rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-xs`}
                      >
                        লোড করুন
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('templates')}
              className="w-full py-2.5 text-xs font-bold text-indigo-900 bg-gradient-to-r from-indigo-50 via-sky-50 to-emerald-50 border border-indigo-200 rounded-xl hover:border-indigo-400 transition-colors cursor-pointer"
            >
              সবগুলো প্রিসেট ও ২৮টি ডিজাইন দেখুন →
            </button>
          </motion.div>
        </div>
      </section>

      {/* 4. Colorful Asymmetric Editorial Capabilities Grid */}
      <section className="bg-gradient-to-b from-white via-slate-50/60 to-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-6 space-y-6">
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold text-slate-900">
              পেশাদার ডকুমেন্ট অটোমেশনের প্রধান সুবিধাসমূহ
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              সরকারি ও কারিগরি প্রশিক্ষণ কেন্দ্রের বাস্তব প্রয়োজনের কথা মাথায় রেখে প্রতিটি ফিচার তৈরি করা হয়েছে।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              const palette = CAPABILITY_PALETTES[idx % CAPABILITY_PALETTES.length];
              const colSpan =
                idx === 0 || idx === 3
                  ? 'lg:col-span-5'
                  : idx === 1 || idx === 2
                  ? 'lg:col-span-7'
                  : 'lg:col-span-6';
              return (
                <motion.div
                  key={cap.num}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.22, delay: (idx % 3) * 0.05 }}
                  className={`${colSpan} bg-white border border-slate-200 ${palette.cardHover} rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all`}
                >
                  <div className={`h-1 w-full ${palette.topStripe}`} />
                  <div className="p-5 flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl ${palette.iconBox} flex items-center justify-center shrink-0 shadow-xs`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-extrabold tabular-nums ${palette.numText}`}>
                          {cap.num}.
                        </span>
                        <h3 className="text-sm font-bold text-slate-900">{cap.title}</h3>
                      </div>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        {cap.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Rich Gradient Institutional Footer */}
      <footer className="bg-gradient-to-r from-[#0b1e5b] via-[#0f294a] to-[#064e3b] text-slate-200 border-t border-white/10 mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>TTC Circular Studio · {currentCircular.instituteName}</span>
            </div>
            <p className="text-xs text-slate-300">
              পাসকোড সুরক্ষিত লোকাল ডকুমেন্ট স্টুডিও · সব ডেটা আপনার ব্রাউজারে নিরাপদে সংরক্ষিত থাকে।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            <button
              type="button"
              onClick={() => onNavigate('editor')}
              className="text-slate-200 hover:text-amber-300 transition-colors cursor-pointer"
            >
              এডিটর
            </button>
            <button
              type="button"
              onClick={() => onNavigate('templates')}
              className="text-slate-200 hover:text-amber-300 transition-colors cursor-pointer"
            >
              টেমপ্লেট গ্যালারি
            </button>
            <button
              type="button"
              onClick={() => onNavigate('saved')}
              className="text-slate-200 hover:text-amber-300 transition-colors cursor-pointer"
            >
              সংরক্ষিত তালিকা
            </button>
            <button
              type="button"
              onClick={() => onNavigate('guide')}
              className="text-slate-200 hover:text-amber-300 transition-colors cursor-pointer"
            >
              ব্যবহারবিধি
            </button>
            <button
              type="button"
              onClick={() => onNavigate('developer')}
              className="text-amber-300 hover:text-amber-200 transition-colors cursor-pointer"
            >
              About Developer
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('editor');
                window.setTimeout(() => window.print(), 120);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-900 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-lg hover:from-amber-300 hover:to-yellow-300 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>দ্রুত প্রিন্ট</span>
            </button>
            <button
              type="button"
              onClick={onLockSystem}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-rose-100 bg-rose-900/60 border border-rose-500/40 rounded-lg hover:bg-rose-800/80 transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>লক করুন</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
