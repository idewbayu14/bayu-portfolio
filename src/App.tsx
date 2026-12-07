import React, { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import {
  Mail,
  FileDown,
  ArrowUpRight,
  Clock,
  Sun,
  Moon,
  Volume2,
  VolumeX
} from 'lucide-react';

import { sounds } from './utils/audio';
import { IntroPreloader } from './components/IntroPreloader';
import { ScrollProgressBeam } from './components/ScrollProgressBeam';
import { TableOfContents } from './components/TableOfContents';
import { AnimatedLogo } from './components/AnimatedLogo';
import { HeroSection } from './components/sections/HeroSection';
import { ImpactSection } from './components/sections/ImpactSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import {
  CredentialsSection,
  CredentialModalData
} from './components/sections/CredentialsSection';
import { PROFILE, COMPOSE_EMAIL_URL, Project, Lang, UI_COPY } from './data/portfolio';

const MediaLightbox = lazy(() =>
  import('./components/MediaLightbox').then((m) => ({ default: m.MediaLightbox }))
);

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return true;
    }
    return true;
  });

  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('lang') === 'id' ? 'id' : 'en';
    }
    return 'en';
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => sounds.enabled);
  const [introDone, setIntroDone] = useState<boolean>(false);
  const [selectedImage, setSelectedImage] = useState<{
    project: Project;
    index: number;
  } | null>(null);
  const [selectedCredential, setSelectedCredential] =
    useState<CredentialModalData | null>(null);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    sounds.initAutoplayUnlock();
  }, []);

  useEffect(() => {
    const updateWIBTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        })
      );
    };
    updateWIBTime();
    const interval = setInterval(updateWIBTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleToggleTheme = () => {
    sounds.playChime(isDark ? 880 : 540, isDark ? 660 : 780);
    setIsDark(!isDark);
  };

  const handleToggleLang = () => {
    sounds.playChime(lang === 'en' ? 680 : 540, lang === 'en' ? 860 : 700);
    setLang((prev) => (prev === 'en' ? 'id' : 'en'));
  };

  const handleToggleSound = () => {
    const next = sounds.toggle();
    setSoundEnabled(next);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-[100dvh] font-sans transition-colors duration-300 relative pb-28 sm:pb-32 ${
          isDark
            ? 'bg-[#12161F] text-[#F1F5F9] selection:bg-blue-500/25 selection:text-white'
            : 'bg-[#EEF2F7] text-[#0F172A] selection:bg-blue-700/15 selection:text-black'
        }`}
      >
        <AnimatePresence>
          {!introDone && (
            <IntroPreloader isDark={isDark} onComplete={() => setIntroDone(true)} />
          )}
        </AnimatePresence>

        <ScrollProgressBeam isDark={isDark} />

        {/* Subtle Studio Grain Texture (Fixed, zero grid squares) */}
        <div
          aria-hidden="true"
          className={`fixed inset-0 pointer-events-none studio-grain z-0 ${
            isDark ? 'opacity-[0.025]' : 'opacity-[0.018]'
          }`}
        />

        {/* Matte Navy-Slate Zenith Atmospheric Depth (Zero neon glow) */}
        <div
          aria-hidden="true"
          className="fixed inset-x-0 top-0 h-[480px] pointer-events-none z-0"
          style={{
            background: isDark
              ? 'radial-gradient(ellipse 75% 52% at 50% -12%, rgba(30, 58, 138, 0.24), transparent 72%)'
              : 'radial-gradient(ellipse 75% 52% at 50% -12%, rgba(219, 234, 254, 0.72), transparent 75%)'
          }}
        />

        {/* TOP NAVIGATION BAR */}
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-colors duration-200 ${
            isDark
              ? 'bg-[#12161F]/88 border-slate-700/50'
              : 'bg-[#EEF2F7]/90 border-slate-300/80'
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <a
              href="#"
              onClick={() => sounds.playClick()}
              onMouseEnter={() => sounds.playHover()}
              className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none rounded-lg py-1"
            >
              <AnimatedLogo size={34} isDark={isDark} />
              <div className="flex flex-col">
                <span
                  className={`font-bold text-xs sm:text-sm tracking-tight transition-colors ${
                    isDark
                      ? 'text-slate-100 group-hover:text-white'
                      : 'text-slate-900 group-hover:text-black'
                  }`}
                >
                  {PROFILE.shortName}
                </span>
                <span
                  className={`text-[10px] sm:text-[11px] hidden sm:block ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  CADS | ML and Systems
                </span>
              </div>
            </a>

            {/* Navigation Links */}
            <nav
              className={`hidden md:flex xl:hidden items-center gap-3.5 lg:gap-6 text-xs tracking-wide font-bold ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {[
                { href: '#overview', label: UI_COPY.nav.overview[lang] },
                { href: '#impact', label: UI_COPY.nav.impact[lang] },
                { href: '#projects', label: UI_COPY.nav.projects[lang] },
                { href: '#skills', label: UI_COPY.nav.skills[lang] },
                { href: '#credentials', label: UI_COPY.nav.credentials[lang] }
              ].map((nav) => (
                <a
                  key={nav.href}
                  href={nav.href}
                  onClick={() => sounds.playClick()}
                  onMouseEnter={() => sounds.playHover()}
                  className={`editorial-link py-1 transition-colors whitespace-nowrap ${
                    isDark ? 'hover:text-white' : 'hover:text-slate-950'
                  }`}
                >
                  {nav.label}
                </a>
              ))}
            </nav>

            {/* Clean Header Controls (Bilingual toggle, sound, theme, single contact CTA) */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={handleToggleLang}
                onMouseEnter={() => sounds.playHover()}
                data-testid="lang-toggle"
                className={`flex items-center gap-1 px-2.5 py-2 rounded-full text-[11px] font-extrabold tracking-tight border transition-all duration-200 active:scale-[0.96] ${
                  isDark
                    ? 'bg-[#1A202C] hover:bg-[#232B3A] border-slate-700/70 text-slate-300'
                    : 'bg-[#E2E8F0] hover:bg-[#CBD5E1] border-slate-300 text-slate-800'
                }`}
                title={
                  lang === 'en'
                    ? 'Switch language to Bahasa Indonesia'
                    : 'Ganti bahasa ke English'
                }
                aria-label={
                  lang === 'en'
                    ? 'Switch language to Bahasa Indonesia'
                    : 'Ganti bahasa ke English'
                }
              >
                <span
                  className={
                    lang === 'en' ? (isDark ? 'text-blue-400' : 'text-blue-700') : 'opacity-50'
                  }
                >
                  EN
                </span>
                <span className="opacity-25">/</span>
                <span
                  className={
                    lang === 'id' ? (isDark ? 'text-blue-400' : 'text-blue-700') : 'opacity-50'
                  }
                >
                  ID
                </span>
              </button>

              <button
                onClick={handleToggleSound}
                className={`hidden sm:flex items-center gap-1.5 px-2.5 py-2 rounded-full border transition-all duration-200 active:scale-[0.96] ${
                  isDark
                    ? 'bg-[#1A202C] hover:bg-[#232B3A] border-slate-700/70 text-slate-300'
                    : 'bg-[#E2E8F0] hover:bg-[#CBD5E1] border-slate-300 text-slate-700'
                }`}
                title={soundEnabled ? 'Mute Interaction Sound' : 'Enable Interaction Sound'}
                aria-label={soundEnabled ? 'Mute Interaction Sound' : 'Enable Interaction Sound'}
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className={`w-4 h-4 ${isDark ? 'text-blue-400' : 'text-blue-700'}`} />
                    <span className="hidden lg:flex items-end gap-0.5 h-3" aria-hidden="true">
                      <span className={`w-0.5 h-2 rounded-full ${isDark ? 'bg-blue-400/80' : 'bg-blue-700/80'}`} />
                      <span className={`w-0.5 h-3 rounded-full ${isDark ? 'bg-blue-400' : 'bg-blue-700'}`} />
                      <span className={`w-0.5 h-1.5 rounded-full ${isDark ? 'bg-blue-400/80' : 'bg-blue-700/80'}`} />
                    </span>
                  </>
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-500" />
                )}
              </button>

              <button
                onClick={handleToggleTheme}
                className={`p-2 rounded-full border transition-all duration-200 active:scale-[0.96] ${
                  isDark
                    ? 'bg-[#1A202C] hover:bg-[#232B3A] border-slate-700/70 text-amber-400'
                    : 'bg-[#E2E8F0] hover:bg-[#CBD5E1] border-slate-300 text-slate-800'
                }`}
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <a
                href={COMPOSE_EMAIL_URL}
                onClick={() => {
                  sounds.playClick();
                  if (navigator.clipboard) navigator.clipboard.writeText(PROFILE.email);
                }}
                onMouseEnter={() => sounds.playHover()}
                className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-2 text-xs font-bold rounded-full transition-all duration-200 active:scale-[0.97] whitespace-nowrap ${
                  isDark
                    ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                    : 'bg-[#1D4ED8] hover:bg-[#2563EB] text-white'
                }`}
                title={`Compose email offering or inquiry to ${PROFILE.email}`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{UI_COPY.header.contact[lang]}</span>
              </a>
            </div>
          </div>
        </motion.header>

        {/* TABLE OF CONTENTS (Desktop Rail + Single Unified Mobile Bar) */}
        <TableOfContents
          isDark={isDark}
          lang={lang}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />

        {/* MAIN CONTAINER */}
        <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 xl:pl-20 2xl:px-8 pt-4 sm:pt-8 space-y-16 sm:space-y-24">
          <HeroSection isDark={isDark} lang={lang} introDone={introDone} />
          <ImpactSection isDark={isDark} lang={lang} />
          <ProjectsSection
            isDark={isDark}
            lang={lang}
            onSelectImage={(project, index) => setSelectedImage({ project, index })}
          />
          <SkillsSection isDark={isDark} lang={lang} />
          <CredentialsSection
            isDark={isDark}
            lang={lang}
            onSelectCredential={(cred) => setSelectedCredential(cred)}
          />

          {/* FOOTER */}
          <footer
            className={`pt-10 border-t text-xs ${
              isDark
                ? 'border-slate-700/55 text-slate-400'
                : 'border-slate-300/80 text-slate-500'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <AnimatedLogo size={24} isDark={isDark} />
                <span className={`font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                  {PROFILE.name}
                </span>
                <span>•</span>
                <span>{PROFILE.location}</span>
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4 sm:gap-6">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 opacity-70" />
                  <span>WIB (UTC+7): {currentTime || '14:00:00'}</span>
                </span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sounds.playClick()}
                  onMouseEnter={() => sounds.playHover()}
                  className={`editorial-link transition-colors ${
                    isDark ? 'hover:text-white' : 'hover:text-slate-950'
                  }`}
                >
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sounds.playClick()}
                  onMouseEnter={() => sounds.playHover()}
                  className={`editorial-link transition-colors ${
                    isDark ? 'hover:text-white' : 'hover:text-slate-950'
                  }`}
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </footer>
        </main>

        {/* DESKTOP & TABLET FLOATING QUICK ACCESS DOCK (Unified on mobile inside TableOfContents) */}
        <aside
          aria-label="Quick Action Dock"
          className={`hidden sm:flex fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-2rem)] overflow-x-auto no-scrollbar px-3.5 py-2 rounded-full backdrop-blur-2xl border shadow-2xl items-center gap-2.5 text-xs transition-colors duration-200 ${
            isDark
              ? 'bg-[#181E2B]/95 border-slate-700/75 text-slate-200 shadow-black/75'
              : 'bg-[#182030]/95 border-slate-700/60 text-slate-200 shadow-2xl shadow-slate-900/25'
          }`}
        >
          <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-full shrink-0 text-slate-400">
            QUICK ACCESS
          </span>

          {[
            { href: 'https://bysense.batarienergy.com/', label: 'BySense' },
            { href: 'https://brin-project-kp.vercel.app/', label: 'BRIN' },
            { href: 'https://nutrimoodv.vercel.app/', label: 'NutriMood' },
            { href: 'https://cimahibattery.com/', label: 'CBI' }
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sounds.playClick()}
              onMouseEnter={() => sounds.playHover()}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full transition-colors shrink-0 bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white active:scale-[0.96]"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="w-3 h-3 text-slate-400" />
            </a>
          ))}

          <div className="w-px h-4 mx-0.5 bg-slate-700 shrink-0" />

          <a
            href={COMPOSE_EMAIL_URL}
            onClick={() => {
              sounds.playClick();
              if (navigator.clipboard) navigator.clipboard.writeText(PROFILE.email);
            }}
            onMouseEnter={() => sounds.playHover()}
            className="flex items-center gap-1 px-3 py-1 rounded-full font-bold transition-colors shrink-0 active:scale-[0.96] bg-[#2563EB] hover:bg-[#1D4ED8] text-white whitespace-nowrap"
            title={`Compose email to ${PROFILE.email}`}
          >
            <Mail className="w-3 h-3" />
            <span>{UI_COPY.header.contact[lang]}</span>
          </a>

          <a
            href={PROFILE.resumePdf}
            download="CV_Idew_Bayu.pdf"
            onClick={() => sounds.playClick()}
            onMouseEnter={() => sounds.playHover()}
            className="p-1.5 rounded-full transition-colors shrink-0 bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white active:scale-[0.96]"
            title={lang === 'id' ? 'Unduh CV (PDF)' : 'Download CV (PDF)'}
            aria-label={lang === 'id' ? 'Unduh CV (PDF)' : 'Download CV (PDF)'}
          >
            <FileDown className="w-3.5 h-3.5 text-slate-300" />
          </a>

          <button
            onClick={handleToggleSound}
            className="p-1.5 rounded-full transition-colors shrink-0 bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white active:scale-[0.96]"
            title={soundEnabled ? 'Mute Interaction Sound' : 'Enable Interaction Sound'}
            aria-label={soundEnabled ? 'Mute Interaction Sound' : 'Enable Interaction Sound'}
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-blue-400" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-slate-500" />
            )}
          </button>
        </aside>

        {/* LAZY-LOADED EDITORIAL LIGHTBOX */}
        <Suspense fallback={null}>
          <MediaLightbox
            lang={lang}
            selectedImage={selectedImage}
            selectedCredential={selectedCredential}
            onCloseImage={() => setSelectedImage(null)}
            onChangeImageIndex={(nextIndex) =>
              setSelectedImage((prev) => (prev ? { ...prev, index: nextIndex } : null))
            }
            onSelectProject={(nextProject) =>
              setSelectedImage({ project: nextProject, index: 0 })
            }
            onCloseCredential={() => setSelectedCredential(null)}
            onChangeCredentialPage={(nextPage) =>
              setSelectedCredential((prev) =>
                prev ? { ...prev, pageIndex: nextPage } : null
              )
            }
          />
        </Suspense>
      </div>
    </MotionConfig>
  );
}
