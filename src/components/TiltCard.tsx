import React, { useRef, useCallback } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion
} from 'motion/react';
import { sounds } from '../utils/audio';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  isDark?: boolean;
  enableGlare?: boolean;
}

/**
 * TiltCard
 * 120fps Spring-Physics 3D perspective card.
 * Driven strictly via MotionValues & useSpring (zero React state re-renders on hover).
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = "",
  maxTilt = 7,
  isDark = true,
  enableGlare = true
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawScale = useMotionValue(1);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const springConfig = { stiffness: 280, damping: 24, mass: 0.6 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const scale = useSpring(rawScale, { stiffness: 320, damping: 26 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      rawRotateX.set(-((y - centerY) / centerY) * maxTilt);
      rawRotateY.set(((x - centerX) / centerX) * maxTilt);

      glareX.set((x / rect.width) * 100);
      glareY.set((y / rect.height) * 100);
    },
    [shouldReduceMotion, maxTilt, rawRotateX, rawRotateY, glareX, glareY]
  );

  const handleMouseEnter = useCallback(() => {
    if (!shouldReduceMotion) {
      rawScale.set(1.014);
      glareOpacity.set(isDark ? 0.16 : 0.12);
    }
    sounds.playCardFriction();
  }, [shouldReduceMotion, rawScale, glareOpacity, isDark]);

  const handleMouseLeave = useCallback(() => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawScale.set(1);
    glareOpacity.set(0);
  }, [rawRotateX, rawRotateY, rawScale, glareOpacity]);

  const glareBg = useMotionTemplate`radial-gradient(circle 280px at ${glareX}% ${glareY}%, ${
    isDark ? 'rgba(255, 255, 255, 0.20)' : 'rgba(255, 255, 255, 0.42)'
  }, transparent 80%)`;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={
        shouldReduceMotion
          ? undefined
          : {
              transformPerspective: 1000,
              rotateX,
              rotateY,
              scale,
              transformStyle: 'preserve-3d',
            }
      }
      className={`relative will-change-transform ${className}`}
    >
      {children}

      {/* Crystalline Specular Glare Reflection */}
      {enableGlare && !shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20 overflow-hidden"
          style={{
            opacity: glareOpacity,
            background: glareBg,
          }}
        />
      )}
    </motion.div>
  );
};
