import React, { useRef, useCallback } from 'react';
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion
} from 'motion/react';
import { sounds } from '../utils/audio';

interface SpotlightSurfaceProps {
  children: React.ReactNode;
  className?: string;
  isDark?: boolean;
  onClick?: () => void;
  enableSound?: boolean;
}

/**
 * SpotlightSurface
 * Compositor-friendly cursor spotlight container inspired by 21st.dev & Linear.
 * Uses MotionValues (zero React re-renders on pointer move) to project a subtle
 * radial platinum reflection along surfaces without heavy nested borders or shadows.
 */
export const SpotlightSurface: React.FC<SpotlightSurfaceProps> = ({
  children,
  className = '',
  isDark = true,
  onClick,
  enableSound = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const spotlightOpacity = useMotionValue(0);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    },
    [shouldReduceMotion, mouseX, mouseY]
  );

  const handleMouseEnter = useCallback(() => {
    if (!shouldReduceMotion) {
      spotlightOpacity.set(1);
    }
    if (enableSound) {
      sounds.playCardFriction();
    }
  }, [shouldReduceMotion, spotlightOpacity, enableSound]);

  const handleMouseLeave = useCallback(() => {
    spotlightOpacity.set(0);
  }, [spotlightOpacity]);

  const backgroundGlow = useMotionTemplate`radial-gradient(520px circle at ${mouseX}px ${mouseY}px, ${
    isDark ? 'rgba(96, 165, 250, 0.055)' : 'rgba(29, 78, 216, 0.035)'
  }, transparent 75%)`;

  const borderGlow = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${
    isDark ? 'rgba(96, 165, 250, 0.24)' : 'rgba(29, 78, 216, 0.18)'
  }, transparent 70%)`;

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group/spotlight relative rounded-2xl transition-colors duration-300 ${className}`}
    >
      {/* Interactive Surface Sheen Layer (pointer-events-none, GPU composited) */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-0"
            style={{
              opacity: spotlightOpacity,
              background: backgroundGlow,
            }}
          />
          {/* Subtle Border Specular Catch */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300 z-0 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] p-[1px]"
            style={{
              opacity: spotlightOpacity,
              background: borderGlow,
            }}
          />
        </>
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
