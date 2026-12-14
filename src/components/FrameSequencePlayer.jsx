import { useEffect, useRef, useState } from "react";

const ANCHOR_RATIOS = [0, 0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.84, 0.94, 1];

export default function FrameSequencePlayer({
  progressRef,
  active,
  reducedMotion,
  onLoadProgress,
  onReady,
}) {
  const canvasRef = useRef(null);
  const manifestRef = useRef(null);
  const posterRef = useRef(null);
  const sheetCacheRef = useRef(new Map());
  const inFlightRef = useRef(new Set());
  const pendingQueueRef = useRef([]);
  const workerActiveRef = useRef(false);
  const lastScrollTimeRef = useRef(0);
  const displayFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const tickRef = useRef(0);
  const [manifestLoaded, setManifestLoaded] = useState(false);

  // Load manifest, 1080p initial frame poster, and priority anchor sheets
  useEffect(() => {
    let cancelled = false;
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const maxCacheSheets = isMobile ? 16 : 56;

    const evictIfNeeded = () => {
      const cache = sheetCacheRef.current;
      if (cache.size <= maxCacheSheets) return;
      let oldestKey = null;
      let oldestTick = Infinity;
      for (const [k, val] of cache.entries()) {
        if (k === 0) continue;
        if (val.lastUsed < oldestTick) {
          oldestTick = val.lastUsed;
          oldestKey = k;
        }
      }
      if (oldestKey !== null) {
        const entry = cache.get(oldestKey);
        if (entry?.bitmap && typeof entry.bitmap.close === "function") {
          entry.bitmap.close();
        }
        cache.delete(oldestKey);
      }
    };

    const loadSheet = async (sheetIdx) => {
      const manifest = manifestRef.current;
      if (!manifest || sheetIdx < 0 || sheetIdx >= manifest.totalSheets) return;
      if (sheetCacheRef.current.has(sheetIdx) || inFlightRef.current.has(sheetIdx)) {
        return;
      }
      inFlightRef.current.add(sheetIdx);
      const url = `/sequence/sheets/sheet_${String(sheetIdx).padStart(3, "0")}.webp`;
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("sheet fetch failed");
        const blob = await res.blob();
        let asset;
        if (typeof createImageBitmap === "function") {
          asset = { bitmap: await createImageBitmap(blob), lastUsed: ++tickRef.current };
        } else {
          const img = new Image();
          img.src = URL.createObjectURL(blob);
          await new Promise((resolve) => {
            img.onload = resolve;
            img.onerror = resolve;
          });
          asset = { img, lastUsed: ++tickRef.current };
        }
        if (!cancelled) {
          sheetCacheRef.current.set(sheetIdx, asset);
          evictIfNeeded();
        } else if (asset.bitmap?.close) {
          asset.bitmap.close();
        }
      } catch {
        // Fallback draws nearest cached frame
      } finally {
        inFlightRef.current.delete(sheetIdx);
      }
    };

    const pumpQueue = async () => {
      if (workerActiveRef.current || cancelled) return;
      workerActiveRef.current = true;
      try {
        while (!cancelled && pendingQueueRef.current.length > 0) {
          const next = pendingQueueRef.current.shift();
          if (
            next &&
            !sheetCacheRef.current.has(next.sheetIdx) &&
            !inFlightRef.current.has(next.sheetIdx)
          ) {
            await loadSheet(next.sheetIdx);
          }
        }
      } finally {
        workerActiveRef.current = false;
      }
    };

    const enqueueSheet = (sheetIdx, highPriority = false) => {
      const manifest = manifestRef.current;
      if (!manifest || sheetIdx < 0 || sheetIdx >= manifest.totalSheets) return;
      if (sheetCacheRef.current.has(sheetIdx) || inFlightRef.current.has(sheetIdx)) {
        return;
      }
      const existingIdx = pendingQueueRef.current.findIndex((item) => item.sheetIdx === sheetIdx);
      if (existingIdx !== -1) {
        if (highPriority && existingIdx > 0) {
          const [item] = pendingQueueRef.current.splice(existingIdx, 1);
          pendingQueueRef.current.unshift(item);
        }
        return;
      }
      if (highPriority) {
        pendingQueueRef.current.unshift({ sheetIdx });
      } else {
        pendingQueueRef.current.push({ sheetIdx });
      }
      pumpQueue();
    };

    const init = async () => {
      try {
        const posterImg = new Image();
        posterImg.decoding = "async";
        posterImg.src = "/sequence/hero_poster.webp";
        await new Promise((resolve) => {
          posterImg.onload = resolve;
          posterImg.onerror = resolve;
        });
        if (cancelled) return;
        posterRef.current = posterImg;
        onLoadProgress?.(18);

        const mRes = await fetch("/sequence/manifest.json");
        const manifest = await mRes.json();
        if (cancelled) return;
        manifestRef.current = manifest;
        setManifestLoaded(true);
        onLoadProgress?.(32);

        const maxIdx = Math.max(manifest.totalSheets - 1, 0);
        const anchors = Array.from(
          new Set(ANCHOR_RATIOS.map((r) => Math.round(r * maxIdx)))
        );

        let done = 0;
        for (const sIdx of anchors) {
          if (cancelled) break;
          await loadSheet(sIdx);
          done += 1;
          onLoadProgress?.(32 + Math.round((done / anchors.length) * 68));
        }

        if (!cancelled) {
          onLoadProgress?.(100);
          onReady?.();
        }

        // Gentle idle background preloading that yields during active scrolling
        if (!isMobile && !cancelled) {
          let s = 1;
          const scheduleNext = () => {
            if (cancelled || s >= manifest.totalSheets) return;
            const sinceScroll = performance.now() - lastScrollTimeRef.current;
            if (sinceScroll < 240) {
              setTimeout(scheduleNext, 240);
              return;
            }
            if (!sheetCacheRef.current.has(s) && !inFlightRef.current.has(s)) {
              enqueueSheet(s, false);
            }
            s += 1;
            setTimeout(scheduleNext, 45);
          };
          setTimeout(scheduleNext, 350);
        }
      } catch {
        if (!cancelled) {
          onLoadProgress?.(100);
          onReady?.();
        }
      }
    };

    init();

    const cache = sheetCacheRef.current;
    const canvasEl = canvasRef.current;
    if (canvasEl) {
      canvasEl._requestSheet = (idx) => enqueueSheet(idx, true);
    }

    return () => {
      cancelled = true;
      pendingQueueRef.current = [];
      for (const entry of cache.values()) {
        entry.bitmap?.close?.();
      }
      cache.clear();
    };
  }, [onLoadProgress, onReady]);

  // Scroll-synchronized canvas renderer (zero autoplay, sharp HD output)
  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
    if (!ctx) return;

    const resize = () => {
      const isMobile = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      lastDrawnFrameRef.current = -1;
    };

    const markScroll = () => {
      lastScrollTimeRef.current = performance.now();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", markScroll, { passive: true });

    let rafId = 0;

    const drawTileCover = (source, sx, sy, sw, sh) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / sw, ch / sh);
      const dw = sw * scale;
      const dh = sh * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;
      ctx.drawImage(source, sx, sy, sw, sh, dx, dy, dw, dh);
    };

    const render = () => {
      rafId = requestAnimationFrame(render);
      const manifest = manifestRef.current;
      const p = Math.min(Math.max(progressRef.current || 0, 0), 1);

      if (!manifest) {
        if (posterRef.current?.complete && lastDrawnFrameRef.current !== 0) {
          drawTileCover(
            posterRef.current,
            0,
            0,
            posterRef.current.naturalWidth || 1920,
            posterRef.current.naturalHeight || 1080
          );
          lastDrawnFrameRef.current = 0;
        }
        return;
      }

      const targetFrame = p * (manifest.totalFrames - 1);
      if (reducedMotion || Math.abs(targetFrame - displayFrameRef.current) < 0.25) {
        displayFrameRef.current = targetFrame;
      } else {
        displayFrameRef.current += (targetFrame - displayFrameRef.current) * 0.35;
      }

      const frameIdx = Math.min(
        Math.max(Math.round(displayFrameRef.current), 0),
        manifest.totalFrames - 1
      );

      if (frameIdx === lastDrawnFrameRef.current && lastDrawnFrameRef.current !== -1) {
        return;
      }

      const targetMeta = manifest.frames[frameIdx];
      const req = canvas._requestSheet;
      if (req && targetMeta) {
        req(targetMeta.sheet);
        req(targetMeta.sheet + 1);
        req(targetMeta.sheet + 2);
        req(targetMeta.sheet - 1);
      }

      if (frameIdx <= 2 && posterRef.current?.complete) {
        drawTileCover(
          posterRef.current,
          0,
          0,
          posterRef.current.naturalWidth || 1920,
          posterRef.current.naturalHeight || 1080
        );
        lastDrawnFrameRef.current = frameIdx;
        return;
      }

      let resolvedMeta = targetMeta;
      let cachedSheet = sheetCacheRef.current.get(resolvedMeta.sheet);

      if (!cachedSheet) {
        for (let delta = 1; delta < manifest.totalFrames; delta += 4) {
          const fFwd = manifest.frames[Math.min(frameIdx + delta, manifest.totalFrames - 1)];
          if (fFwd && sheetCacheRef.current.has(fFwd.sheet)) {
            resolvedMeta = fFwd;
            cachedSheet = sheetCacheRef.current.get(fFwd.sheet);
            break;
          }
          const fBwd = manifest.frames[Math.max(frameIdx - delta, 0)];
          if (fBwd && sheetCacheRef.current.has(fBwd.sheet)) {
            resolvedMeta = fBwd;
            cachedSheet = sheetCacheRef.current.get(fBwd.sheet);
            break;
          }
        }
      }

      if (cachedSheet) {
        cachedSheet.lastUsed = ++tickRef.current;
        const source = cachedSheet.bitmap || cachedSheet.img;
        const sx = resolvedMeta.col * manifest.tileWidth;
        const sy = resolvedMeta.row * manifest.tileHeight;
        drawTileCover(source, sx, sy, manifest.tileWidth, manifest.tileHeight);
        lastDrawnFrameRef.current = frameIdx;
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", markScroll);
    };
  }, [active, manifestLoaded, progressRef, reducedMotion]);

  return (
    <div
      className={`fixed inset-0 z-0 pointer-events-none transition-opacity duration-500 ${
        active ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 60% 50%, rgba(3,5,10,0.12) 0%, rgba(3,5,10,0.62) 72%, rgba(3,5,10,0.92) 100%)",
        }}
      />
    </div>
  );
}
