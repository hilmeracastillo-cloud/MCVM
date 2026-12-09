import { useEffect, useRef } from 'react';

interface WavingVenezuelaFlagProps {
  darkMode?: boolean;
}

function drawFivePointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerRadius: number,
  innerRadius: number,
  rotationRad: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotationRad);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function createBaseFlagCanvas(width: number, height: number): HTMLCanvasElement {
  const offscreen = document.createElement('canvas');
  offscreen.width = width;
  offscreen.height = height;
  const ctx = offscreen.getContext('2d');
  if (!ctx) return offscreen;

  const bandH = height / 3;

  // Authentic Venezuelan tricolor stripes with rich archival textile hues
  ctx.fillStyle = '#F2C12E'; // Sovereign Gold Yellow
  ctx.fillRect(0, 0, width, bandH + 1);

  ctx.fillStyle = '#0C2D75'; // Sovereign Deep Blue
  ctx.fillRect(0, bandH, width, bandH + 1);

  ctx.fillStyle = '#B81D24'; // Sovereign Crimson Red
  ctx.fillRect(0, bandH * 2, width, bandH + 2);

  // Subtle woven textile grain texture
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  for (let y = 0; y < height; y += 4) {
    ctx.fillRect(0, y, width, 1);
  }

  // 8 white five-pointed stars arranged in an upward arc centered in the blue stripe
  const starCount = 8;
  const arcCenterX = width * 0.5;
  const arcCenterY = height * 0.655;
  const arcRadius = Math.min(width * 0.25, height * 0.255);
  const startAngle = -Math.PI * 0.81;
  const endAngle = -Math.PI * 0.19;
  const outerR = Math.max(8, Math.min(width, height) * 0.029);
  const innerR = outerR * 0.4;

  ctx.fillStyle = '#FFFFFF';
  for (let i = 0; i < starCount; i++) {
    const t = i / (starCount - 1);
    const angle = startAngle + t * (endAngle - startAngle);
    const sx = arcCenterX + Math.cos(angle) * arcRadius;
    const sy = arcCenterY + Math.sin(angle) * arcRadius;
    // Slight radial tilt following the arc
    const tilt = angle + Math.PI / 2;
    drawFivePointStar(ctx, sx, sy, outerR, innerR, tilt);
  }

  return offscreen;
}

export function WavingVenezuelaFlag({ darkMode = false }: WavingVenezuelaFlagProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let baseFlag: HTMLCanvasElement | null = null;
    let rafId = 0;
    let startTime = performance.now();

    const setupSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(320, Math.round(rect.width));
      height = Math.max(240, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Slight vertical bleed so waving top/bottom edges never expose blank gaps
      baseFlag = createBaseFlagCanvas(width, height + 64);
    };

    setupSize();

    const resizeObserver = new ResizeObserver(() => {
      setupSize();
      if (reducedMotion) renderFrame(0);
    });
    resizeObserver.observe(canvas);

    const renderFrame = (elapsedSec: number) => {
      if (!baseFlag) return;
      ctx.clearRect(0, 0, width, height);

      const sliceWidth = 3;
      const ampPrimary = Math.min(18, height * 0.026);
      const ampSecondary = ampPrimary * 0.35;
      const freq1 = (Math.PI * 2.6) / width;
      const freq2 = (Math.PI * 5.2) / width;
      const speed1 = 1.65;
      const speed2 = 2.4;

      // Draw rippled vertical slices with realistic cloth lighting/shading
      for (let x = 0; x < width; x += sliceWidth) {
        const progress = x / width;
        // Cloth ripples gently from left hoist to right fly
        const damp = 0.55 + 0.45 * progress;
        const phase1 = x * freq1 - elapsedSec * speed1;
        const phase2 = x * freq2 - elapsedSec * speed2;

        const yOffset =
          (Math.sin(phase1) * ampPrimary + Math.sin(phase2) * ampSecondary) * damp;

        // Derivative gives surface slope for realistic cloth fold highlights & shadows
        const slope =
          (Math.cos(phase1) * 0.72 + Math.cos(phase2) * 0.28) * damp;

        ctx.drawImage(
          baseFlag,
          x,
          0,
          sliceWidth,
          baseFlag.height,
          x,
          yOffset - 32,
          sliceWidth + 0.7,
          baseFlag.height
        );

        if (slope > 0) {
          ctx.fillStyle = `rgba(255, 255, 255, ${(slope * 0.17).toFixed(3)})`;
          ctx.fillRect(x, 0, sliceWidth + 0.5, height);
        } else {
          ctx.fillStyle = `rgba(6, 12, 24, ${(Math.abs(slope) * 0.25).toFixed(3)})`;
          ctx.fillRect(x, 0, sliceWidth + 0.5, height);
        }
      }
    };

    if (reducedMotion) {
      renderFrame(0.6);
    } else {
      const tick = (now: number) => {
        const elapsed = (now - startTime) / 1000;
        renderFrame(elapsed);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Subtle atmospheric veil so floating photographic cards & masthead read crisply */}
      <div
        className={`absolute inset-0 transition-colors duration-300 ${
          darkMode
            ? 'bg-gradient-to-b from-[#090E16]/52 via-[#090E16]/34 to-[#090E16]/58'
            : 'bg-gradient-to-b from-[#0D1626]/24 via-[#0D1626]/14 to-[#0D1626]/32'
        }`}
      />
    </div>
  );
}
