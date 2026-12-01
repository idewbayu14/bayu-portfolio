import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion, animate } from 'motion/react';

interface AnimatedCounterProps {
  value: string;
  className?: string;
}

/**
 * AnimatedCounter
 * Parses display metric strings (e.g. "~80%", "600+", "94.2%", "467") and smoothly
 * animates numeric digits once upon viewport entry while preserving prefixes and suffixes.
 * Uses tabular-nums styling in parent to avoid horizontal layout jitter.
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ value, className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const shouldReduceMotion = useReducedMotion();

  // Extract optional prefix (~), numeric part, decimals, and trailing suffix (%, +)
  const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  const prefix = match?.[1] ?? '';
  const numericStr = match?.[2] ?? '';
  const targetNum = parseFloat(numericStr);
  const suffix = match?.[3] ?? '';
  const decimalPlaces = numericStr.includes('.') ? numericStr.split('.')[1].length : 0;

  const [displayText, setDisplayText] = useState<string>(value);

  useEffect(() => {
    if (!match || isNaN(targetNum) || shouldReduceMotion) {
      setDisplayText(value);
      return;
    }

    if (!isInView) {
      return;
    }

    const controls = animate(0, targetNum, {
      duration: 1.15,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        const formatted =
          decimalPlaces > 0 ? latest.toFixed(decimalPlaces) : Math.round(latest).toString();
        setDisplayText(`${prefix}${formatted}${suffix}`);
      },
    });

    return () => controls.stop();
  }, [isInView, shouldReduceMotion, value, targetNum, prefix, suffix, decimalPlaces]);

  return (
    <span ref={ref} className={`tabular-nums inline-block ${className}`}>
      {displayText}
    </span>
  );
};
