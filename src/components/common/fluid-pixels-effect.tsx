"use client";

/**
 * FluidPixelsEffect
 * Drop-in for Next.js + Tailwind + shadcn projects.
 *
 * Usage:
 *   <div className="w-full h-48">
 *     <FluidPixelsEffect text="Hello World" />
 *   </div>
 *
 *   <div className="w-full h-48">
 *     <FluidPixelsEffect text="Hello" fontSize={120} textColor="#ff4500" fontFamily="Georgia" />
 *   </div>
 *
 *   <div className="w-full h-48">
 *     <FluidPixelsEffect image="/logo.svg" />
 *   </div>
 */

import { useEffect, useRef, useState } from "react";

// ─── Props ────────────────────────────────────────────────────────────────────

export interface FluidPixelsEffectProps {
  /** Text to pixelate. Takes priority over `image`. */
  text?: string;
  /** CSS font-family for text. Default: "sans-serif" */
  fontFamily?: string;
  /** Font size in px for text. Default: 140 */
  fontSize?: number;
  /** Text color. Default: "#000000" */
  textColor?: string;
  /** Image URL (same-origin or CORS-enabled). Used when no `text`. */
  image?: string;
  /** Particle block size px — smaller = denser. Default: 7 */
  particleSize?: number;
  /** Mouse radius px. Default: 65 */
  dispersionRadius?: number;
  /** Snap-back speed 0.01–0.3. Default: 0.02 */
  returnSpeed?: number;
  /** Damping 0.8–0.99. Default: 0.85 */
  friction?: number;
  /** Push strength. Default: 4 */
  repulsionStrength?: number;
  /** Swirl 0–1. Default: 0.05 */
  swirl?: number;
  /** Fade in on mount. Default: true */
  fadeIn?: boolean;
  /** Fade duration seconds. Default: 0.6 */
  fadeInDuration?: number;
  className?: string;
}

// ─── Particle type ────────────────────────────────────────────────────────────

interface P {
  x: number; y: number;
  ox: number; oy: number;
  vx: number; vy: number;
  color: string; size: number;
}

// ─── Pure helpers (no React) ──────────────────────────────────────────────────

/** Render text onto a canvas and return it. */
function makeTextCanvas(
  text: string,
  fontSize: number,
  fontFamily: string,
  color: string
): HTMLCanvasElement | null {
  try {
    const PAD = Math.ceil(fontSize * 0.15);
    const font = `bold ${fontSize}px ${fontFamily}, sans-serif`;

    // Measure
    const m = document.createElement("canvas");
    m.width = 1; m.height = 1;
    const mc = m.getContext("2d")!;
    mc.font = font;
    const met = mc.measureText(text);

    const w = Math.ceil(met.width) + PAD * 2;
    const h = Math.ceil(fontSize * 1.5);
    if (w < 1 || h < 1) return null;

    // Draw
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const cx = c.getContext("2d")!;
    cx.font = font;
    cx.fillStyle = color;
    cx.textBaseline = "alphabetic";
    cx.fillText(text, PAD, Math.ceil(fontSize * 1.1));
    return c;
  } catch {
    return null;
  }
}

/** Load an image URL → canvas via fetch (avoids CORS taint). */
function loadImageCanvas(url: string): Promise<HTMLCanvasElement> {
  return new Promise((resolve, reject) => {
    // data URIs go straight to Image element
    if (url.startsWith("data:") || url.startsWith("blob:")) {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        c.width = img.naturalWidth; c.height = img.naturalHeight;
        c.getContext("2d")!.drawImage(img, 0, 0);
        resolve(c);
      };
      img.onerror = reject;
      img.src = url;
      return;
    }

    // Use fetch → createImageBitmap so canvas is never tainted
    fetch(url)
      .then(r => r.blob())
      .then(b => createImageBitmap(b))
      .then(bmp => {
        const c = document.createElement("canvas");
        c.width = bmp.width; c.height = bmp.height;
        c.getContext("2d")!.drawImage(bmp, 0, 0);
        bmp.close();
        resolve(c);
      })
      .catch(reject);
  });
}

/** Sample pixels from a source canvas → particle array + scaled clean canvas. */
function sample(
  src: HTMLCanvasElement,
  containerW: number,
  containerH: number,
  particleSize: number,
  dispersionRadius: number
) {
  const MAX = 20_000;
  const dpr = window.devicePixelRatio || 1;

  if (!src.width || !src.height) return null;

  const cw = containerW || 800;
  const ch = containerH > 50 ? containerH : (cw * src.height) / src.width;
  const scale = Math.min(cw / src.width, ch / src.height);

  const cssW = Math.floor(src.width * scale);
  const cssH = Math.floor(src.height * scale);
  const imgW = Math.floor(cssW * dpr);
  const imgH = Math.floor(cssH * dpr);
  if (!imgW || !imgH) return null;

  const pad    = Math.ceil(dispersionRadius * 2.5 * dpr);
  const cssPad = Math.ceil(dispersionRadius * 2.5);

  const oc = document.createElement("canvas");
  oc.width = imgW; oc.height = imgH;
  const octx = oc.getContext("2d")!;
  octx.drawImage(src, 0, 0, imgW, imgH);

  let id: ImageData;
  try { id = octx.getImageData(0, 0, imgW, imgH); }
  catch { return null; } // tainted canvas

  const d = id.data;
  const ps: P[] = [];
  let step = Math.max(1, Math.round(particleSize * dpr));
  if (Math.ceil(imgW / step) * Math.ceil(imgH / step) > MAX)
    step = Math.ceil(Math.sqrt((imgW * imgH) / MAX));

  for (let y = 0; y < imgH; y += step) {
    for (let x = 0; x < imgW; x += step) {
      let maxA = 0, bi = (y * imgW + x) * 4;
      for (let sy = y; sy < Math.min(y + step, imgH); sy++)
        for (let sx = x; sx < Math.min(x + step, imgW); sx++) {
          const si = (sy * imgW + sx) * 4;
          if (d[si + 3] > maxA) { maxA = d[si + 3]; bi = si; }
        }
      if (maxA > 10)
        ps.push({ x: x+pad, y: y+pad, ox: x+pad, oy: y+pad, vx: 0, vy: 0,
          color: `rgb(${d[bi]},${d[bi+1]},${d[bi+2]})`, size: step });
    }
  }

  if (!ps.length) return null;

  return {
    particles: ps, clean: oc, pad,
    dims: { w: imgW+pad*2, h: imgH+pad*2, cW: cssW+cssPad*2, cH: cssH+cssPad*2, cssPad },
  };
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function FluidPixelsEffect({
  text,
  fontFamily  = "sans-serif",
  fontSize    = 140,
  textColor   = "#000000",
  image,
  particleSize       = 7,
  dispersionRadius   = 65,
  returnSpeed        = 0.02,
  friction           = 0.85,
  repulsionStrength  = 4,
  swirl              = 0.05,
  fadeIn             = true,
  fadeInDuration     = 0.6,
  className,
}: FluidPixelsEffectProps) {

  const wrapRef    = useRef<HTMLDivElement>(null);
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const ctxRef     = useRef<CanvasRenderingContext2D | null>(null);
  const psRef      = useRef<P[]>([]);
  const cleanRef   = useRef<HTMLCanvasElement | null>(null);
  const padRef     = useRef(0);
  const mouseRef   = useRef({ x: -9999, y: -9999, vx: 0, vy: 0 });
  const rafRef     = useRef<number | undefined>(undefined);
  const srcRef     = useRef<HTMLCanvasElement | null>(null);   // for resize
  const resizeRef  = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const [ready, setReady]   = useState(false);
  const [err,   setErr]     = useState("");
  const [dims,  setDims]    = useState({ w:0, h:0, cW:0, cH:0, cssPad:0 });

  // ── apply source canvas ────────────────────────────────────────────────────
  const apply = (src: HTMLCanvasElement) => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const result = sample(src, wrap.clientWidth, wrap.clientHeight, particleSize, dispersionRadius);
    if (!result) { setErr("Could not sample pixels (check CORS or text visibility)."); return; }

    cleanRef.current = result.clean;
    padRef.current   = result.pad;
    psRef.current    = result.particles;
    setDims(result.dims);
    setErr("");
    setReady(true);
  };

  // ── load source on prop change ─────────────────────────────────────────────
  useEffect(() => {
    setReady(false);
    setErr("");
    let cancelled = false;

    if (text) {
      // synchronous — draw text to offscreen canvas directly
      const c = makeTextCanvas(text, fontSize, fontFamily, textColor);
      if (!c) { setErr("Failed to render text."); return; }
      srcRef.current = c;
      apply(c);
      return;
    }

    if (image) {
      loadImageCanvas(image)
        .then(c => { if (!cancelled) { srcRef.current = c; apply(c); } })
        .catch(e => { if (!cancelled) { console.error(e); setErr("Failed to load image."); } });
      return () => { cancelled = true; };
    }

    setErr("Provide a `text` or `image` prop.");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, fontSize, fontFamily, textColor, image]);

  // ── re-sample on particleSize / dispersionRadius change ───────────────────
  useEffect(() => {
    if (srcRef.current && ready) apply(srcRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [particleSize, dispersionRadius]);

  // ── resize observer ────────────────────────────────────────────────────────
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeRef.current);
      resizeRef.current = setTimeout(() => {
        if (srcRef.current) apply(srcRef.current);
      }, 150);
    });
    ro.observe(el);
    return () => { ro.disconnect(); clearTimeout(resizeRef.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── animation loop ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (!ready) return;
    ctxRef.current = canvasRef.current?.getContext("2d") ?? null;

    const tick = () => {
      const c   = canvasRef.current;
      const base = cleanRef.current;
      const ctx  = ctxRef.current;
      if (!c || !base || !ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const pad = padRef.current;
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.drawImage(base, pad, pad);

      const { x:mx, y:my, vx:mvx, vy:mvy } = mouseRef.current;
      const mspd = Math.sqrt(mvx*mvx + mvy*mvy);
      const sr   = dispersionRadius * dpr;
      const ss   = repulsionStrength * dpr;
      const maxV = sr * 0.5;

      for (const p of psRef.current) {
        const dx = mx - p.x, dy = my - p.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < sr && dist > 0 && mspd > 0.3) {
          const f = (1 - dist/sr) ** 2;
          const a = Math.atan2(dy, dx);
          p.vx += mvx * f * ss * 0.2;
          p.vy += mvy * f * ss * 0.2;
          p.vx -= Math.cos(a) * f * ss * 0.08;
          p.vy -= Math.sin(a) * f * ss * 0.08;
          p.vx += Math.sin(a) * f * ss * swirl * 0.2;
          p.vy -= Math.cos(a) * f * ss * swirl * 0.2;
        }
        p.vx += (p.ox - p.x) * returnSpeed;
        p.vy += (p.oy - p.y) * returnSpeed;
        p.vx = Math.max(-maxV, Math.min(maxV, p.vx * friction));
        p.vy = Math.max(-maxV, Math.min(maxV, p.vy * friction));
        p.x += p.vx; p.y += p.vy;
        if (Math.abs(p.x-p.ox) + Math.abs(p.y-p.oy) > p.size)
          ctx.clearRect(p.ox, p.oy, p.size, p.size);
      }

      for (const p of psRef.current) {
        if (Math.abs(p.x-p.ox) + Math.abs(p.y-p.oy) > 0.3) {
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size);
          const spd = Math.sqrt(p.vx*p.vx + p.vy*p.vy);
          if (spd > 1.5) {
            const tl = Math.min(spd*0.7, p.size*5);
            const nx = -p.vx/spd, ny = -p.vy/spd;
            const steps = Math.min(Math.ceil(tl/p.size), 4);
            for (let s = 1; s <= steps; s++)
              ctx.fillRect(p.x + nx*(tl/steps)*s, p.y + ny*(tl/steps)*s, p.size, p.size);
          }
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [ready, dispersionRadius, returnSpeed, friction, repulsionStrength, swirl]);

  // ── pointer ────────────────────────────────────────────────────────────────
  const onMove = (e: React.PointerEvent) => {
    const c = canvasRef.current; if (!c) return;
    const r = c.getBoundingClientRect();
    const nx = (e.clientX - r.left) * (c.width / r.width);
    const ny = (e.clientY - r.top)  * (c.height / r.height);
    const prev = mouseRef.current, fresh = prev.x < -9e3;
    mouseRef.current = {
      x: nx, y: ny,
      vx: prev.vx*0.5 + (fresh ? 0 : nx-prev.x)*0.5,
      vy: prev.vy*0.5 + (fresh ? 0 : ny-prev.y)*0.5,
    };
  };
  const onLeave = () => { mouseRef.current = { x:-9999, y:-9999, vx:0, vy:0 }; };

  // ── render ─────────────────────────────────────────────────────────────────
  return (
    <div
      ref={wrapRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`relative flex items-center justify-center w-full h-full overflow-visible touch-none${className ? ` ${className}` : ""}`}
      style={{ minHeight: 50 }}
    >
      <canvas
        ref={canvasRef}
        width={dims.w}
        height={dims.h}
        style={{
          width:   dims.cW || "100%",
          height:  dims.cH || "100%",
          margin:  dims.cssPad ? -dims.cssPad : 0,
          opacity: ready ? 1 : 0,
          transition: fadeIn ? `opacity ${fadeInDuration}s ease` : undefined,
        }}
      />
      {err && (
        <p className="absolute text-red-500 text-sm text-center px-4">⚠ {err}</p>
      )}
    </div>
  );
}