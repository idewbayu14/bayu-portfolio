import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Award, Eye, ShieldCheck } from 'lucide-react';
import { sounds } from '../../utils/audio';
import { Lang, PROFILE, TOEFL_CREDENTIAL, UI_COPY } from '../../data/portfolio';
import { AnimatedCounter } from '../AnimatedCounter';

export interface CredentialModalData {
  title: string;
  subtitle: string;
  badge: string;
  pages: { url: string; label: string; caption: string }[];
  pageIndex: number;
}

interface CredentialsSectionProps {
  isDark: boolean;
  lang: Lang;
  onSelectCredential: (cred: CredentialModalData) => void;
}

export const CredentialsSection: React.FC<CredentialsSectionProps> = ({
  isDark,
  lang,
  onSelectCredential
}) => {
  const openDegree = () => {
    sounds.playChime(600, 840);
    onSelectCredential({
      title: UI_COPY.credentials.degreeTitle[lang],
      subtitle: 'Universitas Komputer Indonesia (UNIKOM) | Teknik Informatika',
      badge: 'IPK 3.90 / 4.00 | Magna Cum Laude',
      pages: [
        {
          url: '/credentials/graduation-magna-cum-laude.jpg',
          label: lang === 'id' ? 'Foto Wisuda Resmi' : 'Official Convocation Photo',
          caption:
            lang === 'id'
              ? 'Wisuda Teknik Informatika (Sep 2022 s.d. Sep 2026) dengan predikat kehormatan Magna Cum Laude (IPK 3.90 / 4.00).'
              : 'Informatics Engineering graduation convocation (Sep 2022 to Sep 2026), honored with Magna Cum Laude distinction (GPA 3.90 / 4.00).'
        }
      ],
      pageIndex: 0
    });
  };

  const openBnsp = () => {
    sounds.playChime(600, 840);
    onSelectCredential({
      title: UI_COPY.credentials.certTitle[lang],
      subtitle: 'Badan Nasional Sertifikasi Profesi (BNSP) & LSP Informatika',
      badge: 'BNSP CADS',
      pages: [
        {
          url: '/credentials/bnsp-cads-front.jpg',
          label: UI_COPY.credentials.bnspPage1[lang],
          caption:
            'No. Reg. TIK.317.00907 2026 | No. Sertifikat: 62015 2120 6 0038615 2026 | Valid 2026 to 2029'
        },
        {
          url: '/credentials/bnsp-cads-back.jpg',
          label: UI_COPY.credentials.bnspPage2[lang],
          caption:
            lang === 'id'
              ? 'Daftar 9 Unit Kompetensi Resmi BNSP: Pengumpulan Data, Pembersihan, Konstruksi Fitur, Pemodelan, dan Evaluasi Model.'
              : 'Official BNSP 9 Competency Units: Data Acquisition, Cleansing, Feature Engineering, Modeling, and Model Evaluation.'
        }
      ],
      pageIndex: 0
    });
  };

  const openToefl = () => {
    sounds.playChime(600, 840);
    onSelectCredential({
      title: TOEFL_CREDENTIAL.title[lang],
      subtitle: TOEFL_CREDENTIAL.institution,
      badge:
        lang === 'id'
          ? `Skor TOEFL ${TOEFL_CREDENTIAL.totalScore}`
          : `TOEFL Score ${TOEFL_CREDENTIAL.totalScore}`,
      pages: [
        {
          url: TOEFL_CREDENTIAL.imageUrl,
          label:
            lang === 'id'
              ? 'Laporan Resmi Skor Bahasa Inggris'
              : 'Official English Proficiency Score Report',
          caption: `No. ${TOEFL_CREDENTIAL.certNumber} | Total: ${TOEFL_CREDENTIAL.totalScore} (L: 50, S: 41, R: 49) | Valid until ${TOEFL_CREDENTIAL.validUntil}`
        }
      ],
      pageIndex: 0
    });
  };

  return (
    <motion.section
      id="credentials"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-8 scroll-mt-24"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <h2
          className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-slate-950'
          }`}
        >
          {UI_COPY.credentials.heading[lang]}
        </h2>
        <span className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          {UI_COPY.credentials.subtitle[lang]}
        </span>
      </div>

      <div
        className={`border-t divide-y ${
          isDark
            ? 'border-slate-700/60 divide-slate-800/75'
            : 'border-slate-300/80 divide-slate-300/70'
        }`}
      >
        {/* 1. LEAD ROW: Bachelor of Computer Science (S.Kom) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span
                className={`font-bold uppercase tracking-wider ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {UI_COPY.credentials.degreeEyebrow[lang]}
              </span>
              <span className="opacity-30">/</span>
              <span className="tabular-nums text-slate-400">{PROFILE.educationPeriod}</span>
              <span className="opacity-30">/</span>
              <span className={`tabular-nums font-bold ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
                IPK 3.90 / 4.00
              </span>
              <span className={`font-bold ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
                Magna Cum Laude
              </span>
            </div>

            <div className="space-y-1.5">
              <h3
                className={`text-xl sm:text-2xl font-extrabold tracking-tight ${
                  isDark ? 'text-white' : 'text-slate-950'
                }`}
              >
                {UI_COPY.credentials.degreeTitle[lang]}
              </h3>
              <p
                className={`text-sm font-semibold ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                {lang === 'id'
                  ? 'Universitas Komputer Indonesia (UNIKOM) | Teknik Informatika'
                  : 'Universitas Komputer Indonesia (UNIKOM) | Informatics Engineering'}
              </p>
            </div>

            <p
              className={`text-xs sm:text-sm leading-relaxed max-w-xl ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {UI_COPY.credentials.degreeDesc[lang]}
            </p>
          </div>

          <button
            type="button"
            onClick={openDegree}
            onMouseEnter={() => sounds.playHover()}
            className="lg:col-span-5 group/grad cursor-pointer rounded-2xl overflow-hidden relative aspect-[16/10] bg-[#1A202C] shadow-xl text-left ring-1 ring-slate-700/50"
          >
            <img
              src="/credentials/graduation-magna-cum-laude.jpg"
              alt="Bachelor of Computer Science (S.Kom) Magna Cum Laude Convocation"
              className="w-full h-full object-cover object-[50%_28%] transition-transform duration-500 ease-out group-hover/grad:scale-[1.03]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-[#0B0F17]/40 opacity-0 group-hover/grad:opacity-100 transition-opacity duration-200 flex items-center justify-center">
              <span className="px-4 py-2 rounded-full bg-[#2563EB] text-white text-xs font-bold flex items-center gap-1.5 shadow-lg">
                <Eye className="w-3.5 h-3.5" />
                <span>{UI_COPY.credentials.inspectPhoto[lang]}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-85" />
              </span>
            </div>
          </button>
        </motion.div>

        {/* 2. ROW: BNSP CADS National Certification (Front & Back 2 Pages) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="py-8 sm:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="flex-1 space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span
                className={`font-bold uppercase tracking-wider ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {UI_COPY.credentials.certEyebrow[lang]}
              </span>
              <span className="opacity-30">|</span>
              <span className={`font-bold ${isDark ? 'text-blue-400' : 'text-blue-700'}`}>
                {lang === 'id' ? 'Terverifikasi CADS' : 'Verified CADS'}
              </span>
            </div>

            <h3
              className={`text-xl sm:text-2xl font-extrabold tracking-tight ${
                isDark ? 'text-white' : 'text-slate-950'
              }`}
            >
              {UI_COPY.credentials.certTitle[lang]}
            </h3>

            <p className={`text-xs sm:text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Badan Nasional Sertifikasi Profesi (BNSP) & LSP Informatika
            </p>

            <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {UI_COPY.credentials.certDesc[lang]}
            </p>

            <div
              className={`pt-1 flex flex-wrap items-center gap-3 text-xs font-semibold ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              <span className="flex items-center gap-1.5 tabular-nums text-[11px]">
                <ShieldCheck className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-blue-400' : 'text-blue-700'}`} />
                Reg. TIK.317.00907 2026
              </span>
              <span className="opacity-30">|</span>
              <span className="text-[11px]">{UI_COPY.credentials.pagesCount[lang]}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={openBnsp}
              onMouseEnter={() => sounds.playHover()}
              className="group/cert w-32 sm:w-36 aspect-[3/4] rounded-lg overflow-hidden relative shadow-xl transition-transform duration-300 hover:-translate-y-1 ring-1 ring-slate-700/40"
              aria-label="Inspect BNSP CADS Certificate Front"
            >
              <img
                src="/credentials/bnsp-cads-front.jpg"
                alt="BNSP Certified Associate Data Scientist (CADS)"
                className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/cert:scale-[1.03]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#0B0F17]/40 opacity-0 group-hover/cert:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <span className="px-2.5 py-1 rounded-full bg-[#2563EB] text-white text-[11px] font-bold flex items-center gap-1 shadow-md">
                  <Eye className="w-3 h-3" />
                  <span>{lang === 'id' ? 'Halaman 1' : 'Page 1'}</span>
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                sounds.playChime(600, 840);
                onSelectCredential({
                  title: UI_COPY.credentials.certTitle[lang],
                  subtitle: 'Badan Nasional Sertifikasi Profesi (BNSP) & LSP Informatika',
                  badge: 'BNSP CADS',
                  pages: [
                    {
                      url: '/credentials/bnsp-cads-front.jpg',
                      label: UI_COPY.credentials.bnspPage1[lang],
                      caption:
                        'No. Reg. TIK.317.00907 2026 | No. Sertifikat: 62015 2120 6 0038615 2026 | Valid 2026 to 2029'
                    },
                    {
                      url: '/credentials/bnsp-cads-back.jpg',
                      label: UI_COPY.credentials.bnspPage2[lang],
                      caption:
                        lang === 'id'
                          ? 'Daftar 9 Unit Kompetensi Resmi BNSP: Pengumpulan Data, Pembersihan, Konstruksi Fitur, Pemodelan, dan Evaluasi Model.'
                          : 'Official BNSP 9 Competency Units: Data Acquisition, Cleansing, Feature Engineering, Modeling, and Model Evaluation.'
                    }
                  ],
                  pageIndex: 1
                });
              }}
              onMouseEnter={() => sounds.playHover()}
              className="group/certb w-32 sm:w-36 aspect-[3/4] rounded-lg overflow-hidden relative shadow-xl transition-transform duration-300 hover:-translate-y-1 ring-1 ring-slate-700/40"
              aria-label="Inspect BNSP CADS Competency Units Back"
            >
              <img
                src="/credentials/bnsp-cads-back.jpg"
                alt="BNSP 9 Competency Units"
                className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/certb:scale-[1.03]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#0B0F17]/40 opacity-0 group-hover/certb:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <span className="px-2.5 py-1 rounded-full bg-[#2563EB] text-white text-[11px] font-bold flex items-center gap-1 shadow-md">
                  <Eye className="w-3 h-3" />
                  <span>{lang === 'id' ? '9 Unit' : '9 Units'}</span>
                </span>
              </div>
            </button>
          </div>
        </motion.div>

        {/* 3. ROW: UNIKOM TOEFL / EPT */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="py-8 sm:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="flex-1 space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span
                className={`font-bold uppercase tracking-wider ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {UI_COPY.credentials.toeflEyebrow[lang]}
              </span>
              <span className="opacity-30">|</span>
              <span className={`font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                {UI_COPY.credentials.toeflValid[lang]}
              </span>
            </div>

            <h3
              className={`text-xl sm:text-2xl font-extrabold tracking-tight ${
                isDark ? 'text-white' : 'text-slate-950'
              }`}
            >
              {TOEFL_CREDENTIAL.title[lang]}
            </h3>

            <p className={`text-xs sm:text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              {TOEFL_CREDENTIAL.institution}
            </p>

            {/* Tabular Score Breakdown */}
            <div className="pt-1 flex flex-wrap items-baseline gap-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider block text-slate-500">
                  {UI_COPY.credentials.totalScore[lang]}
                </span>
                <span
                  className={`text-3xl font-black tracking-tight ${
                    isDark ? 'text-white' : 'text-slate-950'
                  }`}
                >
                  <AnimatedCounter value={TOEFL_CREDENTIAL.totalScore} />
                </span>
              </div>

              <div className="flex items-center gap-5 text-xs">
                {TOEFL_CREDENTIAL.sections.map((sec) => (
                  <div key={sec.label}>
                    <span className="block text-[10px] text-slate-500">
                      {sec.label.split(' ')[0]}
                    </span>
                    <span
                      className={`font-bold tabular-nums ${
                        isDark ? 'text-slate-200' : 'text-slate-900'
                      }`}
                    >
                      {sec.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`pt-1 flex flex-wrap items-center gap-3 text-xs font-semibold ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              <span className="flex items-center gap-1.5 tabular-nums text-[11px]">
                <Award className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-blue-400' : 'text-blue-700'}`} />
                No. {TOEFL_CREDENTIAL.certNumber}
              </span>
              <span className="opacity-30">|</span>
              <span className="text-[11px]">{TOEFL_CREDENTIAL.issuedDate}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={openToefl}
            onMouseEnter={() => sounds.playHover()}
            className="group/toefl shrink-0 w-36 sm:w-40 aspect-[3/4] rounded-lg overflow-hidden relative shadow-xl transition-transform duration-300 hover:-translate-y-1 self-start lg:self-center ring-1 ring-slate-700/40"
            aria-label="Inspect English Proficiency Certificate"
          >
            <img
              src={TOEFL_CREDENTIAL.imageUrl}
              alt="UNIKOM Language Center English Proficiency Test Score 467"
              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/toefl:scale-[1.03]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-[#0B0F17]/40 opacity-0 group-hover/toefl:opacity-100 transition-opacity duration-200 flex items-center justify-center">
              <span className="px-2.5 py-1 rounded-full bg-[#2563EB] text-white text-[11px] font-bold flex items-center gap-1 shadow-md">
                <Eye className="w-3 h-3" />
                <span>{lang === 'id' ? 'Lihat' : 'Inspect'}</span>
              </span>
            </div>
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
};
