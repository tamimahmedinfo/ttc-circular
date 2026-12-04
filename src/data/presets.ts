import { CircularData, InstituteProfile, WatermarkConfig } from '../types/circular';
import {
  DEFAULT_BORDER_CONFIG,
  DEFAULT_FIELD_VISIBILITY,
  getTemplateById,
} from './templates';

export const DEFAULT_WATERMARK: WatermarkConfig = {
  enabled: false,
  mode: 'text',
  text: 'ফেঞ্চুগঞ্জ সরকারি কারিগরি প্রশিক্ষণ কেন্দ্র',
  opacity: 0.08,
};

const STORAGE_KEY_PROFILE = 'ttc_circular_studio_profile_v1';

export function saveInstituteProfileFromCircular(data: CircularData): void {
  const profile: InstituteProfile = {
    govtTitle: data.govtTitle,
    officeTitle: data.officeTitle,
    instituteName: data.instituteName,
    instituteLocation: data.instituteLocation,
    leftLogo: data.leftLogo,
    centerLogo: data.centerLogo,
    rightLogo: data.rightLogo,
    contactHeading: data.contactHeading,
    contactPhone: data.contactPhone,
    contactAddress: data.contactAddress,
    principalName: data.principalName,
    principalDesignation: data.principalDesignation,
    principalInstitute: data.principalInstitute,
    principalAddress: data.principalAddress,
    principalSignatureUrl: data.principalSignatureUrl,
  };
  try {
    localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
  } catch {
    // ignore storage errors
  }
}

export function loadSavedInstituteProfile(): InstituteProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PROFILE);
    if (!raw) return null;
    return JSON.parse(raw) as InstituteProfile;
  } catch {
    return null;
  }
}

export function applyInstituteProfile(data: CircularData, profile: InstituteProfile): CircularData {
  return {
    ...data,
    ...profile,
    updatedAt: new Date().toISOString(),
  };
}

const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBanglaDigits(input: string): string {
  return input.replace(/[0-9]/g, (d) => BANGLA_DIGITS[Number(d)] ?? d);
}

export function generateDescriptionParagraph(data: CircularData): string {
  const inst = data.instituteName.trim() || 'ফেঞ্চুগঞ্জ সরকারি কারিগরি প্রশিক্ষণ কেন্দ্র';
  const session = data.sessionName.trim() || 'জানুয়ারি-মার্চ ২০২৭ খ্রিঃ';

  if (data.category === 'job') {
    const deadline = data.jobDeadlineText.trim() || 'আগামী ২০/০১/২০২৭ খ্রিঃ';
    return `${inst}-এ বাস্তবায়নাধীন প্রশিক্ষণ কার্যক্রম ও দাপ্তরিক সেবা সুষ্ঠুভাবে পরিচালনার লক্ষ্যে নিম্নবর্ণিত পদে সম্পূর্ণ অস্থায়ী/চুক্তিভিত্তিক জনবল নিয়োগের জন্য বাংলাদেশের প্রকৃত নাগরিকদের নিকট হতে ${deadline} তারিখের মধ্যে আবেদনপত্র আহ্বান করা যাচ্ছে।`;
  }

  if (data.category === 'result') {
    const examTitle = data.resultExamTitle.trim() || 'ভর্তি পরীক্ষা';
    return `${inst}-এ ${session} সেশনে অনুষ্ঠিত ${examTitle}-এ উত্তীর্ণ প্রার্থীদের মধ্য হতে মেধাক্রম ও কোটার ভিত্তিতে নিম্নলিখিত রোল নম্বরধারী প্রার্থীগণকে সাময়িকভাবে নির্বাচিত ও অপেক্ষমাণ তালিকায় অন্তর্ভুক্ত করা হলো।`;
  }

  if (data.category === 'notice') {
    const subject = data.noticeSubject.trim() || 'দাপ্তরিক ও একাডেমিক কার্যক্রম';
    return `এতদ্বারা ${inst}-এর সংশ্লিষ্ট সকল প্রশিক্ষণার্থী, প্রশিক্ষক ও কর্মকর্তা-কর্মচারীবৃন্দের অবগতির জন্য জানানো যাচ্ছে যে, ${subject} সংক্রান্ত নিম্নলিখিত নির্দেশনা যথাযথভাবে অনুসরণের জন্য নির্দেশ প্রদান করা হলো।`;
  }

  if (data.contentMode === 'bmet-shift') {
    const agency = data.implementingAgency.trim() || 'জনশক্তি কর্মসংস্থান ও প্রশিক্ষণ ব্যুরো (বিএমইটি)';
    const project = data.projectName.trim() || 'প্রকল্প';
    const duration = data.courseDurationText.trim() || '০৩ (তিন) মাস মেয়াদী (৩৬০ ঘন্টা)';
    const course = data.primaryCourseName.trim() || 'প্রশিক্ষণ';

    return `দেশে বিদেশে শিক্ষিত ও দক্ষ জনশক্তির চাহিদা পূরণের লক্ষ্যে ${agency} কর্তৃক বাস্তবায়নাধীন “${project}” শীর্ষক প্রকল্পের আওতায় ${inst}ে ${session} সেশনে ${duration} "${course}" কোর্সে প্রশিক্ষণার্থী ভর্তি চলছে।`;
  }

  const agency =
    data.implementingAgency.trim() ||
    'প্রবাসী কল্যাণ ও বৈদেশিক কর্মসংস্থান মন্ত্রণালয়ের অধীন জনশক্তি, কর্মসংস্থান ও প্রশিক্ষণ ব্যুরোর আওতাধীন';
  const project =
    data.projectName.trim() ||
    'শিক্ষা মন্ত্রণালয়ের কারিগরি শিক্ষা অধিদপ্তর কর্তৃক বাস্তবায়নাধীন Accelerating and Strengthening Skills for Economic Transformation (ASSET)';

  return `${agency} ${inst}ে, ${project} প্রকল্পের অর্থায়নে ${session} সেশনে নিম্নবর্ণিত কোর্সে প্রশিক্ষণার্থী ভর্তির জন্য আবেদনপত্র আহ্বান করা যাচ্ছে।`;
}

export function normalizeCircularData(raw: Partial<CircularData>): CircularData {
  const tpl = raw.templateId ? getTemplateById(raw.templateId) : undefined;
  const resolvedCategory = raw.category ?? tpl?.category ?? 'admission';
  const base = raw.templateId === 'asset-multi' ? PRESET_ASSET_MULTI : PRESET_DRIVING_BMET;
  return {
    ...base,
    ...raw,
    category: resolvedCategory,
    contentMode: raw.contentMode ?? (raw.templateId === 'asset-multi' ? 'asset-grid' : 'bmet-shift'),
    fontFamily: raw.fontFamily ?? 'nikosh',
    borderConfig: {
      ...DEFAULT_BORDER_CONFIG,
      ...(raw.borderConfig ?? {}),
    },
    watermark: {
      ...DEFAULT_WATERMARK,
      ...(raw.watermark ?? {}),
    },
    fieldVisibility: {
      ...DEFAULT_FIELD_VISIBILITY,
      ...(raw.fieldVisibility ?? {}),
    },
    fieldScales: {
      ...(raw.fieldScales ?? {}),
    },
    jobPosts: Array.isArray(raw.jobPosts) && raw.jobPosts.length > 0 ? raw.jobPosts : base.jobPosts,
    jobConditionsLines: Array.isArray(raw.jobConditionsLines) ? raw.jobConditionsLines : base.jobConditionsLines,
    jobApplyMethodLines: Array.isArray(raw.jobApplyMethodLines) ? raw.jobApplyMethodLines : base.jobApplyMethodLines,
    resultEntries: Array.isArray(raw.resultEntries) && raw.resultEntries.length > 0 ? raw.resultEntries : base.resultEntries,
    resultInstructionsLines: Array.isArray(raw.resultInstructionsLines) ? raw.resultInstructionsLines : base.resultInstructionsLines,
    noticeBodyParagraphs: Array.isArray(raw.noticeBodyParagraphs) ? raw.noticeBodyParagraphs : base.noticeBodyParagraphs,
    noticeScheduleRows: Array.isArray(raw.noticeScheduleRows) ? raw.noticeScheduleRows : base.noticeScheduleRows,
    noticeCopyToList: Array.isArray(raw.noticeCopyToList) ? raw.noticeCopyToList : base.noticeCopyToList,
  };
}

export const PRESET_DRIVING_BMET: CircularData = {
  id: 'preset-driving-bmet',
  savedTitle: 'ড্রাইভিং প্রশিক্ষণ (BMET) — জানুয়ারি-মার্চ ২০২৭',
  category: 'admission',
  templateId: 'bmet-single',
  contentMode: 'bmet-shift',
  fontFamily: 'nikosh',
  borderConfig: { ...DEFAULT_BORDER_CONFIG },
  watermark: { ...DEFAULT_WATERMARK },
  fieldVisibility: { ...DEFAULT_FIELD_VISIBILITY },
  fieldScales: {},
  updatedAt: new Date().toISOString(),

  govtTitle: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার',
  officeTitle: 'অধ্যক্ষের কার্যালয়',
  instituteName: 'ফেঞ্চুগঞ্জ সরকারি কারিগরি প্রশিক্ষণ কেন্দ্র',
  instituteLocation: 'ফেঞ্চুগঞ্জ, সিলেট',
  memoNumber: 'স্মারক নং- ৪৯.০১.৯১৩৫.০০১.১৮.০০১.২৬-৪১২',
  publishDate: 'তারিখ: ০৪/১২/২০২৬ খ্রিঃ',

  leftLogo: { preset: 'ttc-fenchuganj' },
  centerLogo: { preset: 'bd-govt' },
  rightLogo: { preset: 'dte-bmet' },

  projectName: 'দেশ বিদেশে কর্মসংস্থানের জন্য ড্রাইভিং প্রশিক্ষণ প্রদান',
  implementingAgency: 'জনশক্তি কর্মসংস্থান ও প্রশিক্ষণ ব্যুরো (বিএমইটি)',
  sessionName: 'জানুয়ারি-মার্চ ২০২৭ খ্রিঃ',
  courseDurationText: '০৩ (তিন) মাস মেয়াদী (৩৬০ ঘন্টা)',
  primaryCourseName: 'ড্রাইভিং উইথ অটোমেকানিক্স',

  descriptionText:
    'দেশে বিদেশে শিক্ষিত ও দক্ষ পেশাদার ড্রাইভারের চাহিদা পূরণের লক্ষ্যে জনশক্তি কর্মসংস্থান ও প্রশিক্ষণ ব্যুরো (বিএমইটি) কর্তৃক বাস্তবায়নাধীন “দেশ বিদেশে কর্মসংস্থানের জন্য ড্রাইভিং প্রশিক্ষণ প্রদান” শীর্ষক প্রকল্পের আওতায় ফেঞ্চুগঞ্জ সরকারি কারিগরি প্রশিক্ষণ কেন্দ্রে জানুয়ারি-মার্চ ২০২৭ খ্রিঃ সেশনে ০৩ (তিন) মাস মেয়াদী (৩৬০ ঘন্টা) "ড্রাইভিং উইথ অটোমেকানিক্স" কোর্সে প্রশিক্ষণার্থী ভর্তি চলছে।',

  showAdmissionStamps: true,
  stampText: 'ভর্তি চলছে',
  useShiftColumns: true,
  shift1Label: '১ম শিফট',
  shift2Label: '২য় শিফট',
  bmetCourses: [
    {
      id: 'bmet-row-1',
      sl: '১.',
      occupation: 'ড্রাইভিং উইথ\nঅটোমেকানিক্স',
      shift1Seats: '২০ জন',
      shift2Seats: '২০ জন',
      singleSeatCount: '৪০ জন',
      education: 'নূন্যতম ৮ম শ্রেণী\nপাশ/সমমান',
      age: '২১-৪৫ বছর',
      remarks:
        '১. ইতিপূর্বে কোন টিটিসি হতে ড্রাইভিং প্রশিক্ষণ গ্রহণ করে থাকলে তাদের আবেদন করার প্রয়োজন নেই।\n২. যাদের পূর্বে লার্নার ও ড্রাইভিং লাইসেন্স আছে তাদের আবেদন করার প্রয়োজন নেই।',
    },
  ],
  scheduleSectionTitle: 'ফরম সংগ্রহ ও জমাদানের তথ্যাদি',
  scheduleItems: [
    { id: 'sch-1', label: 'ফরম বিতরণ', value: '০১/১২/২০২৬ ইং (অফিস থেকে সংগ্রহ করতে হবে) ।' },
    { id: 'sch-2', label: 'ফরম জমার শেষ তারিখ', value: '২২/১২/২০২৬ ইং।' },
    { id: 'sch-3', label: 'ভর্তি পরীক্ষা', value: '২৬/১২/২০২৬ ইং।' },
    { id: 'sch-4', label: 'ফলাফল প্রকাশ', value: '২৬/১২/২০২৬ ইং (ফেসবুক পেইজ, ওয়েবসাইট এবং অত্র কেন্দ্রের নোটিশ বোর্ডে) ।' },
    { id: 'sch-5', label: 'ভর্তির তারিখ (মেধা তালিকা হতে)', value: '২৭/১২/২০২৬ থেকে ২৮/১২/২০২৬ ইং পর্যন্ত।' },
    { id: 'sch-6', label: 'অপেক্ষমান হতে ভর্তি', value: '২৯/১২/২০২৬ ইং।' },
    { id: 'sch-7', label: 'ক্লাশ শুরু', value: '০৩/০১/২০২৭ ইং থেকে।' },
  ],
  documentsSectionTitle: 'ভর্তির প্রয়োজনীয় কাগজপত্র:',
  requiredDocuments: [
    'NID/জাতীয় পরিচয়পত্রের অনুলিপি।',
    'সদ্য তোলা পাসপোর্ট সাইজের ছবি ০২ কপি।',
    'শিক্ষাগত যোগ্যতা সনদের অনুলিপি।',
    'বিদেশ ফেরত হলে প্রমাণপত্রের অনুলিপি।',
    'পাসপোর্ট থাকলে পাসপোর্ট এর কপি।',
  ],
  showBmetFooter: false,

  pillBannerText: 'সম্পূর্ণ বিনা খরচে প্রশিক্ষণ',
  mergeDurationColumn: true,
  mergedDurationText: '৩৬০ ঘন্টা / ৩ মাস',
  assetCourses: [
    {
      id: 'asset-row-1',
      sl: '১',
      tradeName: 'কম্পিউটার অপারেশন',
      duration: '৩৬০ ঘন্টা / ৩ মাস',
      level: 'BNQF Level-3',
      seats: '২৪',
      education: 'এসএসসি/সমমান',
      age: '১৮-৪৫',
      contact: '01736-774742',
    },
    {
      id: 'asset-row-2',
      sl: '২',
      tradeName: 'মোটর ড্রাইভিং',
      duration: '৩৬০ ঘন্টা / ৩ মাস',
      level: 'BNQF Level-3',
      seats: '২৪',
      education: 'জেএসসি/সমমান',
      age: '২১-৪৫',
      contact: '01923-296718',
    },
  ],
  admissionInfoTitle: 'ভর্তির তথ্যাদি',
  admissionInfoLines: [
    '১. ফরম বিতরণ ও জমা: ০১/১২/২০২৬ থেকে ২২/১২/২০২৬ ইং পর্যন্ত অফিস চলাকালীন সময়ে।',
    '২. ভর্তি পরীক্ষা ও ফলাফল: ২৬/১২/২০২৬ ইং।',
    '৩. ক্লাশ শুরু: ০৩/০১/২০২৭ ইং থেকে।',
  ],
  applicationUrl: 'https://employee.oep.gov.bd/employee/registration',
  applicationRulesTitle: 'আবেদনের নিয়মাবলী',
  applicationRulesLines: [
    '১. নির্ধারিত আবেদন ফরম সরাসরি অফিস থেকে সংগ্রহ করে প্রয়োজনীয় কাগজপত্রসহ জমা দিতে হবে।',
    '২. বিস্তারিত তথ্য কেন্দ্রের নোটিশ বোর্ড ও ওয়েবসাইটে পাওয়া যাবে।',
  ],
  qrCaption: 'আবেদনের জন্য QR Code টি স্ক্যান করুন',
  showQrCode: true,

  // Job Circular Defaults
  jobHeadline: 'নিয়োগ বিজ্ঞপ্তি',
  jobSubHeadline: 'দৈনিক হাজিরা / গেস্ট ট্রেইনার ও সহায়ক জনবল নিয়োগ',
  jobDeadlineText: '২৮/১২/২০২৬ খ্রিঃ বিকাল ৫:০০ ঘটিকা',
  jobApplicationFee: 'ফি প্রযোজ্য নয় / অফেরতযোগ্য ৩০০/- টাকা (ট্রেজারি চালান/ব্যাংক ড্রাফট)',
  jobPosts: [
    {
      id: 'job-1',
      sl: '১',
      postTitle: 'গেস্ট ট্রেইনার (কম্পিউটার অপারেশন)',
      vacancies: '০২ জন',
      salaryGrade: 'সরকারি বিধি মোতাবেক সম্মানী (দৈনিক/মাসিক)',
      qualification: 'কম্পিউটার সায়েন্স/প্রকৌশলে ডিপ্লোমা বা স্নাতকসহ NTVQF/BNQF লেভেল-৩ ও সংশ্লিষ্ট কাজে ০২ বছরের বাস্তব অভিজ্ঞতা।',
      ageLimit: 'সর্বোচ্চ ৪০ বছর',
    },
    {
      id: 'job-2',
      sl: '২',
      postTitle: 'ড্রাইভিং ইন্সট্রাক্টর (মোটর ড্রাইভিং)',
      vacancies: '০২ জন',
      salaryGrade: 'প্রকল্প বিধি মোতাবেক মাসিক সম্মানী',
      qualification: 'নূন্যতম এসএসসি/সমমান পাশসহ হালকা ও ভারী পেশাদার ড্রাইভিং লাইসেন্স এবং ০৫ বছরের অভিজ্ঞতা।',
      ageLimit: '২৫-৪৫ বছর',
    },
    {
      id: 'job-3',
      sl: '৩',
      postTitle: 'ল্যাব অ্যাসিস্ট্যান্ট / অফিস সহায়ক',
      vacancies: '০১ জন',
      salaryGrade: '২০তম গ্রেড সমমান সম্মানী',
      qualification: 'নূন্যতম এসএসসি/সমমান পাশ এবং কম্পিউটার ও ইলেকট্রিক্যাল ল্যাব রক্ষণাবেক্ষণে অভিজ্ঞদের অগ্রাধিকার।',
      ageLimit: '১৮-৩০ বছর',
    },
  ],
  jobConditionsTitle: 'আবেদনের শর্তাবলী ও প্রয়োজনীয় কাগজপত্র',
  jobConditionsLines: [
    '১. প্রার্থীকে অবশ্যই বাংলাদেশের স্থায়ী নাগরিক হতে হবে এবং স্বহস্তে লিখিত/কম্পিউটার টাইপকৃত আবেদনপত্র অধ্যক্ষ বরাবর দাখিল করতে হবে।',
    '২. আবেদনপত্রের সাথে সদ্য তোলা পাসপোর্ট সাইজের ০৩ কপি সত্যায়িত ছবি, জাতীয় পরিচয়পত্র, সকল শিক্ষাগত যোগ্যতা ও অভিজ্ঞতার সনদের সত্যায়িত কপি সংযুক্ত করতে হবে।',
    '৩. নির্ধারিত তারিখ ও সময়ের পর প্রাপ্ত কোন আবেদনপত্র গ্রহণযোগ্য হবে না এবং অসম্পূর্ণ আবেদন বাতিল বলে গণ্য হবে।',
    '৪. মৌখিক/ব্যবহারিক পরীক্ষার জন্য কোন প্রকার টিএ/ডিএ প্রদান করা হবে না।',
  ],
  jobApplyMethodTitle: 'আবেদন দাখিলের পদ্ধতি ও সময়সীমা',
  jobApplyMethodLines: [
    '১. আগ্রহী প্রার্থীদের আগামী ২৮/১২/২০২৬ খ্রিঃ বিকাল ৫:০০ ঘটিকার মধ্যে সরাসরি অথবা ডাকযোগে অত্র কেন্দ্রের অফিস শাখায় আবেদন পৌঁছাতে হবে।',
    '২. আবেদন ফরম ও বিস্তারিত তথ্য http://ttc.fenchuganj.sylhet.gov.bd/ ওয়েবসাইটে পাওয়া যাবে।',
  ],

  // Admission Result Defaults
  resultHeadline: 'ভর্তি পরীক্ষার চূড়ান্ত ফলাফল প্রকাশ সংক্রান্ত বিজ্ঞপ্তি',
  resultExamTitle: 'BMET ও ASSET প্রকল্পের ভর্তি পরীক্ষা',
  resultDisplayStyle: 'both',
  resultEntries: [
    { id: 'res-1', sl: '১', rollNo: '10045', candidateName: 'মোঃ তানভীর আহমেদ', tradeOrGroup: 'কম্পিউটার অপারেশন', meritPosition: '১ম', status: 'মেধা তালিকা' },
    { id: 'res-2', sl: '২', rollNo: '10089', candidateName: 'সাদিয়া আফরিন মীম', tradeOrGroup: 'কম্পিউটার অপারেশন', meritPosition: '২য়', status: 'মেধা তালিকা' },
    { id: 'res-3', sl: '৩', rollNo: '10112', candidateName: 'রাশেদুল ইসলাম', tradeOrGroup: 'গ্রাফিক্স ডিজাইন', meritPosition: '১ম', status: 'মেধা তালিকা' },
    { id: 'res-4', sl: '৪', rollNo: '10154', candidateName: 'মোঃ কামরুল হাসান', tradeOrGroup: 'ইলেকট্রিক্যাল', meritPosition: '১ম', status: 'মেধা তালিকা' },
    { id: 'res-5', sl: '৫', rollNo: '10203', candidateName: 'মোঃ জাকারিয়া হোসেন', tradeOrGroup: 'মোটর ড্রাইভিং', meritPosition: '১ম', status: 'মেধা তালিকা' },
    { id: 'res-6', sl: '৬', rollNo: '10248', candidateName: 'ফারহানা আক্তার', tradeOrGroup: 'কম্পিউটার অপারেশন', meritPosition: 'অপেক্ষমাণ-১', status: 'অপেক্ষমাণ' },
    { id: 'res-7', sl: '৭', rollNo: '10277', candidateName: 'মোঃ সোহেল মিয়া', tradeOrGroup: 'মোটর ড্রাইভিং', meritPosition: 'অপেক্ষমাণ-২', status: 'অপেক্ষমাণ' },
  ],
  resultRollSummaryTitle: 'নির্বাচিত ও অপেক্ষমাণ প্রার্থীদের রোল নম্বর সমূহ',
  resultSelectedRollsText: '10045, 10052, 10064, 10089, 10112, 10128, 10154, 10179, 10203, 10215, 10231, 10240',
  resultWaitingRollsText: '10248, 10261, 10277, 10294, 10305',
  resultInstructionsTitle: 'নির্বাচিত প্রার্থীদের ভর্তির জরুরি নির্দেশনাবলী',
  resultInstructionsLines: [
    '১. মেধা তালিকায় নির্বাচিত প্রার্থীদের আগামী ২৭/১২/২০২৬ হতে ২৯/১২/২০২৬ খ্রিঃ তারিখ সকাল ১০:০০ ঘটিকা হতে বিকাল ৪:০০ ঘটিকার মধ্যে স্ব-স্ব ট্রেডে ভর্তি সম্পন্ন করতে হবে।',
    '২. ভর্তির সময় মূল প্রবেশপত্র, জাতীয় পরিচয়পত্র/জন্মনিবন্ধন, মূল শিক্ষাগত সনদ ও ০২ কপি পাসপোর্ট সাইজের ছবি অবশ্যই সাথে আনতে হবে।',
    '৩. নির্ধারিত সময়ের মধ্যে মেধা তালিকা হতে ভর্তি না হলে আসন শূন্য সাপেক্ষে ৩০/১২/২০২৬ খ্রিঃ তারিখ অপেক্ষমাণ তালিকা হতে মেধাক্রম অনুযায়ী ভর্তি করা হবে।',
  ],

  // General / Exam Notice Defaults
  noticeHeadline: 'বিজ্ঞপ্তি',
  noticeSubject: 'জানুয়ারি-মার্চ ২০২৭ সেশনের ওরিয়েন্টেশন ক্লাস ও ব্যবহারিক পরীক্ষার সময়সূচি প্রসঙ্গে',
  noticeReference: 'বিএমইটি/প্রশিক্ষণ/২০২৬/৩৮৭',
  noticeBodyParagraphs: [
    'এতদ্বারা ফেঞ্চুগঞ্জ সরকারি কারিগরি প্রশিক্ষণ কেন্দ্রের সকল ট্রেডের নিয়মিত ও শর্ট কোর্সের প্রশিক্ষণার্থীদের অবগতির জন্য জানানো যাচ্ছে যে, আগামী ০৩/০১/২০২৭ খ্রিঃ রোজ রবিবার সকাল ৯:৩০ ঘটিকায় অত্র কেন্দ্রের অডিটোরিয়ামে নবীন বরণ ও ওরিয়েন্টেশন ক্লাস অনুষ্ঠিত হবে।',
    'সকল ভর্তিচ্ছু ও নিয়মিত প্রশিক্ষণার্থীদের নির্ধারিত ড্রেস কোড ও আইডি কার্ডসহ যথাসময়ে উপস্থিত থাকার জন্য বিশেষভাবে নির্দেশ প্রদান করা হলো।',
  ],
  noticeScheduleRows: [
    { id: 'nt-1', label: 'ওরিয়েন্টেশন ও ক্লাস শুরু', value: '০৩/০১/২০২৭ খ্রিঃ (সকাল ৯:৩০ ঘটিকা)' },
    { id: 'nt-2', label: 'তত্ত্বীয় মূল্যায়ন পরীক্ষা', value: '১৫/০৩/২০২৭ খ্রিঃ (সকাল ১০:০০ ঘটিকা)' },
    { id: 'nt-3', label: 'ব্যবহারিক ও অ্যাসেসমেন্ট', value: '১৮/০৩/২০২৭ হতে ২০/০৩/২০২৭ খ্রিঃ' },
    { id: 'nt-4', label: 'উপস্থিতি বাধ্যতামূলক', value: 'সর্বনিম্ন ৮৫% ক্লাস উপস্থিতি থাকতে হবে।' },
  ],
  noticeCopyToTitle: 'অনুলিপি (সদয় অবগতি ও প্রয়োজনীয় ব্যবস্থা গ্রহণের জন্য):',
  noticeCopyToList: [
    '১. মহাপরিচালক, জনশক্তি কর্মসংস্থান ও প্রশিক্ষণ ব্যুরো (বিএমইটি), ঢাকা।',
    '২. সকল বিভাগীয় প্রধান / চিফ ইন্সট্রাক্টর, অত্র কেন্দ্র।',
    '৩. নোটিশ বোর্ড ও ওয়েবসাইট/ফেসবুক পেজ অ্যাডমিন, অত্র কেন্দ্র।',
    '৪. অফিস নথি।',
  ],

  specialNote: '( বিশেষ দ্রষ্টব্যঃ কর্তৃপক্ষ তারিখ পরিবর্তনের ও পরিমার্জনের অধিকার সংরক্ষণ করেন। )',
  showPdoBanner: false,
  pdoBannerText: 'যারা বিদেশ যাবেন তাদের ০৩ দিনের (PDO) ট্রেনিং এখন ফেঞ্চুগঞ্জ সরকারি কারিগরি প্রশিক্ষণ কেন্দ্রে হচ্ছে।',

  contactHeading: 'ভর্তির জন্য যোগাযোগ',
  contactPhone: '(প্রশিক্ষণ শাখা)- ০১৪০১-৮৯১৪০৭',
  contactAddress: 'ফেঞ্চুগঞ্জ, সিলেট।',
  principalName: 'মোঃ আব্দুর রহিম',
  principalDesignation: 'অধ্যক্ষ',
  principalInstitute: 'ফেঞ্চুগঞ্জ সরকারি কারিগরি প্রশিক্ষণ কেন্দ্র',
  principalAddress: 'ফেঞ্চুগঞ্জ, সিলেট।',
  principalSignatureUrl: '',
};

export const PRESET_ASSET_MULTI: CircularData = {
  ...PRESET_DRIVING_BMET,
  id: 'preset-asset-multi',
  savedTitle: 'ASSET প্রকল্প (৫ ট্রেড) — ফেব্রুয়ারি-এপ্রিল ২০২৬',
  category: 'admission',
  templateId: 'asset-multi',
  contentMode: 'asset-grid',
  fontFamily: 'nikosh',

  instituteLocation: 'ফেঞ্চুগঞ্জ-৩১১৬, সিলেট।',
  leftLogo: { preset: 'ttc-fenchuganj' },
  centerLogo: { preset: 'asset-project' },
  rightLogo: { preset: 'dte-bmet' },

  projectName: 'শিক্ষা মন্ত্রণালয়ের কারিগরি শিক্ষা অধিদপ্তর কর্তৃক বাস্তবায়নাধীন Accelerating and Strengthening Skills for Economic Transformation (ASSET)',
  implementingAgency: 'প্রবাসী কল্যাণ ও বৈদেশিক কর্মসংস্থান মন্ত্রণালয়ের অধীন জনশক্তি, কর্মসংস্থান ও প্রশিক্ষণ ব্যুরোর আওতাধীন',
  sessionName: 'ফেব্রুয়ারি-এপ্রিল/২০২৬ খ্রিঃ',
  courseDurationText: '৩৬০ ঘন্টা / ৩ মাস',
  primaryCourseName: '৫টি কারিগরি ট্রেড',

  descriptionText:
    'প্রবাসী কল্যাণ ও বৈদেশিক কর্মসংস্থান মন্ত্রণালয়ের অধীন জনশক্তি, কর্মসংস্থান ও প্রশিক্ষণ ব্যুরোর আওতাধীন ফেঞ্চুগঞ্জ সরকারি কারিগরি প্রশিক্ষণ কেন্দ্রে, শিক্ষা মন্ত্রণালয়ের কারিগরি শিক্ষা অধিদপ্তর কর্তৃক বাস্তবায়নাধীন Accelerating and Strengthening Skills for Economic Transformation (ASSET) প্রকল্পের অর্থায়নে ফেব্রুয়ারি-এপ্রিল/২০২৬ খ্রিঃ সেশনে নিম্নবর্ণিত কোর্সে প্রশিক্ষণার্থী ভর্তির জন্য আবেদনপত্র আহ্বান করা যাচ্ছে।',

  showAdmissionStamps: false,
  showBmetFooter: true,
  pillBannerText: 'সম্পূর্ণ বিনা খরচে প্রশিক্ষণ',
  mergeDurationColumn: true,
  mergedDurationText: '৩৬০ ঘন্টা / ৩ মাস',
  assetCourses: [
    {
      id: 'asset-1',
      sl: '১',
      tradeName: 'কম্পিউটার অপারেশন',
      duration: '৩৬০ ঘন্টা / ৩ মাস',
      level: 'BNQF Level-3',
      seats: '২৪',
      education: 'এসএসসি/সমমান',
      age: '১৮-৪৫',
      contact: '01736-774742',
    },
    {
      id: 'asset-2',
      sl: '২',
      tradeName: 'গ্রাফিক্স ডিজাইন',
      duration: '৩৬০ ঘন্টা / ৩ মাস',
      level: 'BNQF Level-3',
      seats: '২৪',
      education: 'এসএসসি/সমমান',
      age: '১৮-৪৫',
      contact: '01762-355209',
    },
    {
      id: 'asset-3',
      sl: '৩',
      tradeName: 'ইলেকট্রিক্যাল ইন্সটলেশন অ্যান্ড মেইনটেন্যান্স',
      duration: '৩৬০ ঘন্টা / ৩ মাস',
      level: 'BNQF Level-2',
      seats: '২৪',
      education: 'জেএসসি/সমমান',
      age: '১৮-৪৫',
      contact: '01401-992267',
    },
    {
      id: 'asset-4',
      sl: '৪',
      tradeName: 'মেশিনারি (সিভিল কনস্ট্রাকশন)',
      duration: '৩৬০ ঘন্টা / ৩ মাস',
      level: 'BNQF Level-2',
      seats: '২৪',
      education: 'জেএসসি/সমমান',
      age: '১৮-৪৫',
      contact: '01725-090543',
    },
    {
      id: 'asset-5',
      sl: '৫',
      tradeName: 'মোটর ড্রাইভিং',
      duration: '৩৬০ ঘন্টা / ৩ মাস',
      level: 'BNQF Level-3',
      seats: '২৪',
      education: 'জেএসসি/সমমান',
      age: '২১-৪৫',
      contact: '01923-296718',
    },
  ],
  admissionInfoTitle: 'ভর্তির তথ্যাদি',
  admissionInfoLines: [
    '১. আবেদনের শুরুর তারিখ: ১৭/০১/২০২৬ খ্রিঃ হতে ০৯/০২/২০২৬ খ্রিঃ বিকাল ৫ ঘটিকা পর্যন্ত (শুধুমাত্র অনলাইনে https://employee.oep.gov.bd/employee/registration রেজিস্ট্রেশন পূর্বক অনলাইনে আবেদন করতে হবে)',
    '২. ভর্তি পরীক্ষা: ১০/০২/২০২৬ খ্রিঃ (স্ব-স্ব ট্রেডে সকাল ১০.০০ ঘটিকায়)\n৩. ফলাফল প্রকাশ: ১০/০২/২০২৬ খ্রিঃ বিকাল ৫ ঘটিকায় (ফেঞ্চুগঞ্জ টিটিসি নোটিশ বোর্ড, ফেসবুক পেজ ও ওয়েবসাইটে প্রকাশিত হবে)',
    '৪. নির্বাচিত প্রার্থীদের ভর্তি: ১৪/০২/২০২৬ খ্রিঃ\nস্ব-স্ব ট্রেডে সকাল ১০ ঘটিকা হতে বিকাল ৪ ঘটিকা পর্যন্ত।',
    '৫. অপেক্ষমান তালিকা হতে ভর্তি: শূন্য আসনে ১৫/০২/২০২৬ খ্রিঃ\nসকাল ১১ ঘটিকা হতে বিকাল ৪ ঘটিকা পর্যন্ত।',
    '৬. ক্লাস শুরু: ১৫/০২/২০২৬ খ্রিঃ।',
  ],
  applicationUrl: 'https://employee.oep.gov.bd/employee/registration',
  applicationRulesTitle: 'আবেদনের নিয়মাবলী',
  applicationRulesLines: [
    '১. আবেদনের জন্য বিজ্ঞপ্তির সাথে আপলোড করা ফ্লো চার্ট অনুসরণ করে আবেদন সম্পন্ন করা যাবে।',
    '২. ফেঞ্চুগঞ্জ টিটিসির ওয়েবসাইটে http://ttc.fenchuganj.sylhet.gov.bd/ ফরম/ভর্তির আবেদনের নিয়মাবলী অংশে বিস্তারিত দেয়া আছে।',
  ],
  qrCaption: 'আবেদনের জন্য QR Code টি স্ক্যান করুন',
  showQrCode: true,
  showPdoBanner: true,
};

export const PRESET_SICIP_NEW: CircularData = {
  ...PRESET_ASSET_MULTI,
  id: 'preset-sicip-new',
  savedTitle: 'SICIP প্রকল্প — শিল্প ও অলিভ ডিজাইন',
  templateId: 'olive-industrial',
  contentMode: 'asset-grid',
  fontFamily: 'nikosh',
  borderConfig: {
    ...DEFAULT_BORDER_CONFIG,
    outerStyle: 'double',
    outerWidth: 4,
    outerInset: 10,
    outerColor: '#365314',
    useThemeColor: true,
  },
  projectName: 'অর্থ মন্ত্রণালয়ের Skills for Industry Competitiveness and Innovation Program (SICIP)',
  implementingAgency: 'জনশক্তি কর্মসংস্থান ও প্রশিক্ষণ ব্যুরো (বিএমইটি) ও',
  sessionName: 'এপ্রিল-জুন/২০২৬ খ্রিঃ',
  pillBannerText: 'বিনামূল্যে প্রশিক্ষণ ও ভাতা সুবিধা',
  descriptionText:
    'জনশক্তি কর্মসংস্থান ও প্রশিক্ষণ ব্যুরো (বিএমইটি) কর্তৃক বাস্তবায়নাধীন ও অর্থ মন্ত্রণালয়ের অর্থায়নে পরিচালিত Skills for Industry Competitiveness and Innovation Program (SICIP) প্রকল্পের আওতায় ফেঞ্চুগঞ্জ সরকারি কারিগরি প্রশিক্ষণ কেন্দ্রে এপ্রিল-জুন/২০২৬ খ্রিঃ সেশনে নিম্নবর্ণিত কোর্সসমূহে সম্পূর্ণ বিনা খরচে প্রশিক্ষণার্থী ভর্তি চলছে।',
  assetCourses: [
    {
      id: 'sicip-1',
      sl: '১',
      tradeName: 'ওয়েল্ডিং অ্যান্ড ফেব্রিকেশন',
      duration: '৩৬০ ঘন্টা / ৩ মাস',
      level: 'NSDA Level-2',
      seats: '৩০',
      education: 'অষ্টম শ্রেণী/সমমান',
      age: '১৮-৪০',
      contact: '01401-891407',
    },
    {
      id: 'sicip-2',
      sl: '২',
      tradeName: 'ইলেকট্রিক্যাল ইন্সটলেশন',
      duration: '৩৬০ ঘন্টা / ৩ মাস',
      level: 'NSDA Level-2',
      seats: '৩০',
      education: 'জেএসসি/সমমান',
      age: '১৮-৪০',
      contact: '01401-891407',
    },
  ],
};

export const PRESET_GAZETTE_MONOCHROME: CircularData = {
  ...PRESET_DRIVING_BMET,
  id: 'preset-gazette-official',
  savedTitle: 'জাতীয় গেজেট ফরম্যাট — এমেরাল্ড ও সোনালী',
  category: 'admission',
  templateId: 'emerald-gazette',
  contentMode: 'bmet-shift',
  fontFamily: 'nikosh',
  borderConfig: {
    ...DEFAULT_BORDER_CONFIG,
    outerStyle: 'ornamental',
    outerWidth: 3,
    outerInset: 12,
    outerColor: '#065f46',
    useThemeColor: true,
  },
  showBmetFooter: true,
};

// ===== JOB CIRCULAR PRESETS =====
export const PRESET_JOB_TRAINER: CircularData = {
  ...PRESET_DRIVING_BMET,
  id: 'preset-job-trainer',
  savedTitle: 'গেস্ট ট্রেইনার ও সহায়ক নিয়োগ বিজ্ঞপ্তি — ২০২৬',
  category: 'job',
  templateId: 'job-govt-gazette',
  contentMode: 'asset-grid',
  fontFamily: 'nikosh',
  borderConfig: {
    ...DEFAULT_BORDER_CONFIG,
    outerStyle: 'double',
    outerWidth: 3,
    outerInset: 10,
    outerColor: '#064e3b',
    useThemeColor: true,
  },
  stampText: 'আবেদন চলছে',
  showAdmissionStamps: false,
  pillBannerText: 'জরুরি নিয়োগ বিজ্ঞপ্তি',
  descriptionText:
    'ফেঞ্চুগঞ্জ সরকারি কারিগরি প্রশিক্ষণ কেন্দ্র, সিলেট-এ পরিচালিত বিভিন্ন দক্ষতা উন্নয়ন প্রশিক্ষণ প্রকল্পের আওতায় সম্পূর্ণ অস্থায়ী ও চুক্তিভিত্তিক পদে জনবল নিয়োগের জন্য বাংলাদেশের যোগ্য ও প্রকৃত নাগরিকদের নিকট হতে নির্ধারিত ফরমে আবেদনপত্র আহ্বান করা যাচ্ছে।',
  applicationUrl: 'http://ttc.fenchuganj.sylhet.gov.bd/',
  qrCaption: 'বিজ্ঞপ্তি ও ফরমের জন্য স্ক্যান করুন',
  contactHeading: 'নিয়োগ সংক্রান্ত যোগাযোগ',
};

export const PRESET_JOB_CORPORATE: CircularData = {
  ...PRESET_JOB_TRAINER,
  id: 'preset-job-corporate',
  savedTitle: 'অফিস ও আইটি জনবল নিয়োগ (কর্পোরেট ফ্লায়ার)',
  category: 'job',
  templateId: 'job-corporate-navy',
  borderConfig: {
    ...DEFAULT_BORDER_CONFIG,
    outerStyle: 'solid',
    outerWidth: 2,
    outerInset: 8,
    outerColor: '#1e3a8a',
    useThemeColor: true,
  },
  jobHeadline: 'প্রজেক্ট জনবল নিয়োগ বিজ্ঞপ্তি',
  pillBannerText: 'আবেদন চলছে · শেষ তারিখ ২৮ ডিসেম্বর',
  showAdmissionStamps: true,
};

// ===== ADMISSION RESULT NOTICE PRESETS =====
export const PRESET_RESULT_MERIT: CircularData = {
  ...PRESET_DRIVING_BMET,
  id: 'preset-result-merit',
  savedTitle: 'ভর্তি পরীক্ষার চূড়ান্ত ফলাফল (মেধা ও অপেক্ষমাণ)',
  category: 'result',
  templateId: 'result-official-seal',
  contentMode: 'asset-grid',
  fontFamily: 'nikosh',
  borderConfig: {
    ...DEFAULT_BORDER_CONFIG,
    outerStyle: 'ornamental',
    outerWidth: 3,
    outerInset: 10,
    outerColor: '#006a4e',
    useThemeColor: true,
  },
  showAdmissionStamps: false,
  pillBannerText: 'ভর্তি পরীক্ষার ফলাফল প্রকাশ',
  descriptionText:
    'ফেঞ্চুগঞ্জ সরকারি কারিগরি প্রশিক্ষণ কেন্দ্রে জানুয়ারি-মার্চ ২০২৭ খ্রিঃ সেশনে বিভিন্ন ট্রেডে অনুষ্ঠিত ভর্তি পরীক্ষার ফলাফলের ভিত্তিতে নিম্নবর্ণিত প্রার্থীগণকে মেধা ও অপেক্ষমাণ তালিকায় সাময়িকভাবে নির্বাচিত ঘোষণা করা হলো।',
  applicationUrl: 'http://ttc.fenchuganj.sylhet.gov.bd/',
  qrCaption: 'ওয়েবসাইটে ফলাফল দেখতে স্ক্যান করুন',
  contactHeading: 'ভর্তি শাখা যোগাযোগ',
};

export const PRESET_RESULT_ROLL_GRID: CircularData = {
  ...PRESET_RESULT_MERIT,
  id: 'preset-result-roll-grid',
  savedTitle: 'রোল নম্বর ভিত্তিক ফলাফল নোটিশ (দ্রুত রোল গ্রিড)',
  category: 'result',
  templateId: 'result-roll-grid',
  resultDisplayStyle: 'roll-grid',
  pillBannerText: 'নির্বাচিত রোল নম্বর তালিকা',
  borderConfig: {
    ...DEFAULT_BORDER_CONFIG,
    outerStyle: 'solid',
    outerWidth: 2,
    outerInset: 8,
    outerColor: '#0f766e',
    useThemeColor: true,
  },
};

// ===== GENERAL & EXAM NOTICE PRESETS =====
export const PRESET_NOTICE_OFFICE_ORDER: CircularData = {
  ...PRESET_DRIVING_BMET,
  id: 'preset-notice-office-order',
  savedTitle: 'ওরিয়েন্টেশন ও ক্লাস শুরুর দাপ্তরিক নোটিশ',
  category: 'notice',
  templateId: 'notice-office-order',
  contentMode: 'bmet-shift',
  fontFamily: 'nikosh',
  borderConfig: {
    ...DEFAULT_BORDER_CONFIG,
    outerStyle: 'double',
    outerWidth: 3,
    outerInset: 10,
    outerColor: '#1e293b',
    useThemeColor: true,
  },
  showAdmissionStamps: false,
  pillBannerText: 'অফিস আদেশ / জরুরি বিজ্ঞপ্তি',
  descriptionText:
    'সংশ্লিষ্ট সকলের অবগতির জন্য জানানো যাচ্ছে যে, ফেঞ্চুগঞ্জ সরকারি কারিগরি প্রশিক্ষণ কেন্দ্রের চলমান প্রশিক্ষণ কার্যক্রম ও আসন্ন মূল্যায়ন পরীক্ষা নিম্নবর্ণিত সময়সূচি অনুযায়ী অনুষ্ঠিত হবে।',
  contactHeading: 'অফিস যোগাযোগ',
};

export const PRESET_NOTICE_EXAM_ALERT: CircularData = {
  ...PRESET_NOTICE_OFFICE_ORDER,
  id: 'preset-notice-exam-alert',
  savedTitle: 'পরীক্ষা ও ব্যবহারিক অ্যাসেসমেন্ট নোটিশ',
  category: 'notice',
  templateId: 'notice-exam-alert',
  pillBannerText: 'পরীক্ষার সময়সূচি সংক্রান্ত বিজ্ঞপ্তি',
  noticeHeadline: 'পরীক্ষা সংক্রান্ত জরুরি বিজ্ঞপ্তি',
  noticeSubject: 'আসন্ন তত্ত্বীয় ও ব্যবহারিক অ্যাসেসমেন্ট পরীক্ষায় অংশগ্রহণ প্রসঙ্গে',
  borderConfig: {
    ...DEFAULT_BORDER_CONFIG,
    outerStyle: 'solid',
    outerWidth: 2,
    outerInset: 8,
    outerColor: '#155e75',
    useThemeColor: true,
  },
};

export const BUILTIN_PRESETS: CircularData[] = [
  PRESET_DRIVING_BMET,
  PRESET_ASSET_MULTI,
  PRESET_SICIP_NEW,
  PRESET_GAZETTE_MONOCHROME,
  PRESET_JOB_TRAINER,
  PRESET_JOB_CORPORATE,
  PRESET_RESULT_MERIT,
  PRESET_RESULT_ROLL_GRID,
  PRESET_NOTICE_OFFICE_ORDER,
  PRESET_NOTICE_EXAM_ALERT,
];
