import React, { useCallback, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { AnimatedLogo } from './AnimatedLogo';

interface IntroPreloaderProps {
  isDark: boolean;
  onComplete: () => void;
}

/**
 * IntroPreloader
 * Waits until the GSAP monogram "IB" completely finishes drawing all strokes and nodes,
 * holds briefly (~260ms) so the completed emblem registers cleanly, then wipes upward.
 */
export const IntroPreloader: React.FC<IntroPreloaderProps> = ({ isDark, onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const completedRef = useRef(false);
  const holdTimerRef = useRef<number | null>(null);

  const finishSafely = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (shouldReduceMotion) {
      finishSafely();
      return;
    }

    // Failsafe cap (3.4s) if GSAP callback is ever interrupted
    const failsafe = window.setTimeout(finishSafely, 3400);
    return () => {
      window.clearTimeout(failsafe);
      if (holdTimerRef.current !== null) {
        window.clearTimeout(holdTimerRef.current);
      }
    };
  }, [shouldReduceMotion, finishSafely]);

  const handleLogoDrawn = useCallback(() => {
    if (completedRef.current) return;
    holdTimerRef.current = window.setTimeout(finishSafely, 260);
  }, [finishSafely]);

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      initial={{ y: 0, opacity: 1 }}
      exit={{ y: '-100%', opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
      onClick={finishSafely}
      role="presentation"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 cursor-pointer select-none ${
        isDark ? 'bg-[#12161F]' : 'bg-[#EEF2F7]'
      }`}
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <AnimatedLogo
          size={76}
          isDark={isDark}
          interactive={false}
          strokeWidth={2.2}
          speedScale={1.6}
          onAnimationComplete={handleLogoDrawn}
        />
      </motion.div>

      <div
        className={`w-28 h-[2px] rounded-full overflow-hidden ${
          isDark ? 'bg-slate-800' : 'bg-slate-300'
        }`}
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full w-full origin-left ${
            isDark ? 'bg-[#2563EB]' : 'bg-[#1D4ED8]'
          }`}
        />
      </div>
    </motion.div>
  );
};
