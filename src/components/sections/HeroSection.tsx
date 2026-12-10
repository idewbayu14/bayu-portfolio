import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowUpRight, FileDown } from 'lucide-react';
import { sounds } from '../../utils/audio';
import { Lang, PROFILE, UI_COPY } from '../../data/portfolio';
import { TiltCard } from '../TiltCard';
import { EngineeringSeal } from '../EngineeringSeal';

const GithubIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      clipRule="evenodd"
    />
  </svg>
);

const LinkedinIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

interface HeroSectionProps {
  isDark: boolean;
  lang: Lang;
  introDone?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isDark, lang, introDone = true }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start']
  });
  const portraitParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, shouldReduceMotion ? 0 : -32]
  );

  return (
    <motion.section
      ref={sectionRef}
      id="overview"
      className="relative scroll-mt-24 py-1"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-8 space-y-4 sm:space-y-5">
          {/* Unboxed Status Line */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.45, delay: 0.02, ease: [0.22, 1, 0.36, 1] }}
            className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            <span
              className={`inline-flex items-center gap-2 font-bold ${
                isDark ? 'text-blue-400' : 'text-blue-700'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isDark ? 'bg-blue-400' : 'bg-blue-700'
                }`}
              />
              {UI_COPY.hero.available[lang]}
            </span>
            <span className="opacity-30">/</span>
            <span className={isDark ? 'text-slate-300' : 'text-slate-800'}>
              {lang === 'id' ? 'Tersertifikasi BNSP CADS' : 'BNSP CADS Certified'}
            </span>
            <span className="opacity-30 hidden sm:inline">/</span>
            <span className="hidden sm:inline">TOEFL 467</span>
          </motion.div>

          {/* Masked Editorial Headline */}
          <div className="space-y-1.5 sm:space-y-2">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={introDone ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
                transition={{ duration: 0.56, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`text-[1.65rem] xs:text-3xl sm:text-[2.3rem] lg:text-[2.52rem] font-extrabold tracking-[-0.03em] leading-[1.09] ${
                  isDark ? 'text-white' : 'text-slate-950'
                }`}
              >
                {PROFILE.name}
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={introDone ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className={`text-sm sm:text-xl font-bold tracking-tight ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {PROFILE.role[lang]}
              </motion.p>
            </div>
          </div>

          {/* Core Value Hook */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.48, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className={`text-sm sm:text-lg font-medium leading-relaxed border-l-2 pl-3.5 sm:pl-4 py-0.5 max-w-2xl ${
              isDark
                ? 'text-slate-200 border-blue-400/60'
                : 'text-slate-800 border-blue-700/65'
            }`}
          >
            "{PROFILE.valueHook[lang]}"
          </motion.p>

          {/* Bio Summary */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.48, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={`text-[13px] sm:text-[15.5px] max-w-2xl leading-relaxed ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            {PROFILE.bio[lang]}
          </motion.p>

          {/* Inline Target Roles & Availability */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.44, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-1 pt-0.5"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
              <span className="font-bold text-slate-500">{UI_COPY.hero.focusRoles[lang]}</span>
              {PROFILE.openRoles.map((role, rIdx) => (
                <React.Fragment key={role}>
                  <span
                    onMouseEnter={() => sounds.playHover()}
                    className={`font-semibold transition-colors cursor-default ${
                      isDark
                        ? 'text-slate-300 hover:text-white'
                        : 'text-slate-800 hover:text-black'
                    }`}
                  >
                    {role}
                  </span>
                  {rIdx < PROFILE.openRoles.length - 1 && <span className="opacity-25">•</span>}
                </React.Fragment>
              ))}
            </div>

            <p className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {PROFILE.availability[lang]}
            </p>
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.46, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1"
          >
            <a
              href="#projects"
              onClick={() => sounds.playClick()}
              onMouseEnter={() => sounds.playHover()}
              className={`min-h-[42px] sm:min-h-[44px] px-4 sm:px-5 py-2 rounded-full font-bold text-xs sm:text-sm transition-all duration-200 flex items-center gap-2 active:scale-[0.97] whitespace-nowrap ${
                isDark
                  ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                  : 'bg-[#1D4ED8] hover:bg-[#2563EB] text-white'
              }`}
            >
              <span>{UI_COPY.hero.exploreBtn[lang]}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={PROFILE.resumePdf}
              download="CV_Idew_Bayu.pdf"
              onClick={() => sounds.playClick()}
              onMouseEnter={() => sounds.playHover()}
              className={`min-h-[42px] sm:min-h-[44px] px-4 py-2 rounded-full font-bold text-xs sm:text-sm border transition-all duration-200 flex items-center gap-2 active:scale-[0.97] whitespace-nowrap ${
                isDark
                  ? 'bg-[#1A202C] hover:bg-[#232B3A] border-slate-700/70 text-slate-200'
                  : 'bg-[#E2E8F0] hover:bg-[#CBD5E1] border-slate-300 text-slate-900'
              }`}
            >
              <FileDown className="w-4 h-4 opacity-75" />
              <span>{UI_COPY.hero.cvBtn[lang]}</span>
            </a>

            <div className="flex items-center gap-2 pl-0.5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sounds.playClick()}
                onMouseEnter={() => sounds.playHover()}
                className={`min-h-[42px] min-w-[42px] sm:min-h-[44px] sm:min-w-[44px] flex items-center justify-center rounded-full border transition-all duration-200 active:scale-[0.96] ${
                  isDark
                    ? 'bg-[#1A202C] hover:bg-[#232B3A] border-slate-700/70 text-slate-400 hover:text-white'
                    : 'bg-[#E2E8F0] hover:bg-[#CBD5E1] border-slate-300 text-slate-600 hover:text-black'
                }`}
                title="GitHub Profile"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sounds.playClick()}
                onMouseEnter={() => sounds.playHover()}
                className={`min-h-[42px] min-w-[42px] sm:min-h-[44px] sm:min-w-[44px] flex items-center justify-center rounded-full border transition-all duration-200 active:scale-[0.96] ${
                  isDark
                    ? 'bg-[#1A202C] hover:bg-[#232B3A] border-slate-700/70 text-slate-400 hover:text-white'
                    : 'bg-[#E2E8F0] hover:bg-[#CBD5E1] border-slate-300 text-slate-600 hover:text-black'
                }`}
                title="LinkedIn Profile"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Clean 4:5 Portrait with Smooth Scroll Parallax */}
        <motion.div
          style={{ y: portraitParallaxY }}
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={introDone ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.96, y: 18 }}
          transition={{ duration: 0.62, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 flex justify-center lg:justify-end pt-2 lg:pt-0"
        >
          <TiltCard isDark={isDark} maxTilt={8} className="w-64 sm:w-72 lg:w-[304px]">
            <div className="space-y-3">
              <div
                className={`aspect-[4/5] rounded-2xl overflow-hidden relative group shadow-2xl ${
                  isDark
                    ? 'bg-[#1A202C] shadow-black/75 ring-1 ring-inset ring-slate-700/70'
                    : 'bg-[#DCE3EC] shadow-slate-300/60 ring-1 ring-inset ring-slate-300'
                }`}
              >
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className={`w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-[1.03] ${
                    isDark ? 'brightness-[0.94] contrast-[1.04]' : 'contrast-[1.02]'
                  }`}
                />
                {isDark && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(ellipse at 50% 42%, transparent 55%, rgba(18, 22, 31, 0.55) 100%), linear-gradient(to top, rgba(18, 22, 31, 0.78) 0%, transparent 34%)'
                    }}
                  />
                )}
              </div>

              <div className="px-1 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <EngineeringSeal isDark={isDark} size={30} />
                  <div className="min-w-0">
                    <span
                      className={`text-xs font-extrabold block leading-tight truncate ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {PROFILE.shortName}
                    </span>
                    <span
                      className={`text-[11px] block leading-tight truncate ${
                        isDark ? 'text-slate-400' : 'text-slate-600'
                      }`}
                    >
                      {PROFILE.institution}
                    </span>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-bold shrink-0 ${
                    isDark ? 'text-blue-400' : 'text-blue-700'
                  }`}
                >
                  BNSP CADS
                </span>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </motion.section>
  );
};
