export type CircularCategory = 'admission' | 'job' | 'result' | 'notice';

export type AdmissionTemplateId =
  | 'bmet-single'
  | 'asset-multi'
  | 'emerald-gazette'
  | 'crimson-horizon'
  | 'royal-indigo-grid'
  | 'teal-ribbon-wave'
  | 'saffron-heritage'
  | 'midnight-gold-exec'
  | 'forest-technical'
  | 'cobalt-split-banner'
  | 'violet-innovation'
  | 'olive-industrial'
  | 'oceanic-minimal'
  | 'sunrise-coral-flyer'
  | 'monochrome-official'
  | 'bronze-crest-diplomat'
  | 'emerald-sky-dual';

export type JobTemplateId =
  | 'job-govt-gazette'
  | 'job-corporate-navy'
  | 'job-crimson-urgent'
  | 'job-newspaper-classic';

export type ResultTemplateId =
  | 'result-official-seal'
  | 'result-merit-board'
  | 'result-roll-grid'
  | 'result-classic-print';

export type NoticeTemplateId =
  | 'notice-office-order'
  | 'notice-exam-alert'
  | 'notice-modern-banner';

export type CircularTemplateId =
  | AdmissionTemplateId
  | JobTemplateId
  | ResultTemplateId
  | NoticeTemplateId;

export type ContentMode = 'bmet-shift' | 'asset-grid';

export type BanglaFontId = 'nikosh' | 'noto-sans' | 'hind-siliguri' | 'noto-serif';

export type OuterBorderStyle = 'none' | 'solid' | 'double' | 'dashed' | 'ornamental';

export interface BorderConfig {
  outerStyle: OuterBorderStyle;
  outerWidth: number;
  outerInset: number;
  outerRadius: number;
  outerColor: string;
  useThemeColor: boolean;
  tableBorderWidth: number;
  tableBorderColor: string;
  sectionRadius: number;
}

export interface WatermarkConfig {
  enabled: boolean;
  mode: 'text' | 'logo';
  text: string;
  opacity: number;
}

export type SelectableFieldId =
  | 'header'
  | 'memoBar'
  | 'govtTitle'
  | 'officeTitle'
  | 'location'
  | 'logos'
  | 'stamps'
  | 'pillBadge'
  | 'description'
  | 'courses'
  | 'schedule'
  | 'documents'
  | 'rules'
  | 'qr'
  | 'copyTo'
  | 'specialNote'
  | 'pdoBanner'
  | 'contact'
  | 'principal';

export type FieldVisibilityMap = Record<SelectableFieldId, boolean>;
export type FieldScaleMap = Partial<Record<SelectableFieldId, number>>;

export type LogoPresetId = 'ttc-fenchuganj' | 'bd-govt' | 'asset-project' | 'dte-bmet' | 'custom' | 'none';

export interface LogoConfig {
  preset: LogoPresetId;
  customUrl?: string;
}

export interface BmetCourseRow {
  id: string;
  sl: string;
  occupation: string;
  shift1Seats: string;
  shift2Seats: string;
  singleSeatCount: string;
  education: string;
  age: string;
  remarks: string;
}

export interface AssetCourseRow {
  id: string;
  sl: string;
  tradeName: string;
  duration: string;
  level: string;
  seats: string;
  education: string;
  age: string;
  contact: string;
}

export interface ScheduleItem {
  id: string;
  label: string;
  value: string;
}

export interface JobPostRow {
  id: string;
  sl: string;
  postTitle: string;
  vacancies: string;
  salaryGrade: string;
  qualification: string;
  ageLimit: string;
}

export type ResultDisplayStyle = 'table' | 'roll-grid' | 'both';

export interface ResultEntryRow {
  id: string;
  sl: string;
  rollNo: string;
  candidateName: string;
  tradeOrGroup: string;
  meritPosition: string;
  status: string;
}

export interface CircularData {
  id: string;
  savedTitle: string;
  category: CircularCategory;
  templateId: CircularTemplateId;
  contentMode: ContentMode;
  fontFamily: BanglaFontId;
  borderConfig: BorderConfig;
  watermark: WatermarkConfig;
  fieldVisibility: FieldVisibilityMap;
  fieldScales: FieldScaleMap;
  updatedAt: string;

  // Shared Institute & Project Identity
  govtTitle: string;
  officeTitle: string;
  instituteName: string;
  instituteLocation: string;
  memoNumber: string;
  publishDate: string;

  // Logos
  leftLogo: LogoConfig;
  centerLogo: LogoConfig;
  rightLogo: LogoConfig;

  // Structured Project Metadata
  projectName: string;
  implementingAgency: string;
  sessionName: string;
  courseDurationText: string;
  primaryCourseName: string;

  // Main Descriptive Paragraph
  descriptionText: string;

  // BMET / Shift Mode Specifics
  showAdmissionStamps: boolean;
  stampText: string;
  useShiftColumns: boolean;
  shift1Label: string;
  shift2Label: string;
  bmetCourses: BmetCourseRow[];
  scheduleSectionTitle: string;
  scheduleItems: ScheduleItem[];
  documentsSectionTitle: string;
  requiredDocuments: string[];
  showBmetFooter: boolean;

  // ASSET / Multi-Trade Grid Mode Specifics
  pillBannerText: string;
  mergeDurationColumn: boolean;
  mergedDurationText: string;
  assetCourses: AssetCourseRow[];
  admissionInfoTitle: string;
  admissionInfoLines: string[];
  applicationUrl: string;
  applicationRulesTitle: string;
  applicationRulesLines: string[];
  qrCaption: string;
  showQrCode: boolean;

  // Job Circular Mode Specifics
  jobHeadline: string;
  jobSubHeadline: string;
  jobDeadlineText: string;
  jobApplicationFee: string;
  jobPosts: JobPostRow[];
  jobConditionsTitle: string;
  jobConditionsLines: string[];
  jobApplyMethodTitle: string;
  jobApplyMethodLines: string[];

  // Admission Result Notice Mode Specifics
  resultHeadline: string;
  resultExamTitle: string;
  resultDisplayStyle: ResultDisplayStyle;
  resultEntries: ResultEntryRow[];
  resultRollSummaryTitle: string;
  resultSelectedRollsText: string;
  resultWaitingRollsText: string;
  resultInstructionsTitle: string;
  resultInstructionsLines: string[];

  // General / Exam Notice Mode Specifics
  noticeHeadline: string;
  noticeSubject: string;
  noticeReference: string;
  noticeBodyParagraphs: string[];
  noticeScheduleRows: ScheduleItem[];
  noticeCopyToTitle: string;
  noticeCopyToList: string[];

  // Special Notice & Bottom Strip
  specialNote: string;
  showPdoBanner: boolean;
  pdoBannerText: string;

  // Contact & Principal Footer
  contactHeading: string;
  contactPhone: string;
  contactAddress: string;
  principalName: string;
  principalDesignation: string;
  principalInstitute: string;
  principalAddress: string;
  principalSignatureUrl?: string;
}

export interface InstituteProfile {
  govtTitle: string;
  officeTitle: string;
  instituteName: string;
  instituteLocation: string;
  leftLogo: LogoConfig;
  centerLogo: LogoConfig;
  rightLogo: LogoConfig;
  contactHeading: string;
  contactPhone: string;
  contactAddress: string;
  principalName: string;
  principalDesignation: string;
  principalInstitute: string;
  principalAddress: string;
  principalSignatureUrl?: string;
}

export interface SavedCircularRecord {
  id: string;
  savedTitle: string;
  category?: CircularCategory;
  templateId: CircularTemplateId;
  updatedAt: string;
  data: CircularData;
}
