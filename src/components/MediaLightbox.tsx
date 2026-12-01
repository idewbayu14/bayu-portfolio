import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { sounds } from '../utils/audio';
import { Lang, Project } from '../data/portfolio';
import { CredentialModalData } from './sections/CredentialsSection';

interface MediaLightboxProps {
  lang: Lang;
  selectedImage: { project: Project; index: number } | null;
  selectedCredential: CredentialModalData | null;
  onCloseImage: () => void;
  onChangeImageIndex: (nextIndex: number) => void;
  onCloseCredential: () => void;
  onChangeCredentialPage: (nextPage: number) => void;
}

/**
 * Editorial Fullscreen Canvas Lightbox
 * Replaces clunky dark bordered modal boxes with floating frosted gallery controls
 * so the high-resolution photography or certificate occupies full visual focus.
 */
export const MediaLightbox: React.FC<MediaLightboxProps> = ({
  lang,
  selectedImage,
  selectedCredential,
  onCloseImage,
  onChangeImageIndex,
  onCloseCredential,
  onChangeCredentialPage
}) => {
  const isOpen = Boolean(selectedImage || selectedCredential);

  useEffect(() => {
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
        onCloseImage();
        onCloseCredential();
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
    selectedImage,
    selectedCredential,
    onCloseImage,
    onCloseCredential,
    onChangeImageIndex,
    onChangeCredentialPage
  ]);

  return (
    <AnimatePresence>
      {selectedImage && (
        <motion.div
          key="project-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#0B0F17]/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6"
          onClick={() => {
            sounds.playClick();
            onCloseImage();
          }}
        >
          {/* Floating Top Controls Pill */}
          <div
            className="flex items-center justify-between max-w-6xl w-full mx-auto gap-3 z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-3.5 py-2 rounded-full bg-[#181E2B]/90 border border-slate-700/70 backdrop-blur-xl flex items-center gap-2.5 min-w-0">
              <span className="text-xs tabular-nums font-bold text-blue-400 shrink-0">
                {selectedImage.project.number}
              </span>
              <span className="text-slate-600">/</span>
              <span className="text-xs sm:text-sm font-bold text-white truncate">
                {selectedImage.project.images[selectedImage.index].title[lang]}
              </span>
              <span className="text-xs tabular-nums text-slate-400 shrink-0 pl-1">
                ({selectedImage.index + 1}/{selectedImage.project.images.length})
              </span>
            </div>

            <button
              onClick={() => {
                sounds.playClick();
                onCloseImage();
              }}
              onMouseEnter={() => sounds.playHover()}
              className="p-2.5 rounded-full bg-[#181E2B]/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/70 backdrop-blur-xl transition-transform active:scale-95 shrink-0"
              aria-label="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Edge-Free Fullscreen Center Stage */}
          <div
            className="relative flex-1 min-h-0 flex items-center justify-center my-3 sm:my-4"
            onClick={(e) => e.stopPropagation()}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedImage.project.images[selectedImage.index].url}
                src={selectedImage.project.images[selectedImage.index].url}
                alt={selectedImage.project.images[selectedImage.index].title[lang]}
                initial={{ opacity: 0, filter: 'blur(3px)', scale: 0.985 }}
                animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                exit={{ opacity: 0, filter: 'blur(3px)' }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-[68vh] sm:max-h-[75vh] w-auto max-w-full object-contain rounded-xl shadow-2xl select-none"
              />
            </AnimatePresence>

            {selectedImage.project.images.length > 1 && (
              <>
                <button
                  onClick={() => {
                    sounds.playClick();
                    onChangeImageIndex(
                      (selectedImage.index - 1 + selectedImage.project.images.length) %
                        selectedImage.project.images.length
                    );
                  }}
                  onMouseEnter={() => sounds.playHover()}
                  className="absolute left-1 sm:left-4 p-2.5 sm:p-3 rounded-full bg-[#181E2B]/90 hover:bg-slate-800 text-white border border-slate-700/70 backdrop-blur-xl transition-transform active:scale-95 shadow-xl"
                  aria-label="Previous Image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => {
                    sounds.playClick();
                    onChangeImageIndex(
                      (selectedImage.index + 1) % selectedImage.project.images.length
                    );
                  }}
                  onMouseEnter={() => sounds.playHover()}
                  className="absolute right-1 sm:right-4 p-2.5 sm:p-3 rounded-full bg-[#181E2B]/90 hover:bg-slate-800 text-white border border-slate-700/70 backdrop-blur-xl transition-transform active:scale-95 shadow-xl"
                  aria-label="Next Image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Floating Frosted Bottom Caption Pill */}
          <div
            className="max-w-3xl w-full mx-auto px-4 py-3 rounded-2xl bg-[#181E2B]/90 border border-slate-700/70 backdrop-blur-xl text-xs text-slate-300 leading-relaxed text-center z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-bold text-white mr-1.5">
              {lang === 'id' ? 'Detail Gambar:' : 'Figure Details:'}
            </span>
            {selectedImage.project.images[selectedImage.index].caption[lang]}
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
          className="fixed inset-0 z-50 bg-[#0B0F17]/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6"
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
                  {selectedCredential.pages.map((p, idx) => (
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
