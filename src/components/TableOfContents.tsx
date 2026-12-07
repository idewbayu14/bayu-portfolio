import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp, X, ArrowUpRight, Mail, FileDown, Volume2, VolumeX } from 'lucide-react';
import { sounds } from '../utils/audio';
import { PROFILE, COMPOSE_EMAIL_URL, Lang, LocalizedText, UI_COPY } from '../data/portfolio';

export interface TocItem {
  id: string;
  label: LocalizedText;
  shortLabel: LocalizedText;
}

const TOC_ITEMS: TocItem[] = [
  {
    id: "overview",
    label: { en: "Overview and Profile", id: "Ringkasan & Profil" },
    shortLabel: { en: "Overview", id: "Ringkasan" }
  },
  {
    id: "impact",
    label: { en: "Measurable Impact", id: "Dampak Terukur" },
    shortLabel: { en: "Impact Metrics", id: "Metrik Dampak" }
  },
  {
    id: "batari-bysense",
    label: { en: "BySense Solar IoT", id: "BySense Surya IoT" },
    shortLabel: { en: "BySense IoT", id: "BySense IoT" }
  },
  {
    id: "zoom-petcare",
    label: { en: "Zoom Petcare OCR", id: "Zoom Petcare OCR" },
    shortLabel: { en: "Zoom Petcare", id: "Zoom Petcare" }
  },
  {
    id: "brin-autonomous",
    label: { en: "BRIN Autonomous AI", id: "BRIN Riset AI" },
    shortLabel: { en: "BRIN Vehicle AI", id: "BRIN Riset AI" }
  },
  {
    id: "nutrimood-recommender",
    label: { en: "NutriMood Recommender", id: "NutriMood AI" },
    shortLabel: { en: "NutriMood", id: "NutriMood" }
  },
  {
    id: "cimahi-battery",
    label: { en: "CBI Battery Platform", id: "Platform CBI" },
    shortLabel: { en: "CBI Platform", id: "Platform CBI" }
  },
  {
    id: "calisfun-edtech",
    label: { en: "Calisfun EdTech Platform", id: "Platform Calisfun" },
    shortLabel: { en: "Calisfun", id: "Calisfun" }
  },
  {
    id: "skills",
    label: { en: "Engineering Stack", id: "Keahlian Teknis" },
    shortLabel: { en: "Technical Stack", id: "Keahlian" }
  },
  {
    id: "credentials",
    label: { en: "Education, CADS and TOEFL", id: "Pendidikan & Sertifikasi" },
    shortLabel: { en: "Credentials", id: "Kredensial" }
  }
];

const LIVE_LINKS = [
  { href: "https://bysense.batarienergy.com/", label: "BySense Platform" },
  { href: "https://brin-project-kp.vercel.app/", label: "BRIN Vehicle AI" },
  { href: "https://nutrimoodv.vercel.app/", label: "NutriMood App" },
  { href: "https://cimahibattery.com/", label: "Cimahi Battery" }
];

interface TableOfContentsProps {
  isDark: boolean;
  lang: Lang;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  isDark,
  lang,
  soundEnabled,
  onToggleSound
}) => {
  const [activeId, setActiveId] = useState<string>("overview");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    let rafId: number | null = null;
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (window.scrollY < 40) {
          setActiveId(TOC_ITEMS[0].id);
          return;
        }
        const scrollPosition = window.scrollY + 240;
        for (let i = TOC_ITEMS.length - 1; i >= 0; i--) {
          const item = TOC_ITEMS[i];
          const el = document.getElementById(item.id);
          if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY;
            if (scrollPosition >= top) {
              setActiveId(item.id);
              break;
            }
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isDrawerOpen) {
        setIsDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDrawerOpen]);

  const handleClick = (id: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    sounds.playClick();
    setIsDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const activeIndex = TOC_ITEMS.findIndex((t) => t.id === activeId);
  const activeItem = TOC_ITEMS[activeIndex] || TOC_ITEMS[0];

  return (
    <>
      {/* 1. DESKTOP LEFT RAIL (Stripe Press / Poor Charlie style, zero glow blur) */}
      <aside
        aria-label="Table of Contents"
        className="fixed left-5 xl:left-8 2xl:left-12 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-start select-none"
      >
        <nav className="flex flex-col gap-2.5 items-start py-2">
          {TOC_ITEMS.map((item, index) => {
            const isActive = activeId === item.id;
            const isHovered = hoveredId === item.id;

            const baseWidth = Math.max(18, 52 - index * 3.1);
            const barWidth = isHovered ? 60 : isActive ? 54 : baseWidth;

            return (
              <div
                key={item.id}
                className="flex items-center gap-3.5 group/item cursor-pointer py-0.5"
                onClick={(e) => handleClick(item.id, e)}
                onMouseEnter={() => {
                  setHoveredId(item.id);
                  sounds.playHover();
                }}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div
                  style={{ width: `${barWidth}px` }}
                  className={`h-[2px] rounded-full transition-all duration-300 ${
                    isActive
                      ? isDark
                        ? "bg-blue-400 scale-y-125"
                        : "bg-blue-700 scale-y-125"
                      : isHovered
                      ? isDark
                        ? "bg-slate-200 scale-y-110"
                        : "bg-slate-800 scale-y-110"
                      : isDark
                      ? "bg-slate-700/80 group-hover/item:bg-slate-400"
                      : "bg-slate-400/75 group-hover/item:bg-slate-700"
                  }`}
                />

                <div className="flex items-center overflow-hidden">
                  <span
                    className={`text-xs tracking-tight font-extrabold transition-all duration-300 whitespace-nowrap ${
                      isActive
                        ? isDark
                          ? "text-white opacity-100 translate-x-0"
                          : "text-slate-950 opacity-100 translate-x-0"
                        : isHovered
                        ? isDark
                          ? "text-slate-300 opacity-90 translate-x-0"
                          : "text-slate-700 opacity-90 translate-x-0"
                        : "opacity-0 -translate-x-2 pointer-events-none w-0"
                    }`}
                  >
                    {item.shortLabel[lang]}
                  </span>
                </div>
              </div>
            );
          })}
        </nav>

        <div
          className={`mt-3 pl-0.5 text-[10px] tabular-nums font-bold tracking-widest ${
            isDark ? "text-blue-400/80" : "text-blue-700/80"
          }`}
        >
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(TOC_ITEMS.length).padStart(2, "0")}
        </div>
      </aside>

      {/* 2. MOBILE & TABLET SINGLE UNIFIED FLOATING BAR (No Stacked Double Bars on 375px!) */}
      <div className="sm:hidden fixed bottom-3.5 left-1/2 -translate-x-1/2 z-40 w-[calc(100vw-1.5rem)] max-w-sm select-none">
        <div
          className={`px-2.5 py-1.5 rounded-full backdrop-blur-2xl border shadow-2xl flex items-center justify-between gap-2 text-xs ${
            isDark
              ? "bg-[#181E2B]/95 border-slate-700/70 text-slate-100 shadow-black/70"
              : "bg-[#182030]/95 border-slate-700/60 text-slate-100 shadow-slate-900/25"
          }`}
        >
          <button
            onClick={() => {
              sounds.playClick();
              setIsDrawerOpen(true);
            }}
            className="flex items-center gap-2 px-2 py-1 rounded-full hover:bg-white/[0.08] transition-colors min-w-0"
            aria-label="Open Navigation and Live Platforms"
          >
            <div className="flex flex-col gap-[2px] items-start shrink-0">
              <span className="h-[2px] w-3 rounded-full bg-blue-400" />
              <span className="h-[2px] w-2 rounded-full bg-slate-400" />
            </div>
            <span className="tabular-nums font-extrabold text-[10.5px] text-slate-400 shrink-0">
              {String(activeIndex + 1).padStart(2, "0")}/{String(TOC_ITEMS.length).padStart(2, "0")}
            </span>
            <span className="font-extrabold tracking-tight truncate max-w-[110px]">
              {activeItem.shortLabel[lang]}
            </span>
            <ChevronUp className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={COMPOSE_EMAIL_URL}
              onClick={() => {
                sounds.playClick();
                if (navigator.clipboard) navigator.clipboard.writeText(PROFILE.email);
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full font-bold text-[11px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white active:scale-[0.96] transition-colors"
            >
              <Mail className="w-3 h-3" />
              <span>{UI_COPY.header.contact[lang]}</span>
            </a>

            <button
              onClick={onToggleSound}
              className="p-1.5 rounded-full bg-slate-800/80 text-slate-200 active:scale-[0.96]"
              aria-label={soundEnabled ? "Mute Interaction Sound" : "Enable Interaction Sound"}
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-blue-400" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-slate-500" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Tablet medium chapter pill (between sm 640px and xl 1280px, safely above desktop dock) */}
      <div className="hidden sm:block xl:hidden fixed bottom-[4.35rem] left-1/2 -translate-x-1/2 z-40 select-none">
        <button
          onClick={() => {
            sounds.playClick();
            setIsDrawerOpen(true);
          }}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-full backdrop-blur-2xl border shadow-xl flex items-center gap-2.5 text-xs transition-all duration-200 active:scale-[0.96] ${
            isDark
              ? "bg-[#181E2B]/95 border-slate-700/70 text-slate-100 shadow-black/70 hover:bg-[#202838]"
              : "bg-white/95 border-slate-300 text-slate-900 shadow-slate-400/20 hover:bg-slate-50"
          }`}
          aria-label="Open Table of Contents"
        >
          <div className="flex flex-col gap-[2px] items-start shrink-0">
            <span className={`h-[2px] w-3.5 rounded-full ${isDark ? "bg-blue-400" : "bg-blue-700"}`} />
            <span className={`h-[2px] w-2.5 rounded-full ${isDark ? "bg-slate-500" : "bg-slate-400"}`} />
            <span className={`h-[2px] w-1.5 rounded-full ${isDark ? "bg-slate-600" : "bg-slate-400"}`} />
          </div>
          <span className={`tabular-nums font-extrabold text-[11px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            {String(activeIndex + 1).padStart(2, "0")}/{String(TOC_ITEMS.length).padStart(2, "0")}
          </span>
          <span className="w-px h-3 bg-slate-500/40" />
          <span className="font-extrabold tracking-tight max-w-[160px] truncate">
            {activeItem.shortLabel[lang]}
          </span>
          <ChevronUp className={`w-3.5 h-3.5 ${isDark ? "text-slate-400" : "text-slate-500"}`} />
        </button>
      </div>

      {/* 3. MOBILE & TABLET SLIDE-UP BOTTOM SHEET DRAWER */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="xl:hidden fixed inset-0 z-50 flex flex-col justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => {
                sounds.playClick();
                setIsDrawerOpen(false);
              }}
              className="absolute inset-0 bg-[#0B0F17]/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className={`relative z-10 w-full max-h-[84vh] rounded-t-3xl border-t shadow-2xl flex flex-col overflow-hidden ${
                isDark
                  ? "bg-[#12161F] border-slate-700/70 text-slate-100"
                  : "bg-[#EEF2F7] border-slate-300 text-slate-900"
              }`}
            >
              <div className="pt-3 pb-1 flex justify-center">
                <div className={`w-10 h-1 rounded-full ${isDark ? "bg-slate-700" : "bg-slate-300"}`} />
              </div>

              <div className={`px-5 py-3 border-b flex items-center justify-between ${isDark ? "border-slate-700/60" : "border-slate-300"}`}>
                <div>
                  <span className={`text-[11px] tabular-nums font-bold block ${isDark ? "text-blue-400" : "text-blue-700"}`}>
                    {String(activeIndex + 1).padStart(2, "0")} {lang === 'id' ? 'dari' : 'of'}{' '}
                    {String(TOC_ITEMS.length).padStart(2, "0")}
                  </span>
                  <h3 className="text-base font-extrabold tracking-tight">
                    {lang === 'id' ? 'Navigasi & Sistem Live' : 'Navigation & Live Systems'}
                  </h3>
                </div>

                <button
                  onClick={() => {
                    sounds.playClick();
                    setIsDrawerOpen(false);
                  }}
                  className={`min-w-[40px] min-h-[40px] flex items-center justify-center p-2 rounded-full transition-colors ${
                    isDark
                      ? "text-slate-400 hover:text-white hover:bg-slate-800"
                      : "text-slate-500 hover:text-black hover:bg-slate-200"
                  }`}
                  aria-label="Close Navigation Drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto px-4 py-3 space-y-5 pb-8">
                {/* Chapter List */}
                <div className="space-y-1">
                  {TOC_ITEMS.map((item, index) => {
                    const isActive = activeId === item.id;
                    const baseWidth = Math.max(16, 40 - index * 2.5);

                    return (
                      <button
                        key={item.id}
                        onClick={(e) => handleClick(item.id, e)}
                        className={`w-full min-h-[44px] px-3 py-2 rounded-xl flex items-center justify-between text-left transition-colors active:scale-[0.99] ${
                          isActive
                            ? isDark
                              ? "bg-blue-500/15"
                              : "bg-blue-700/10"
                            : isDark
                            ? "hover:bg-slate-800/70"
                            : "hover:bg-slate-200/70"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0 pr-3">
                          <div
                            style={{ width: `${baseWidth}px` }}
                            className={`h-[2px] rounded-full shrink-0 ${
                              isActive
                                ? isDark
                                  ? "bg-blue-400"
                                  : "bg-blue-700"
                                : isDark
                                ? "bg-slate-700"
                                : "bg-slate-300"
                            }`}
                          />
                          <span
                            className={`text-xs tabular-nums font-bold shrink-0 ${
                              isActive ? (isDark ? "text-blue-400" : "text-blue-700") : "text-slate-500"
                            }`}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`text-sm font-bold tracking-tight truncate ${
                              isActive
                                ? isDark
                                  ? "text-white"
                                  : "text-slate-950"
                                : isDark
                                ? "text-slate-300"
                                : "text-slate-700"
                            }`}
                          >
                            {item.label[lang]}
                          </span>
                        </div>
                        {isActive && (
                          <span className={`shrink-0 w-1.5 h-1.5 rounded-full ${isDark ? 'bg-blue-400' : 'bg-blue-700'}`} />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Quick Live Links (Replacing Mobile Overlapping Dock) */}
                <div className={`pt-4 border-t space-y-2.5 ${isDark ? "border-slate-700/60" : "border-slate-300"}`}>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block px-1">
                    {lang === 'id' ? 'Platform Live & Unduh CV' : 'Live Verified Platforms & CV'}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {LIVE_LINKS.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sounds.playClick()}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                          isDark
                            ? "bg-[#1A202C] border border-slate-700/60 text-slate-200 hover:bg-slate-800"
                            : "bg-white border border-slate-300 text-slate-800 hover:bg-slate-100"
                        }`}
                      >
                        <span className="truncate">{link.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-70 shrink-0" />
                      </a>
                    ))}
                  </div>
                  <a
                    href={PROFILE.resumePdf}
                    download="CV_Idew_Bayu.pdf"
                    onClick={() => sounds.playClick()}
                    className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                      isDark
                        ? "bg-[#2563EB] hover:bg-[#1D4ED8] text-white"
                        : "bg-[#1D4ED8] hover:bg-[#2563EB] text-white"
                    }`}
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'id' ? 'Unduh CV Lengkap (PDF)' : 'Download Full CV (PDF)'}
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
