import { useEffect, useRef, type RefObject } from 'react';

interface InteractiveFieldCanvasProps {
  containerRef: RefObject<HTMLElement | null>;
}

interface KineticParticle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseAngle: number;
  angle: number;
  length: number;
  thickness: number;
  phase: number;
  driftSpeed: number;
  colorIndex: number;
  energy: number;
}

interface RippleWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

const ACCENT_RGB: ReadonlyArray<readonly [number, number, number]> = [
  [37, 99, 235],   // Architectural Cobalt (#2563EB)
  [79, 70, 229],   // Deep Indigo (#4F46E5)
  [8, 145, 178],   // Slate Cyan (#0891B2)
  [217, 119, 6],   // Subtle Warm Amber (#D97706)
];

function shortestAngleDiff(from: number, to: number): number {
  let diff = (to - from + Math.PI) % (Math.PI * 2);
  if (diff < 0) diff += Math.PI * 2;
  return diff - Math.PI;
}

export function InteractiveFieldCanvas({ containerRef }: InteractiveFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = container.clientWidth;
    let height = container.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let particles: KineticParticle[] = [];
    const ripples: RippleWave[] = [];

    const pointer = {
      targetX: width * 0.68,
      targetY: height * 0.42,
      x: width * 0.68,
      y: height * 0.42,
      vx: 0,
      vy: 0,
      active: false,
    };

    let isVisible = true;
    let isDocumentVisible = !document.hidden;
    let animationFrameId = 0;
    let time = 0;

    const buildField = () => {
      particles = [];
      const spacing = width < 640 ? 48 : 44;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const jitterX = (Math.random() - 0.5) * spacing * 0.55;
          const jitterY = (Math.random() - 0.5) * spacing * 0.55;
          const homeX = offsetX + col * spacing + jitterX;
          const homeY = offsetY + row * spacing + jitterY;
          const baseAngle =
            Math.sin(homeX * 0.0045) * 0.65 + Math.cos(homeY * 0.0055) * 0.55;

          particles.push({
            homeX,
            homeY,
            x: homeX,
            y: homeY,
            vx: 0,
            vy: 0,
            baseAngle,
            angle: baseAngle,
            length: 7 + Math.random() * 7,
            thickness: 1.4 + Math.random() * 0.9,
            phase: Math.random() * Math.PI * 2,
            driftSpeed: 0.4 + Math.random() * 0.5,
            colorIndex: Math.floor(Math.random() * ACCENT_RGB.length),
            energy: 0,
          });
        }
      }
    };

    const resize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      buildField();
      if (prefersReducedMotion) {
        drawFrame(true);
      }
    };

    const drawCapsule = (
      x: number,
      y: number,
      length: number,
      thickness: number,
      angle: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(-length * 0.5, 0);
      ctx.lineTo(length * 0.5, 0);
      ctx.lineWidth = thickness;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();
    };

    const drawFrame = (isStatic: boolean) => {
      ctx.clearRect(0, 0, width, height);
      time += 0.014;

      // Smooth pointer tracking (spring-like lerp)
      const prevPx = pointer.x;
      const prevPy = pointer.y;

      if (!pointer.active && !isStatic) {
        // Gentle autonomous orbital drift when cursor is away
        pointer.targetX = width * (0.64 + Math.sin(time * 0.55) * 0.14);
        pointer.targetY = height * (0.44 + Math.cos(time * 0.42) * 0.12);
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.12;
      pointer.y += (pointer.targetY - pointer.y) * 0.12;
      pointer.vx = pointer.x - prevPx;
      pointer.vy = pointer.y - prevPy;

      const pointerSpeed = Math.hypot(pointer.vx, pointer.vy);
      const interactionRadius = width < 640 ? 155 : 225;
      const activatedNodes: KineticParticle[] = [];

      // Update ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const ripple = ripples[i];
        ripple.radius += 9.5;
        ripple.alpha *= 0.955;

        if (ripple.alpha > 0.015 && ripple.radius < ripple.maxRadius) {
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(37, 99, 235, ${ripple.alpha.toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        } else {
          ripples.splice(i, 1);
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!isStatic) {
          // Weightless organic ambient drift around home anchor
          const ambientX = Math.sin(time * p.driftSpeed + p.phase) * 7;
          const ambientY = Math.cos(time * p.driftSpeed * 0.85 + p.phase) * 7;
          const anchorX = p.homeX + ambientX;
          const anchorY = p.homeY + ambientY;

          // Spring pull back toward ambient anchor
          p.vx += (anchorX - p.x) * 0.045;
          p.vy += (anchorY - p.y) * 0.045;

          // Cursor interaction: subtle magnetic parting + tangential swirl
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          let targetEnergy = 0;
          let targetAngle =
            p.baseAngle + Math.sin(time * 0.7 + p.phase) * 0.25;

          if (dist > 0.001 && dist < interactionRadius) {
            const norm = 1 - dist / interactionRadius;
            const eased = norm * norm;
            const nx = dx / dist;
            const ny = dy / dist;

            // Gentle repulsion + tangential vortex
            const push = (pointer.active ? 2.4 : 0.9) * eased;
            const swirl = (pointer.active ? 1.55 : 0.65) * eased;
            p.vx += nx * push - ny * swirl + pointer.vx * 0.05 * eased;
            p.vy += ny * push + nx * swirl + pointer.vy * 0.05 * eased;

            const pointerHeading = Math.atan2(dy, dx);
            targetAngle = pointerHeading + Math.PI * 0.42;
            targetEnergy = pointer.active ? Math.min(1, eased * 1.35) : eased * 0.45;
          }

          // Click ripple impulse
          for (let r = 0; r < ripples.length; r++) {
            const ripple = ripples[r];
            const rdx = p.x - ripple.x;
            const rdy = p.y - ripple.y;
            const rDist = Math.hypot(rdx, rdy);
            const bandDelta = Math.abs(rDist - ripple.radius);

            if (bandDelta < 42 && rDist > 1) {
              const waveStrength = (1 - bandDelta / 42) * ripple.alpha * 14;
              p.vx += (rdx / rDist) * waveStrength;
              p.vy += (rdy / rDist) * waveStrength;
              targetEnergy = Math.max(targetEnergy, Math.min(1, ripple.alpha * 3.2));
            }
          }

          // Damping and integration
          p.vx *= 0.86;
          p.vy *= 0.86;
          p.x += p.vx;
          p.y += p.vy;

          p.angle += shortestAngleDiff(p.angle, targetAngle) * 0.14;
          p.energy += (targetEnergy - p.energy) * 0.12;
        }

        const speedBoost = Math.min(8, pointerSpeed * 0.12) * p.energy;
        const drawnLength = p.length + speedBoost;

        if (p.energy > 0.08) {
          const [r, g, b] = ACCENT_RGB[p.colorIndex];
          const alpha = 0.22 + p.energy * 0.68;
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;

          if (p.energy > 0.35 && activatedNodes.length < 36) {
            activatedNodes.push(p);
          }
        } else {
          ctx.strokeStyle = 'rgba(17, 18, 21, 0.16)';
        }

        drawCapsule(p.x, p.y, drawnLength, p.thickness, p.angle);
      }

      // Ultra-fine architectural proximity lines only between closely activated nodes
      if (!isStatic && activatedNodes.length > 1) {
        ctx.lineWidth = 0.65;
        for (let i = 0; i < activatedNodes.length; i++) {
          const a = activatedNodes[i];
          for (let j = i + 1; j < activatedNodes.length; j++) {
            const b = activatedNodes[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 78) {
              const lineAlpha = (1 - dist / 78) * Math.min(a.energy, b.energy) * 0.28;
              ctx.strokeStyle = `rgba(37, 99, 235, ${lineAlpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }
    };

    const tick = () => {
      if (!isVisible || !isDocumentVisible || prefersReducedMotion) {
        animationFrameId = 0;
        return;
      }
      drawFrame(false);
      animationFrameId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!prefersReducedMotion && isVisible && isDocumentVisible && animationFrameId === 0) {
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = event.clientX - rect.left;
      pointer.targetY = event.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && target.closest('a, button')) {
        return;
      }
      const rect = container.getBoundingClientRect();
      ripples.push({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        radius: 6,
        maxRadius: Math.max(width, height) * 0.55,
        alpha: 0.48,
      });
    };

    const handleVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
      if (isDocumentVisible) {
        startLoop();
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);
    container.addEventListener('click', handleClick);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    resize();
    startLoop();

    return () => {
      if (animationFrameId !== 0) {
        window.cancelAnimationFrame(animationFrameId);
      }
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('click', handleClick);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
