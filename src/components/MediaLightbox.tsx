import React, { useEffect, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  X
} from 'lucide-react';
import { sounds } from '../utils/audio';
import { Lang, PROJECTS, Project, UI_COPY } from '../data/portfolio';
import { CredentialModalData } from './sections/CredentialsSection';

interface MediaLightboxProps {
  lang: Lang;
  selectedImage: { project: Project; index: number } | null;
  selectedCredential: CredentialModalData | null;
  onCloseImage: () => void;
  onChangeImageIndex: (nextIndex: number) => void;
  onSelectProject?: (nextProject: Project) => void;
  onCloseCredential: () => void;
  onChangeCredentialPage: (nextPage: number) => void;
}

/**
 * Interactive Project Theater & Document Inspector
 * Inspired by studio showcase choreography: clicking a snapshot expands into
 * a full-bleed horizontal gallery track with smooth click-to-zoom focus and
 * continuous project-to-project metadata browsing at the bottom bar.
 */
export const MediaLightbox: React.FC<MediaLightboxProps> = ({
  lang,
  selectedImage,
  selectedCredential,
  onCloseImage,
  onChangeImageIndex,
  onSelectProject,
  onCloseCredential,
  onChangeCredentialPage
}) => {
  const isOpen = Boolean(selectedImage || selectedCredential);
  const [isZoomed, setIsZoomed] = useState(false);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const [cursorIntent, setCursorIntent] = useState<'zoom' | 'fit' | 'prev' | 'next' | null>(
    null
  );

  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const smoothX = useSpring(pointerX, { stiffness: 450, damping: 35 });
  const smoothY = useSpring(pointerY, { stiffness: 450, damping: 35 });

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setIsZoomed(false);
    setCursorIntent(null);
  }, [selectedImage?.project.id]);

  useEffect(() => {
    if (!isOpen) {
      setIsZoomed(false);
      setCursorIntent(null);
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isZoomed) {
          setIsZoomed(false);
        } else {
          onCloseImage();
          onCloseCredential();
        }
      } else if (e.key === 'ArrowRight') {
        if (selectedImage && selectedImage.project.images.length > 1) {
          sounds.playClick();
          onChangeImageIndex((selectedImage.index + 1) % selectedImage.project.images.length);
        } else if (selectedCredential && selectedCredential.pages.length > 1) {
          sounds.playClick();
          onChangeCredentialPage(
            (selectedCredential.pageIndex + 1) % selectedCredential.pages.length
          );
        }
      } else if (e.key === 'ArrowLeft') {
        if (selectedImage && selectedImage.project.images.length > 1) {
          sounds.playClick();
          onChangeImageIndex(
            (selectedImage.index - 1 + selectedImage.project.images.length) %
              selectedImage.project.images.length
          );
        } else if (selectedCredential && selectedCredential.pages.length > 1) {
          sounds.playClick();
          onChangeCredentialPage(
            (selectedCredential.pageIndex - 1 + selectedCredential.pages.length) %
              selectedCredential.pages.length
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isOpen,
    isZoomed,
    selectedImage,
    selectedCredential,
    onCloseImage,
    onCloseCredential,
    onChangeImageIndex,
    onChangeCredentialPage
  ]);

  const currentProjectIdx = selectedImage
    ? PROJECTS.findIndex((p) => p.id === selectedImage.project.id)
    : -1;
  const prevProject =
    currentProjectIdx >= 0
      ? PROJECTS[(currentProjectIdx - 1 + PROJECTS.length) % PROJECTS.length]
      : null;
  const nextProject =
    currentProjectIdx >= 0 ? PROJECTS[(currentProjectIdx + 1) % PROJECTS.length] : null;

  // Deterministic slide width + center X calculation for 60fps spring horizontal track
  const isMobile = viewportWidth < 640;
  const isTablet = viewportWidth >= 640 && viewportWidth < 1024;
  const slideW = isMobile
    ? Math.max(260, viewportWidth - 32)
    : isTablet
    ? isZoomed
      ? Math.min(viewportWidth - 48, 920)
      : Math.min(viewportWidth * 0.72, 680)
    : isZoomed
    ? Math.min(viewportWidth * 0.84, 1180)
    : Math.min(viewportWidth * 0.56, 820);
  const slideGap = isMobile ? 16 : isTablet ? 20 : 28;
  const trackX = selectedImage
    ? (viewportWidth - slideW) / 2 - selectedImage.index * (slideW + slideGap)
    : 0;

  return (
    <AnimatePresence>
      {selectedImage && (
        <motion.div
          key="project-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-[#0B0E14]/96 backdrop-blur-2xl flex flex-col justify-between overflow-hidden"
          onClick={() => {
            sounds.playClick();
            onCloseImage();
          }}
        >
          {/* Minimal Studio Header Bar */}
          <div
            className="flex items-center justify-between px-4 sm:px-8 pt-4 sm:pt-6 pb-2 gap-3 z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-xs font-extrabold tabular-nums text-blue-400 shrink-0">
                {selectedImage.project.number}
              </span>
              <span className="text-slate-600 shrink-0">/</span>
              <h3 className="text-xs sm:text-sm font-bold text-slate-100 truncate">
                {selectedImage.project.title[lang]}
              </h3>
              <span className="hidden xs:inline text-xs tabular-nums text-slate-400 shrink-0">
                ({selectedImage.index + 1}/{selectedImage.project.images.length})
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setIsZoomed((prev) => !prev);
                }}
                onMouseEnter={() => sounds.playHover()}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#181E2B] hover:bg-slate-800 border border-slate-700/70 text-xs font-bold text-slate-200 transition-colors active:scale-[0.97]"
              >
                {isZoomed ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5 text-blue-400" />
                    <span>{lang === 'id' ? 'Tampilan Normal' : 'Fit Strip'}</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5 text-blue-400" />
                    <span>{lang === 'id' ? 'Perbesar Gambar' : 'Zoom Focus'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  onCloseImage();
                }}
                onMouseEnter={() => sounds.playHover()}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#181E2B] hover:bg-slate-800 border border-slate-700/70 text-xs font-bold text-slate-200 hover:text-white transition-colors active:scale-[0.97]"
                aria-label="Close Preview"
              >
                <span>{lang === 'id' ? 'Tutup' : 'Close'}</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Center Horizontal Momentum Track */}
          <div
            className="relative flex-1 min-h-0 flex items-center overflow-hidden select-none"
            onClick={(e) => e.stopPropagation()}
            onMouseMove={(e) => {
              pointerX.set(e.clientX);
              pointerY.set(e.clientY);
            }}
            onMouseLeave={() => setCursorIntent(null)}
          >
            {/* Floating Contextual Indicator Pill inside Gallery Track (Desktop Fine Pointer Only) */}
            <AnimatePresence>
              {cursorIntent && !isMobile && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    left: smoothX,
                    top: smoothY
                  }}
                  className="fixed -translate-x-1/2 -translate-y-1/2 pointer-events-none z-40 px-3 py-1.5 rounded-full bg-[#2563EB] text-white text-[11px] font-extrabold shadow-xl flex items-center gap-1.5"
                >
                  {cursorIntent === 'prev' && <ArrowLeft className="w-3.5 h-3.5" />}
                  {cursorIntent === 'next' && <ArrowRight className="w-3.5 h-3.5" />}
                  {cursorIntent === 'zoom' && (
                    <>
                      <Maximize2 className="w-3 h-3" />
                      <span>{lang === 'id' ? 'Perbesar' : 'Zoom'}</span>
                    </>
                  )}
                  {cursorIntent === 'fit' && (
                    <>
                      <Minimize2 className="w-3 h-3" />
                      <span>{lang === 'id' ? 'Normal' : 'Fit'}</span>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              animate={{ x: trackX }}
              transition={{ type: 'spring', stiffness: 250, damping: 30, mass: 0.9 }}
              className="flex items-center will-change-transform"
              style={{ gap: `${slideGap}px` }}
            >
              {selectedImage.project.images.map((img, idx) => {
                const isActive = idx === selectedImage.index;
                const isBefore = idx < selectedImage.index;
                return (
                  <motion.div
                    key={img.url}
                    onClick={() => {
                      sounds.playClick();
                      if (isActive) {
                        setIsZoomed((prev) => !prev);
                      } else {
                        onChangeImageIndex(idx);
                      }
                    }}
                    onMouseEnter={() => {
                      if (isActive) {
                        setCursorIntent(isZoomed ? 'fit' : 'zoom');
                      } else {
                        setCursorIntent(isBefore ? 'prev' : 'next');
                      }
                    }}
                    animate={{
                      opacity: isActive ? 1 : isZoomed ? 0.22 : 0.42,
                      scale: isActive ? 1 : 0.93
                    }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      width: `${slideW}px`,
                      flexShrink: 0
                    }}
                    className={`rounded-2xl overflow-hidden border transition-colors ${
                      isActive
                        ? 'border-slate-700/80 shadow-2xl shadow-black/80 cursor-pointer'
                        : 'border-slate-800/60 cursor-pointer hover:opacity-75'
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.title[lang]}
                      className={`w-full object-contain bg-[#12161F] select-none transition-all duration-300 ${
                        isZoomed && isActive
                          ? 'max-h-[70vh] sm:max-h-[76vh]'
                          : 'max-h-[48vh] sm:max-h-[58vh]'
                      }`}
                    />
                  </motion.div>
                );
              })}
            </motion.div>

            {selectedImage.project.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    onChangeImageIndex(
                      (selectedImage.index - 1 + selectedImage.project.images.length) %
                        selectedImage.project.images.length
                    );
                  }}
                  onMouseEnter={() => {
                    setCursorIntent(null);
                    sounds.playHover();
                  }}
                  className="absolute left-2 sm:left-5 p-2.5 sm:p-3 rounded-full bg-[#181E2B]/90 hover:bg-slate-800 text-white border border-slate-700/70 backdrop-blur-xl transition-transform active:scale-95 shadow-xl z-30"
                  aria-label="Previous Image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    onChangeImageIndex(
                      (selectedImage.index + 1) % selectedImage.project.images.length
                    );
                  }}
                  onMouseEnter={() => {
                    setCursorIntent(null);
                    sounds.playHover();
                  }}
                  className="absolute right-2 sm:right-5 p-2.5 sm:p-3 rounded-full bg-[#181E2B]/90 hover:bg-slate-800 text-white border border-slate-700/70 backdrop-blur-xl transition-transform active:scale-95 shadow-xl z-30"
                  aria-label="Next Image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* 3-Column Bottom Editorial Metadata Bar (Mirko Video 2 Inspiration) */}
          <div
            className="border-t border-slate-800/80 bg-[#0D1119]/90 backdrop-blur-xl px-4 sm:px-8 py-4 sm:py-5 z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              {/* Left: Organization, Live Link & Prev Project */}
              <div className="lg:col-span-3 flex flex-wrap lg:flex-col items-center lg:items-start justify-between gap-1.5 text-xs">
                <div className="space-y-0.5">
                  <div className="font-bold text-slate-200">
                    {selectedImage.project.organization}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {selectedImage.project.timeframe}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-0.5">
                  {selectedImage.project.liveUrl && (
                    <a
                      href={selectedImage.project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sounds.playClick()}
                      className="inline-flex items-center gap-1 font-bold text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <span>{UI_COPY.projects.visitLive[lang]}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {onSelectProject && prevProject && (
                    <button
                      type="button"
                      onClick={() => {
                        sounds.playClick();
                        onSelectProject(prevProject);
                      }}
                      className="inline-flex items-center gap-1 text-slate-400 hover:text-white font-semibold transition-colors"
                    >
                      <ArrowLeft className="w-3 h-3" />
                      <span>{prevProject.number}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Center: Active Slide Title, Caption & Slide Dots */}
              <div className="lg:col-span-6 text-left lg:text-center space-y-1.5">
                <div className="text-xs sm:text-sm font-extrabold text-white">
                  {selectedImage.project.images[selectedImage.index].title[lang]}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed max-w-2xl mx-auto">
                  {selectedImage.project.images[selectedImage.index].caption[lang]}
                </p>

                {selectedImage.project.images.length > 1 && (
                  <div className="flex items-center lg:justify-center gap-1.5 pt-1">
                    {selectedImage.project.images.map((_, dIdx) => (
                      <button
                        key={dIdx}
                        type="button"
                        onClick={() => {
                          sounds.playClick();
                          onChangeImageIndex(dIdx);
                        }}
                        aria-label={`Slide ${dIdx + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-200 ${
                          dIdx === selectedImage.index
                            ? 'w-5 bg-[#2563EB]'
                            : 'w-1.5 bg-slate-600 hover:bg-slate-400'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Stack Summary & Next Project */}
              <div className="lg:col-span-3 hidden lg:flex flex-col items-end justify-center gap-1.5 text-right text-xs">
                <span className="text-[11px] font-semibold text-slate-400 truncate max-w-full">
                  {selectedImage.project.stack.slice(0, 4).join(' · ')}
                </span>
                {onSelectProject && nextProject && (
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      onSelectProject(nextProject);
                    }}
                    className="inline-flex items-center gap-1.5 font-bold text-slate-200 hover:text-blue-400 transition-colors"
                  >
                    <span>
                      {lang === 'id' ? 'Proyek Berikutnya' : 'Next Project'} ({nextProject.number})
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {selectedCredential && (
        <motion.div
          key="credential-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#0B0E14]/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6"
          onClick={() => {
            sounds.playClick();
            onCloseCredential();
          }}
        >
          {/* Top Floating Bar */}
          <div
            className="flex flex-wrap items-center justify-between max-w-5xl w-full mx-auto gap-3 z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-3.5 py-2 rounded-full bg-[#181E2B]/90 border border-slate-700/70 backdrop-blur-xl flex items-center gap-2.5 min-w-0">
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#2563EB]/20 text-blue-300 shrink-0">
                {selectedCredential.badge}
              </span>
              <span className="text-xs sm:text-sm font-bold text-white truncate">
                {selectedCredential.title}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0 ml-auto">
              {selectedCredential.pages.length > 1 && (
                <div className="flex items-center gap-1 p-1 rounded-full bg-[#181E2B]/90 border border-slate-700/70 backdrop-blur-xl">
                  {selectedCredential.pages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        sounds.playClick();
                        onChangeCredentialPage(idx);
                      }}
                      onMouseEnter={() => sounds.playHover()}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                        selectedCredential.pageIndex === idx
                          ? 'bg-[#2563EB] text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {idx === 0
                        ? lang === 'id'
                          ? 'Halaman 1'
                          : 'Page 1'
                        : lang === 'id'
                        ? 'Halaman 2'
                        : 'Page 2'}
                    </button>
                  ))}
                </div>
              )}

              <button
                onClick={() => {
                  sounds.playClick();
                  onCloseCredential();
                }}
                onMouseEnter={() => sounds.playHover()}
                className="p-2.5 rounded-full bg-[#181E2B]/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/70 backdrop-blur-xl transition-transform active:scale-95"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Center Stage Document */}
          <div
            className="relative flex-1 min-h-0 flex items-center justify-center my-3 sm:my-4"
            onClick={(e) => e.stopPropagation()}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedCredential.pages[selectedCredential.pageIndex].url}
                src={selectedCredential.pages[selectedCredential.pageIndex].url}
                alt={selectedCredential.pages[selectedCredential.pageIndex].label}
                initial={{ opacity: 0, filter: 'blur(3px)', scale: 0.985 }}
                animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                exit={{ opacity: 0, filter: 'blur(3px)' }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-[68vh] sm:max-h-[75vh] w-auto max-w-full object-contain rounded-xl shadow-2xl select-none"
              />
            </AnimatePresence>

            {selectedCredential.pages.length > 1 && (
              <>
                <button
                  onClick={() => {
                    sounds.playClick();
                    onChangeCredentialPage(
                      (selectedCredential.pageIndex - 1 + selectedCredential.pages.length) %
                        selectedCredential.pages.length
                    );
                  }}
                  onMouseEnter={() => sounds.playHover()}
                  className="absolute left-1 sm:left-4 p-2.5 sm:p-3 rounded-full bg-[#181E2B]/90 hover:bg-slate-800 text-white border border-slate-700/70 backdrop-blur-xl transition-transform active:scale-95 shadow-xl"
                  aria-label="Previous Page"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => {
                    sounds.playClick();
                    onChangeCredentialPage(
                      (selectedCredential.pageIndex + 1) % selectedCredential.pages.length
                    );
                  }}
                  onMouseEnter={() => sounds.playHover()}
                  className="absolute right-1 sm:right-4 p-2.5 sm:p-3 rounded-full bg-[#181E2B]/90 hover:bg-slate-800 text-white border border-slate-700/70 backdrop-blur-xl transition-transform active:scale-95 shadow-xl"
                  aria-label="Next Page"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Floating Bottom Credential Caption */}
          <div
            className="max-w-3xl w-full mx-auto px-4 py-3 rounded-2xl bg-[#181E2B]/90 border border-slate-700/70 backdrop-blur-xl text-xs text-slate-300 leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-bold text-white">{selectedCredential.subtitle}</span>
            <span className="tabular-nums text-[11px] text-slate-400 break-words">
              {selectedCredential.pages[selectedCredential.pageIndex].caption}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
