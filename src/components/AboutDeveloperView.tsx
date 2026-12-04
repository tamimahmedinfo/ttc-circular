import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  Award,
  Building2,
  Check,
  Compass,
  GraduationCap,
  Layers,
  Monitor,
  Palette,
  Settings,
  ShieldCheck,
  User,
} from 'lucide-react';
import type { AppViewTarget } from './HomeView';

interface AboutDeveloperViewProps {
  onNavigate: (view: AppViewTarget) => void;
}

interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  nodeClass: string;
  dateClass: string;
  hoverBorder: string;
}

interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  order: number;
  nodeClass: string;
  dateClass: string;
  hoverBorder: string;
}

interface SkillCard {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  topBar: string;
  iconBox: string;
  checkColor: string;
  hoverBorder: string;
  items: string[];
}

interface CertificationItem {
  title: string;
  level: 'Level 4' | 'Level 3';
}

const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'B.Sc. in Computer Science & Engineering',
    institution: 'Sylhet International University',
    period: 'Ongoing',
    nodeClass: 'bg-blue-50 border-blue-300 text-blue-700',
    dateClass: 'text-blue-700',
    hoverBorder: 'hover:border-blue-300',
  },
  {
    degree: 'Diploma in Electronics Technology',
    institution: 'Bhola Polytechnic Institute',
    period: '2023',
    nodeClass: 'bg-indigo-50 border-indigo-300 text-indigo-700',
    dateClass: 'text-indigo-700',
    hoverBorder: 'hover:border-indigo-300',
  },
  {
    degree: 'Secondary School Certificate (Science)',
    institution: 'Bhola Town Committee Secondary School',
    period: '2019',
    nodeClass: 'bg-teal-50 border-teal-300 text-teal-700',
    dateClass: 'text-teal-700',
    hoverBorder: 'hover:border-teal-300',
  },
];

const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'poncho-bilash',
    role: 'Graphic Designer',
    organization: 'Poncho-Bilash',
    period: '2018–2023',
    order: 1,
    nodeClass: 'bg-amber-50 border-amber-300 text-amber-700',
    dateClass: 'text-amber-700',
    hoverBorder: 'hover:border-amber-300',
  },
  {
    id: 'anaya-mart',
    role: 'Senior Graphic Designer',
    organization: 'Anaya Mart',
    period: '2023–2024',
    order: 2,
    nodeClass: 'bg-rose-50 border-rose-300 text-rose-700',
    dateClass: 'text-rose-700',
    hoverBorder: 'hover:border-rose-300',
  },
  {
    id: 'tw-hub',
    role: 'Trainer',
    organization: 'TW Hub',
    period: '2024–2025',
    order: 3,
    nodeClass: 'bg-violet-50 border-violet-300 text-violet-700',
    dateClass: 'text-violet-700',
    hoverBorder: 'hover:border-violet-300',
  },
  {
    id: 'scholar-polytechnic',
    role: 'Lead Trainer',
    organization: 'Scholar Polytechnic Institute',
    period: '2025',
    order: 4,
    nodeClass: 'bg-emerald-50 border-emerald-300 text-emerald-700',
    dateClass: 'text-emerald-700',
    hoverBorder: 'hover:border-emerald-300',
  },
];

const SKILL_CARDS: SkillCard[] = [
  {
    title: 'IT',
    subtitle: 'Systems, diagnostics & support',
    icon: Monitor,
    topBar: 'bg-gradient-to-r from-blue-600 to-cyan-500',
    iconBox: 'bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-xs',
    checkColor: 'text-blue-600',
    hoverBorder: 'hover:border-blue-300',
    items: [
      'Computer Science & IT Support',
      'Computer Operation & Troubleshooting',
    ],
  },
  {
    title: 'Design',
    subtitle: 'Visual craft & user experience',
    icon: Palette,
    topBar: 'bg-gradient-to-r from-rose-500 to-pink-500',
    iconBox: 'bg-gradient-to-br from-rose-500 to-pink-500 text-white shadow-xs',
    checkColor: 'text-rose-600',
    hoverBorder: 'hover:border-rose-300',
    items: [
      'Graphic Design & Visual Communication',
      'UI/UX Design Fundamentals',
    ],
  },
  {
    title: 'Technology',
    subtitle: 'Web architecture & digital tools',
    icon: Settings,
    topBar: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    iconBox: 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-xs',
    checkColor: 'text-emerald-600',
    hoverBorder: 'hover:border-emerald-300',
    items: ['Web Technology & Digital Solutions'],
  },
  {
    title: 'Software',
    subtitle: 'Production & creative suites',
    icon: Layers,
    topBar: 'bg-gradient-to-r from-violet-600 to-indigo-500',
    iconBox: 'bg-gradient-to-br from-violet-600 to-indigo-500 text-white shadow-xs',
    checkColor: 'text-violet-600',
    hoverBorder: 'hover:border-violet-300',
    items: [
      'Microsoft Office Applications',
      'Adobe Photoshop & Illustrator',
      'Canva & CorelDRAW',
    ],
  },
];

const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    title: 'NSDA Competency-Based Assessment (CBA)',
    level: 'Level 4',
  },
  {
    title: 'CBT&A',
    level: 'Level 4',
  },
  {
    title: 'PLC',
    level: 'Level 4',
  },
  {
    title: 'Computer Operation',
    level: 'Level 3',
  },
  {
    title: 'Graphic Design',
    level: 'Level 3',
  },
];

const HERO_ANCHORS = [
  { label: 'About Me', targetId: 'dev-about' },
  { label: 'Education', targetId: 'dev-education' },
  { label: 'Experience', targetId: 'dev-experience' },
  { label: 'Skills', targetId: 'dev-skills' },
  { label: 'Certifications', targetId: 'dev-certifications' },
  { label: 'Vision', targetId: 'dev-vision' },
];

export function AboutDeveloperView({ onNavigate }: AboutDeveloperViewProps) {
  const [expOrder, setExpOrder] = useState<'chronological' | 'latest'>('chronological');
  const [certFilter, setCertFilter] = useState<'all' | 'Level 4' | 'Level 3'>('all');
  const [portraitError, setPortraitError] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const orderedExperience =
    expOrder === 'chronological'
      ? [...EXPERIENCE_LIST].sort((a, b) => a.order - b.order)
      : [...EXPERIENCE_LIST].sort((a, b) => b.order - a.order);

  const filteredCertifications =
    certFilter === 'all'
      ? CERTIFICATIONS_LIST
      : CERTIFICATIONS_LIST.filter((item) => item.level === certFilter);

  return (
    <motion.div
      key="developer-view"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="no-print flex-1 flex flex-col bg-white text-slate-900 font-jakarta"
    >
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-dev-grid-dark text-white">
        {/* Ambient drifting color orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-amber-400/15 blur-3xl animate-ambient-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 w-[28rem] h-[28rem] rounded-full bg-cyan-400/15 blur-3xl animate-ambient-reverse"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 right-10 w-72 h-72 rounded-full bg-indigo-500/25 blur-3xl animate-ambient-slow"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Typography Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="font-semibold text-[#f5b726]">
                  TTC Circular Studio Creator
                </span>
                <span className="text-slate-400" aria-hidden="true">
                  ·
                </span>
                <span className="font-medium text-cyan-200">
                  Sylhet, Bangladesh
                </span>
              </div>

              <h1
                className="font-editorial-serif text-4xl sm:text-5xl font-bold text-white tracking-tight leading-[1.1] mt-3"
                style={{ textWrap: 'balance' }}
              >
                Meet the{' '}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-cyan-300 bg-clip-text text-transparent">
                  Developer
                </span>
              </h1>

              <div className="text-lg font-extrabold tracking-wide text-[#f5b726] uppercase mt-4">
                TAMIM AHMED
              </div>

              <p className="text-sm font-medium text-sky-100/90 mt-1">
                Graphic Designer | Technical Trainer | IT Support Technician
              </p>

              <p className="text-[15px] text-slate-300/95 leading-relaxed max-w-xl mt-4">
                A Computer Science and Engineering student, technical trainer, graphic
                designer, and IT Support professional building practical, accessible
                digital solutions.
              </p>

              <div className="mt-6">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => scrollToSection('dev-about')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-950 bg-gradient-to-r from-[#f5b726] via-amber-400 to-orange-400 hover:from-amber-400 hover:to-orange-500 rounded-lg shadow-md transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore My Journey</span>
                  <ArrowDown className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            <nav
              aria-label="Developer page sections"
              className="mt-8 pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300"
            >
              {HERO_ANCHORS.map((anchor) => (
                <button
                  key={anchor.targetId}
                  type="button"
                  onClick={() => scrollToSection(anchor.targetId)}
                  className="hover:text-[#f5b726] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {anchor.label}
                </button>
              ))}
            </nav>
          </motion.div>

          {/* Right Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.34, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[380px] p-[1.5px] rounded-2xl bg-gradient-to-br from-amber-400/60 via-cyan-400/40 to-indigo-400/50 shadow-2xl">
              <div className="w-full bg-[#102567]/95 rounded-2xl p-4">
                <div className="w-full aspect-square rounded-xl overflow-hidden bg-slate-800 relative">
                  {!portraitError ? (
                    <img
                      src="/assets/tamim_ahmed_portrait.jpg"
                      alt="Tamim Ahmed — Developer Portrait"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-800 text-slate-300 gap-2 p-6 text-center">
                      <User className="w-12 h-12 text-[#f5b726]" />
                      <span className="text-sm font-bold text-white">TAMIM AHMED</span>
                      <span className="text-xs text-slate-400">Sylhet, Bangladesh</span>
                    </div>
                  )}
                </div>

                <div className="pt-3.5 pb-0.5 px-1 flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold tracking-wide text-[#f5b726] uppercase">
                    TAMIM AHMED
                  </span>
                  <span className="text-cyan-200">Sylhet, Bangladesh</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 01. About Me */}
      <section id="dev-about" className="bg-white border-b border-slate-200/80 py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.28 }}
          className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          {/* Left Summary & Metrics */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold text-blue-700">01. About Me</p>
            <h2
              className="font-editorial-serif text-3xl font-bold text-slate-900 leading-[1.2] mt-2"
              style={{ textWrap: 'balance' }}
            >
              Technology, visual design, and{' '}
              <span className="bg-gradient-to-r from-blue-700 via-indigo-600 to-teal-600 bg-clip-text text-transparent">
                practical education.
              </span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mt-3">
              Based in Sylhet, Bangladesh — bringing together computer science engineering,
              technical instruction, IT diagnostics, and visual communication.
            </p>

            <div className="mt-7 pt-5 border-t border-slate-200 grid grid-cols-2 gap-6">
              <div>
                <div className="text-3xl font-extrabold bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent tabular-nums">
                  5
                </div>
                <div className="text-xs font-medium text-slate-600 mt-0.5">
                  Professional Roles
                </div>
              </div>
              <div>
                <div className="text-3xl font-extrabold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent tabular-nums">
                  7
                </div>
                <div className="text-xs font-medium text-slate-600 mt-0.5">
                  Certified Credentials
                </div>
              </div>
            </div>
          </div>

          {/* Right Bio Card */}
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            className="lg:col-span-7 bg-gradient-to-br from-slate-50 via-blue-50/40 to-emerald-50/40 border border-blue-200/70 rounded-2xl p-7 space-y-4 text-sm text-slate-700 leading-[1.72] shadow-xs"
          >
            <p>
              I am Tamim Ahmed, a Computer Science and Engineering student, technical
              trainer, graphic designer, and IT Support professional from Sylhet,
              Bangladesh.
            </p>
            <p>
              I have a multidisciplinary background combining computer science, electronics
              technology, graphic design, technical training, and IT support services.
            </p>
            <p>
              My passion lies in technology, digital creativity, education, and developing
              practical digital solutions that make everyday tasks easier and more
              accessible.
            </p>
            <p>
              I enjoy transforming ideas into functional digital products, exploring new
              technologies, and creating user-friendly web-based applications.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* 02. Education */}
      <section
        id="dev-education"
        className="bg-dev-grid-light border-b border-slate-200/80 py-16"
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.24 }}
          >
            <p className="text-xs font-bold text-indigo-700">02. Education</p>
            <h2 className="font-editorial-serif text-3xl font-bold text-slate-900 mt-1.5">
              Academic Foundation
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Formal progression from science and electronics engineering to computer science.
            </p>
          </motion.div>

          <div className="mt-8 relative pl-11 space-y-4">
            <div
              className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-teal-500 rounded-full"
              aria-hidden="true"
            />
            {EDUCATION_LIST.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.24, delay: idx * 0.06 }}
                className="relative"
              >
                <div
                  className={`absolute -left-11 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border ${edu.nodeClass} flex items-center justify-center shadow-xs`}
                >
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div
                  className={`bg-white border border-slate-200/90 ${edu.hoverBorder} rounded-xl px-6 py-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 shadow-xs hover:shadow-md transition-all`}
                >
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-900">{edu.degree}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{edu.institution}</p>
                  </div>
                  <span
                    className={`text-xs font-bold ${edu.dateClass} tabular-nums whitespace-nowrap shrink-0`}
                  >
                    {edu.period}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Professional Experience */}
      <section
        id="dev-experience"
        className="bg-white border-b border-slate-200/80 py-16"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-rose-700">
                03. Professional Experience
              </p>
              <h2 className="font-editorial-serif text-3xl font-bold text-slate-900 mt-1.5">
                Career &amp; Training Timeline
              </h2>
              <p className="text-sm text-slate-600 mt-1.5">
                Progressive experience across visual communication design and technical
                instruction.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-lg">
              <button
                type="button"
                onClick={() => setExpOrder('chronological')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  expOrder === 'chronological'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Chronological
              </button>
              <button
                type="button"
                onClick={() => setExpOrder('latest')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  expOrder === 'latest'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Latest First
              </button>
            </div>
          </div>

          <div className="mt-8 relative pl-11 space-y-4">
            <div
              className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-amber-500 via-rose-500 to-emerald-500 rounded-full"
              aria-hidden="true"
            />
            <AnimatePresence mode="popLayout">
              {orderedExperience.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.22, delay: idx * 0.04 }}
                  className="relative"
                >
                  <div
                    className={`absolute -left-11 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border ${exp.nodeClass} flex items-center justify-center shadow-xs`}
                  >
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div
                    className={`bg-[#f8fafc] border border-slate-200/90 ${exp.hoverBorder} rounded-xl px-6 py-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 shadow-xs hover:bg-white hover:shadow-md transition-all`}
                  >
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-slate-900">{exp.role}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{exp.organization}</p>
                    </div>
                    <span
                      className={`text-xs font-bold ${exp.dateClass} tabular-nums whitespace-nowrap shrink-0`}
                    >
                      {exp.period}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 04. Skills & Expertise */}
      <section
        id="dev-skills"
        className="bg-gradient-to-b from-slate-50 via-indigo-50/30 to-slate-50 border-b border-slate-200/80 py-16"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div>
            <p className="text-xs font-bold text-emerald-700">
              04. Skills &amp; Expertise
            </p>
            <h2 className="font-editorial-serif text-3xl font-bold text-slate-900 mt-1.5">
              Technical &amp; Creative Capabilities
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Core competencies organized across IT, Design, Technology, and Software suites.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SKILL_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.24, delay: idx * 0.05 }}
                  className={`bg-white border border-slate-200 ${card.hoverBorder} rounded-2xl overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-all`}
                >
                  <div className={`h-1.5 w-full ${card.topBar}`} />
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-2 pb-4 border-b border-slate-100">
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-slate-900">{card.title}</h3>
                        <p className="text-[11px] text-slate-500 mt-0.5">{card.subtitle}</p>
                      </div>
                      <div
                        className={`w-8 h-8 rounded-lg ${card.iconBox} flex items-center justify-center shrink-0`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2.5 text-xs text-slate-700">
                      {card.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 leading-relaxed">
                          <Check className={`w-3.5 h-3.5 ${card.checkColor} shrink-0 mt-0.5`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05. Certifications */}
      <section id="dev-certifications" className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-amber-700">05. Certifications</p>
              <h2 className="font-editorial-serif text-3xl font-bold text-slate-900 mt-1.5">
                Competency &amp; Professional Credentials
              </h2>
              <p className="text-sm text-slate-600 mt-1.5">
                Nationally recognized competency assessments and technical certifications across
                Levels 3 and 4.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-lg">
              {(['all', 'Level 4', 'Level 3'] as const).map((level) => {
                const active = certFilter === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setCertFilter(level)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {level === 'all' ? 'All Levels' : level}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredCertifications.map((cert, idx) => {
                const isLevel4 = cert.level === 'Level 4';
                return (
                  <motion.div
                    key={cert.title}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2, delay: idx * 0.03 }}
                    className={`rounded-xl px-5 py-4 flex items-start gap-3.5 border shadow-xs hover:shadow-md transition-all ${
                      isLevel4
                        ? 'bg-gradient-to-br from-blue-50/70 via-white to-indigo-50/60 border-blue-200 hover:border-blue-400'
                        : 'bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/60 border-emerald-200 hover:border-emerald-400'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 shadow-xs ${
                        isLevel4
                          ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white'
                          : 'bg-gradient-to-br from-emerald-600 to-teal-600 text-white'
                      }`}
                    >
                      {isLevel4 ? (
                        <Award className="w-4 h-4" />
                      ) : (
                        <ShieldCheck className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-slate-900 leading-snug">
                        {cert.title}
                      </h3>
                      <div
                        className={`text-xs font-bold mt-1 tabular-nums ${
                          isLevel4 ? 'text-blue-700' : 'text-emerald-700'
                        }`}
                      >
                        {cert.level}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 06. Developer's Vision */}
      <section id="dev-vision" className="relative overflow-hidden bg-dev-grid-dark py-16 px-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/4 w-80 h-80 rounded-full bg-amber-400/15 blur-3xl animate-ambient-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 w-80 h-80 rounded-full bg-emerald-400/15 blur-3xl animate-ambient-reverse"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.28 }}
          className="relative z-10 max-w-4xl mx-auto p-[1.5px] rounded-2xl bg-gradient-to-br from-amber-400/50 via-sky-400/35 to-emerald-400/50 shadow-2xl"
        >
          <div className="bg-[#102567]/95 rounded-2xl p-8 sm:p-10">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f5b726]">
              <Compass className="w-3.5 h-3.5" />
              <span>06. Developer&apos;s Vision</span>
            </div>

            <h2
              className="font-editorial-serif text-2xl sm:text-3xl font-bold text-white leading-[1.25] mt-3 max-w-2xl"
              style={{ textWrap: 'balance' }}
            >
              Building accessible tools for students, educators, and everyday workflows.
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed mt-3 max-w-2xl">
              My goal is to use technology and creativity to build useful digital solutions,
              contribute to technology-driven education, and make digital services more
              accessible to everyone.
            </p>

            <div className="mt-6 bg-gradient-to-r from-[#0b1b4e]/90 via-[#122b6e]/90 to-[#0b1b4e]/90 border border-amber-400/30 rounded-xl px-5 py-3.5">
              <p className="font-editorial-serif text-sm sm:text-base font-semibold bg-gradient-to-r from-amber-300 via-yellow-200 to-cyan-200 bg-clip-text text-transparent">
                Designed with curiosity. Built with creativity. Driven by technology.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => onNavigate('editor')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-slate-950 bg-gradient-to-r from-[#f5b726] via-amber-400 to-orange-400 hover:from-amber-400 hover:to-orange-500 rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-md"
              >
                <span>Open Circular Studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Back to Studio Home</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Clean White Institutional Developer Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-6xl mx-auto px-6 py-7">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/New_Project_900f6116.jpg"
                alt="TTC Circular Studio"
                referrerPolicy="no-referrer"
                className="h-9 w-auto rounded object-cover"
              />
              <div>
                <div className="text-xs font-extrabold tracking-wide text-slate-900 uppercase">
                  TAMIM AHMED
                </div>
                <div className="text-[11px] text-slate-500">
                  Graphic Designer | Technical Trainer | IT Support Technician · Sylhet,
                  Bangladesh
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="hover:text-blue-700 transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => onNavigate('editor')}
                className="hover:text-blue-700 transition-colors cursor-pointer"
              >
                Editor
              </button>
              <button
                type="button"
                onClick={() => onNavigate('templates')}
                className="hover:text-blue-700 transition-colors cursor-pointer"
              >
                Templates
              </button>
              <button
                type="button"
                onClick={() => onNavigate('saved')}
                className="hover:text-blue-700 transition-colors cursor-pointer"
              >
                Saved
              </button>
              <button
                type="button"
                onClick={() => onNavigate('guide')}
                className="hover:text-blue-700 transition-colors cursor-pointer"
              >
                Guide
              </button>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-blue-700 font-bold cursor-pointer"
              >
                About Developer
              </button>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
            <span>
              &copy; 2026 TAMIM AHMED · TTC Circular Studio. All rights reserved.
            </span>
            <span>Sylhet, Bangladesh</span>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}
