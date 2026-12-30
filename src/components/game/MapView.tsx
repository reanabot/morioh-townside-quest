import { useCallback, useEffect, useImperativeHandle, useRef, type ReactNode, type Ref } from "react";

export const WORLD = 2000; // size of the town in screen pixels at zoom 1
const MAX_K = 2.2;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export type MapHandle = { flyTo: (ux: number, uy: number, k: number, ms?: number) => Promise<void>; zoomBy: (f: number) => void; home: () => void };

/** Camera: drag to pan, wheel / pinch to zoom, smooth fly-to. Children share one transform so hotspots stay aligned. */
export function MapView({ ref, children }: { ref: Ref<MapHandle>; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const cam = useRef({ x: 0, y: 0, k: 1 });
  const raf = useRef(0);
  const pts = useRef(new Map<number, { x: number; y: number }>());
  const drag = useRef({ moved: 0, dragged: false, pinch: 0 });

  const view = () => { const r = box.current?.getBoundingClientRect(); const vw = r?.width ?? 1, vh = r?.height ?? 1; return { vw, vh, min: Math.max(vw / WORLD, vh / WORLD), left: r?.left ?? 0, top: r?.top ?? 0 }; };
  const apply = useCallback((c: { x: number; y: number; k: number }) => {
    const { vw, vh, min } = view();
    const k = clamp(c.k, min, MAX_K);
    const x = clamp(c.x, vw - WORLD * k, 0), y = clamp(c.y, vh - WORLD * k, 0);
    cam.current = { x, y, k };
    if (world.current) world.current.style.transform = `translate3d(${x}px,${y}px,0) scale(${k})`;
    box.current?.style.setProperty("--k", String(k));
  }, []);
  const zoomAt = useCallback((px: number, py: number, next: number) => {
    const { min } = view(); const c = cam.current; const nk = clamp(next, min, MAX_K); const r = nk / c.k;
    apply({ k: nk, x: px - (px - c.x) * r, y: py - (py - c.y) * r });
  }, [apply]);
  const flyTo = useCallback((ux: number, uy: number, k: number, ms = 700) => new Promise<void>((done) => {
    cancelAnimationFrame(raf.current);
    const { vw, vh, min } = view(); const from = { ...cam.current }; const tk = clamp(k, min, MAX_K);
    const to = { k: tk, x: vw / 2 - (ux / 1000) * WORLD * tk, y: vh / 2 - (uy / 1000) * WORLD * tk };
    const t0 = performance.now();
    const step = (now: number) => {
      const t = clamp((now - t0) / ms, 0, 1); const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      apply({ k: from.k + (to.k - from.k) * e, x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e });
      if (t < 1) raf.current = requestAnimationFrame(step); else done();
    };
    raf.current = requestAnimationFrame(step);
  }), [apply]);
  const home = useCallback(() => { const { min } = view(); void flyTo(500, 500, min * 1.12, 600); }, [flyTo]);

  useImperativeHandle(ref, () => ({ flyTo, home, zoomBy: (f) => { const { vw, vh } = view(); zoomAt(vw / 2, vh / 2, cam.current.k * f); } }), [flyTo, home, zoomAt]);

  useEffect(() => {
    const el = box.current; if (!el) return;
    const { vw, vh, min } = view(); const k = min * 1.12;
    apply({ k, x: vw / 2 - 0.5 * WORLD * k, y: vh / 2 - 0.5 * WORLD * k });
    const onWheel = (e: WheelEvent) => {
      e.preventDefault(); cancelAnimationFrame(raf.current);
      const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1);
      const v = view(); zoomAt(e.clientX - v.left, e.clientY - v.top, cam.current.k * Math.exp(-dy * 0.0016));
    };
    const onResize = () => apply(cam.current);
    el.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", onResize);
    return () => { el.removeEventListener("wheel", onWheel); window.removeEventListener("resize", onResize); };
  }, [apply, zoomAt]);

  const two = () => { const [a, b] = [...pts.current.values()]; return a && b ? { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 } : null; };

  return (
    <div
      ref={box}
      className="absolute inset-0 touch-none overflow-hidden bg-pop-teal select-none"
      style={{ cursor: "grab" }}
      onPointerDown={(e) => { cancelAnimationFrame(raf.current); pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (pts.current.size === 1) drag.current = { moved: 0, dragged: false, pinch: 0 }; const t = two(); if (t) drag.current.pinch = t.d; }}
      onPointerMove={(e) => {
        const p = pts.current.get(e.pointerId); if (!p) return;
        const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
        const t = two(); const v = view();
        if (t && drag.current.pinch) { drag.current.dragged = true; zoomAt(t.mx - v.left, t.my - v.top, cam.current.k * (t.d / drag.current.pinch)); drag.current.pinch = t.d; return; }
        drag.current.moved += Math.abs(dx) + Math.abs(dy);
        if (drag.current.moved > 6) {
          if (!drag.current.dragged) { drag.current.dragged = true; try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* ignore */ } }
          apply({ ...cam.current, x: cam.current.x + dx, y: cam.current.y + dy });
        }
      }}
      onPointerUp={(e) => { pts.current.delete(e.pointerId); drag.current.pinch = 0; window.setTimeout(() => { drag.current.dragged = false; }, 0); }}
      onPointerCancel={(e) => { pts.current.delete(e.pointerId); drag.current.pinch = 0; }}
      onClickCapture={(e) => { if (drag.current.dragged) { e.stopPropagation(); e.preventDefault(); } }}
    >
      <div ref={world} data-testid="map-world" className="absolute left-0 top-0 will-change-transform" style={{ width: WORLD, height: WORLD, transformOrigin: "0 0" }}>
        {children}
      </div>
    </div>
  );
}
