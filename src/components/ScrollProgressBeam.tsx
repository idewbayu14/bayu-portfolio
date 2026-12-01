import React, { useEffect } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion
} from 'motion/react';
import { sounds } from '../utils/audio';

interface ScrollProgressBeamProps {
  isDark?: boolean;
}

/**
 * ScrollProgressBeam
 * Ultra-minimalist GPU-composited scroll progress hairline anchored to the top viewport edge.
 * Avoids raw window scroll event listeners that trigger main-thread layout thrashing.
 */
export const ScrollProgressBeam: React.FC<ScrollProgressBeamProps> = ({ isDark = true }) => {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    let lastBucket = -1;
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      // Trigger subtle rotational tick every 3% scroll distance
      const bucket = Math.floor(latest * 34);
      if (bucket !== lastBucket) {
        lastBucket = bucket;
        sounds.playScrollTick();
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className={`fixed top-0 left-0 right-0 h-[2px] origin-left z-50 pointer-events-none ${
        isDark
          ? 'bg-gradient-to-r from-slate-700 via-blue-500 to-blue-400'
          : 'bg-gradient-to-r from-slate-300 via-blue-600 to-blue-700'
      }`}
      style={{ scaleX }}
    />
  );
};
