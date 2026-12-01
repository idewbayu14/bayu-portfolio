import React, { useEffect, useRef } from 'react';

interface Node3D {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  radius: number;
  pulsePhase: number;
}

interface DataLattice3DProps {
  isDark: boolean;
  className?: string;
}

/**
 * Lightweight 3D sphere lattice rendered via 2D Canvas projection.
 * Uses deterministic golden-angle point distribution, drops expensive per-frame
 * shadowBlur passes, and renders a single crisp static frame under reduced motion.
 */
export const DataLattice3D: React.FC<DataLattice3DProps> = ({ isDark, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId: number | null = null;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 480);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
      if (prefersReducedMotion) drawFrame();
    };
    window.addEventListener('resize', handleResize);

    // Deterministic Fibonacci sphere point distribution (no layout jitter)
    const nodeCount = 46;
    const nodes: Node3D[] = [];
    const spreadX = 215;
    const spreadY = 140;
    const spreadZ = 175;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const yUnit = 1 - (i / (nodeCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - yUnit * yUnit));
      const theta = goldenAngle * i;
      const shell = 0.65 + ((i * 37) % 10) * 0.035;

      const x = Math.cos(theta) * radiusAtY * spreadX * shell;
      const y = yUnit * spreadY * shell;
      const z = Math.sin(theta) * radiusAtY * spreadZ * shell;

      nodes.push({
        x,
        y,
        z,
        baseX: x,
        baseY: y,
        baseZ: z,
        radius: 1.3 + ((i * 13) % 5) * 0.25,
        pulsePhase: (i * 0.45) % (Math.PI * 2),
      });
    }

    let rotX = 0.16;
    let rotY = 0.22;
    let targetRotX = 0.16;
    let targetRotY = 0.22;

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const mx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const my = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      targetRotY = Math.max(-0.5, Math.min(0.5, mx * 0.7));
      targetRotX = Math.max(-0.4, Math.min(0.4, -my * 0.5));
    };

    if (!prefersReducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    const fov = 380;
    let time = 0;

    const drawFrame = () => {
      if (!prefersReducedMotion) {
        time += 0.007;
        rotX += (targetRotX + Math.sin(time * 0.6) * 0.04 - rotX) * 0.05;
        rotY += (targetRotY + time * 0.055 - rotY) * 0.05;
      }

      ctx.clearRect(0, 0, width, height);

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      const projected = nodes.map((node) => {
        const x1 = node.baseX * cosY - node.baseZ * sinY;
        const z1 = node.baseZ * cosY + node.baseX * sinY;
        const y1 = node.baseY * cosX - z1 * sinX;
        const z2 = z1 * cosX + node.baseY * sinX;

        const distance = fov + z2 + 250;
        const scale = fov / Math.max(distance, 50);

        return {
          sx: width / 2 + x1 * scale,
          sy: height / 2 + y1 * scale,
          scale,
          radius: node.radius * scale,
          pulse: prefersReducedMotion ? 0 : Math.sin(time * 2 + node.pulsePhase),
        };
      });

      const maxDistance = 95;

      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const p2 = projected[j];
          const dx = p1.sx - p2.sx;
          const dy = p1.sy - p2.sy;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * (isDark ? 0.24 : 0.16);
            ctx.beginPath();
            ctx.moveTo(p1.sx, p1.sy);
            ctx.lineTo(p2.sx, p2.sy);
            ctx.strokeStyle = isDark
              ? `rgba(148, 163, 184, ${alpha})`
              : `rgba(30, 41, 59, ${alpha})`;
            ctx.lineWidth = 0.8 * Math.min(p1.scale, p2.scale);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(p.radius, 0.8), 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? p.pulse > 0.45
            ? 'rgba(96, 165, 250, 0.9)'
            : 'rgba(148, 163, 184, 0.5)'
          : p.pulse > 0.45
          ? 'rgba(29, 78, 216, 0.85)'
          : 'rgba(71, 85, 105, 0.45)';
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (!prefersReducedMotion) {
        window.removeEventListener('pointermove', handlePointerMove);
      }
      if (animId !== null) {
        cancelAnimationFrame(animId);
      }
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none transition-opacity duration-500 ${className}`}
    />
  );
};
