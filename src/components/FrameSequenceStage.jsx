import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { COMPONENT_SECTIONS } from "../data/portfolioData";

const TOTAL_FRAMES = 1682;
const EXPLODE_START_FRAME = 1080;
const EXPLODE_END_FRAME = 1205;

function buildStartupSheets(totalSheets) {
  return [0, 270, 286, 301].filter((s) => s >= 0 && s < totalSheets);
}

function buildExplosionWarmupSheets(totalSheets) {
  const list = [112, 130, 200, 250, 420];
  for (let s = 271; s <= 301; s += 2) {
    list.push(s);
  }
  return list.filter((s) => s >= 0 && s < totalSheets);
}

export default function FrameSequenceStage({
  scrollProgressRef,
  stage,
  selectedKey,
  reducedMotion,
  explosionTrigger,
  reassembleTrigger,
  onLoadProgress,
  onReady,
  onExplodeStart,
  onExplodeComplete,
  onReassembleComplete,
  onSelectComponent,
}) {
  const canvasRef = useRef(null);
  const manifestRef = useRef(null);
  const posterRef = useRef(null);
  const sheetCacheRef = useRef(new Map());
  const inFlightRef = useRef(new Set());
  const pendingQueueRef = useRef([]);
  const workerActiveRef = useRef(false);
  const tickRef = useRef(0);

  const stageRef = useRef(stage);
  const introStartedRef = useRef(false);
  const timelineRef = useRef(null);
  const controlsRef = useRef(null);
  const labelRefs = useRef({});
  const spotlightRef = useRef(null);
  const componentScreenPtsRef = useRef({});
  const hoveredRef = useRef(null);
  const [hoveredKey, setHoveredKey] = useState(null);
  const [manifestLoaded, setManifestLoaded] = useState(false);

  const animRef = useRef({
    frame: 0,
    scale: 1,
    focusX: 0.5,
    focusY: 0.5,
    glow: 0,
  });
  const displayFrameRef = useRef(0);
  const lastRenderStateRef = useRef("");

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  // ── 1. Fast Startup Preload + Bounded LRU Cache + Stale-Dropping Queue ────
  useEffect(() => {
    let cancelled = false;
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const maxCacheSheets = isMobile ? 10 : 22;

    const evictIfNeeded = () => {
      const cache = sheetCacheRef.current;
      if (cache.size <= maxCacheSheets) return;
      let oldestKey = null;
      let oldestTick = Infinity;
      for (const [k, val] of cache.entries()) {
        if (k === 0 || k === 301) continue;
        if (val.lastUsed < oldestTick) {
          oldestTick = val.lastUsed;
          oldestKey = k;
        }
      }
      if (oldestKey !== null) {
        const entry = cache.get(oldestKey);
        entry?.bitmap?.close?.();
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
        } else {
          asset.bitmap?.close?.();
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
      const existingIdx = pendingQueueRef.current.findIndex((i) => i.sheetIdx === sheetIdx);
      if (existingIdx !== -1) {
        if (highPriority && existingIdx > 0) {
          const [item] = pendingQueueRef.current.splice(existingIdx, 1);
          pendingQueueRef.current.unshift(item);
        }
        return;
      }
      if (highPriority) {
        pendingQueueRef.current.unshift({ sheetIdx });
        // Drop stale intermediate sheets so rapid scrolling/scrubbing never stalls decode
        if (pendingQueueRef.current.length > 3) {
          pendingQueueRef.current.length = 3;
        }
      } else if (pendingQueueRef.current.length < 4) {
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
        if (typeof posterImg.decode === "function") {
          await posterImg.decode().catch(() => {});
        }
        if (cancelled) return;
        posterRef.current = posterImg;
        lastRenderStateRef.current = "";
        onLoadProgress?.(35);

        const mRes = await fetch("/sequence/manifest.json");
        const manifest = await mRes.json();
        if (cancelled) return;
        manifestRef.current = manifest;
        setManifestLoaded(true);
        onLoadProgress?.(55);

        const startup = buildStartupSheets(manifest.totalSheets);
        await Promise.all(startup.map((sIdx) => loadSheet(sIdx)));

        if (!cancelled) {
          onLoadProgress?.(100);
          onReady?.();
        }

        const warmup = buildExplosionWarmupSheets(manifest.totalSheets);
        let wIdx = 0;
        const stepWarmup = () => {
          if (cancelled || wIdx >= warmup.length) return;
          enqueueSheet(warmup[wIdx], false);
          wIdx += 1;
          setTimeout(stepWarmup, isMobile ? 190 : 120);
        };
        setTimeout(stepWarmup, 350);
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

  // ── 2. GSAP Timelines for 5s Intro, Explosion, Zoom & Reassembly ──────────
  useEffect(() => {
    const isDesktop = typeof window !== "undefined" && window.innerWidth >= 1024;
    const explodedFocusX = isDesktop ? 0.43 : 0.5;

    const runIntroSequence = () => {
      timelineRef.current?.kill();
      const a = animRef.current;
      a.frame = 0;
      a.scale = 1;
      a.focusX = 0.5;
      a.focusY = 0.5;
      a.glow = 0;

      if (reducedMotion) {
        a.frame = EXPLODE_END_FRAME;
        a.focusX = explodedFocusX;
        onExplodeComplete?.();
        return;
      }

      const tl = gsap.timeline();
      tl.to(a, { frame: 150, scale: 1.05, duration: 2.0, ease: "power2.inOut" }, 0);
      tl.to(a, { frame: 280, glow: 1, scale: 1.065, duration: 2.6, ease: "sine.inOut" }, 2.0);
      tl.call(
        () => {
          onExplodeStart?.();
          a.frame = EXPLODE_START_FRAME;
        },
        null,
        5.0
      ).to(
        a,
        {
          frame: EXPLODE_END_FRAME,
          scale: 1.0,
          focusX: explodedFocusX,
          glow: 0.35,
          duration: 2.15,
          ease: "power2.inOut",
          onComplete: () => onExplodeComplete?.(),
        },
        5.02
      );

      timelineRef.current = tl;
    };

    const runManualExplode = () => {
      timelineRef.current?.kill();
      const a = animRef.current;
      if (reducedMotion) {
        a.frame = EXPLODE_END_FRAME;
        a.scale = 1;
        a.focusX = explodedFocusX;
        onExplodeComplete?.();
        return;
      }
      onExplodeStart?.();
      a.frame = EXPLODE_START_FRAME;
      a.scale = 1.04;
      a.focusX = 0.5;
      a.focusY = 0.5;

      timelineRef.current = gsap.to(a, {
        frame: EXPLODE_END_FRAME,
        scale: 1.0,
        focusX: explodedFocusX,
        glow: 0.35,
        duration: 1.65,
        ease: "power2.inOut",
        onComplete: () => onExplodeComplete?.(),
      });
    };

    const runReassembly = () => {
      timelineRef.current?.kill();
      const a = animRef.current;
      if (reducedMotion) {
        a.frame = 0;
        a.scale = 1;
        a.focusX = 0.5;
        a.focusY = 0.5;
        onReassembleComplete?.();
        return;
      }

      // Reverse separation smoothly using cached sheets without flooding decode queue
      const tl = gsap.timeline({
        onComplete: () => onReassembleComplete?.(),
      });
      if (a.frame >= EXPLODE_START_FRAME - 40) {
        tl.to(a, {
          frame: EXPLODE_START_FRAME,
          scale: 1.04,
          focusX: 0.5,
          focusY: 0.5,
          glow: 0.25,
          duration: 0.75,
          ease: "power2.in",
        })
          .set(a, { frame: 3 })
          .to(a, {
            frame: 0,
            scale: 1,
            glow: 0,
            duration: 0.35,
            ease: "power3.out",
          });
      } else {
        tl.set(a, { frame: 3 }).to(a, {
          frame: 0,
          scale: 1,
          focusX: 0.5,
          focusY: 0.5,
          glow: 0,
          duration: 0.45,
          ease: "power3.out",
        });
      }
      timelineRef.current = tl;
    };

    const runComponentZoom = (key) => {
      const cfg = COMPONENT_SECTIONS.find((c) => c.key === key);
      if (!cfg) return;
      timelineRef.current?.kill();
      const a = animRef.current;

      if (reducedMotion) {
        a.frame = cfg.targetFrame;
        a.scale = cfg.zoomScale;
        a.focusX = cfg.zoomFocus[0];
        a.focusY = cfg.zoomFocus[1];
        return;
      }

      timelineRef.current = gsap.to(a, {
        frame: cfg.targetFrame,
        scale: cfg.zoomScale,
        focusX: cfg.zoomFocus[0],
        focusY: cfg.zoomFocus[1],
        glow: 0.55,
        duration: 0.92,
        ease: "power3.inOut",
      });
    };

    controlsRef.current = {
      runIntroSequence,
      runManualExplode,
      runReassembly,
      runComponentZoom,
    };

    return () => {
      timelineRef.current?.kill();
    };
  }, [
    reducedMotion,
    onExplodeStart,
    onExplodeComplete,
    onReassembleComplete,
  ]);

  // Start the 5s intro once both manifest is loaded and boot transitions to ASSEMBLED_INTRO
  useEffect(() => {
    if (manifestLoaded && stage === "ASSEMBLED_INTRO" && !introStartedRef.current) {
      introStartedRef.current = true;
      controlsRef.current?.runIntroSequence();
    }
  }, [manifestLoaded, stage]);

  useEffect(() => {
    if (selectedKey && (stage === "COMPONENT_SELECTED" || stage === "CINEMATIC_ZOOM")) {
      controlsRef.current?.runComponentZoom(selectedKey);
    }
  }, [selectedKey, stage]);

  useEffect(() => {
    if (explosionTrigger > 0) {
      controlsRef.current?.runManualExplode();
    }
  }, [explosionTrigger]);

  useEffect(() => {
    if (reassembleTrigger > 0) {
      controlsRef.current?.runReassembly();
    }
  }, [reassembleTrigger]);

  useEffect(() => {
    if (stage === "SCROLL_EXPLORATION" || stage === "SECTION_ACTIVE") {
      timelineRef.current?.kill();
      animRef.current.scale = 1;
      animRef.current.focusX = 0.5;
      animRef.current.focusY = 0.5;
      animRef.current.glow = 0;
    }
  }, [stage]);

  // ── 3. Unified Canvas Render + Pointer Hit Detection + Label Projection ───
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let mouseX = 0;
    let mouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const resize = () => {
      const isMobile = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.25);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      lastRenderStateRef.current = "";
    };

    const pickNearestComponent = (clientX, clientY) => {
      if (stageRef.current !== "EXPLODED_INTERACTIVE") return null;
      const pts = componentScreenPtsRef.current;
      let bestKey = null;
      let bestDist = 52;
      for (const key of Object.keys(pts)) {
        const pt = pts[key];
        const d = Math.hypot(clientX - pt.x, clientY - pt.y);
        if (d < bestDist) {
          bestDist = d;
          bestKey = key;
        }
      }
      return bestKey;
    };

    const onPointerMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;

      if (
        stageRef.current === "EXPLODED_INTERACTIVE" &&
        !e.target.closest("button, a, #hero-intro-card")
      ) {
        const hit = pickNearestComponent(e.clientX, e.clientY);
        if (hit !== hoveredRef.current) {
          hoveredRef.current = hit;
          setHoveredKey(hit);
          document.body.style.cursor = hit ? "pointer" : "";
        }
      }
    };

    const onPointerDown = (e) => {
      if (stageRef.current !== "EXPLODED_INTERACTIVE") return;
      if (e.target.closest("button, a, input, textarea, #hero-intro-card")) return;
      const hit = pickNearestComponent(e.clientX, e.clientY);
      if (hit) {
        onSelectComponent?.(hit);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown);

    let rafId = 0;

    const computeFrameTransform = (cw, ch, sw, sh, isMobile, currentStage) => {
      const a = animRef.current;
      const useMobileExplodedFit =
        isMobile && cw / Math.max(ch, 1) < 1 && currentStage === "EXPLODED_INTERACTIVE";

      const baseScale = useMobileExplodedFit
        ? Math.min((cw * 1.12) / sw, ch / sh)
        : Math.max(cw / sw, ch / sh);

      const zoom = a.scale || 1;
      const parallaxPan =
        reducedMotion ||
        currentStage === "COMPONENT_SELECTED" ||
        currentStage === "CINEMATIC_ZOOM"
          ? 0
          : 10;

      const dw = sw * baseScale * zoom;
      const dh = sh * baseScale * zoom;

      const focusShiftX = (0.5 - a.focusX) * dw * 0.55;
      const focusShiftY = (0.5 - a.focusY) * dh * 0.55;

      const dx = Math.round(
        (cw - dw) * 0.5 +
          focusShiftX -
          smoothMouseX * parallaxPan * (cw / Math.max(window.innerWidth, 1))
      );
      const dy = Math.round(
        (ch - dh) * (useMobileExplodedFit ? 0.58 : 0.5) +
          focusShiftY -
          smoothMouseY * (parallaxPan * 0.6) * (ch / Math.max(window.innerHeight, 1))
      );

      return { dx, dy, dw: Math.round(dw), dh: Math.round(dh) };
    };

    const render = () => {
      rafId = requestAnimationFrame(render);
      const manifest = manifestRef.current;
      const curStage = stageRef.current;
      const isMobile = window.innerWidth < 768;

      if (!reducedMotion) {
        if (Math.abs(mouseX - smoothMouseX) > 0.004) {
          smoothMouseX += (mouseX - smoothMouseX) * 0.08;
        }
        if (Math.abs(mouseY - smoothMouseY) > 0.004) {
          smoothMouseY += (mouseY - smoothMouseY) * 0.08;
        }
      }

      let targetFrame = animRef.current.frame;
      if (curStage === "SCROLL_EXPLORATION" || curStage === "SECTION_ACTIVE") {
        const sp = Math.min(Math.max(scrollProgressRef.current || 0, 0), 1);
        targetFrame = sp * ((manifest?.totalFrames || TOTAL_FRAMES) - 1);
        if (reducedMotion || Math.abs(targetFrame - displayFrameRef.current) < 0.25) {
          displayFrameRef.current = targetFrame;
        } else {
          displayFrameRef.current += (targetFrame - displayFrameRef.current) * 0.35;
        }
      } else {
        displayFrameRef.current = targetFrame;
      }

      const totalFrames = manifest?.totalFrames || TOTAL_FRAMES;
      const frameIdx = Math.min(
        Math.max(Math.round(displayFrameRef.current), 0),
        totalFrames - 1
      );

      const cw = canvas.width;
      const ch = canvas.height;
      const sw = manifest?.tileWidth || 1280;
      const sh = manifest?.tileHeight || 720;

      const { dx, dy, dw, dh } = computeFrameTransform(cw, ch, sw, sh, isMobile, curStage);

      const renderKey = `${frameIdx}|${dx}|${dy}|${dw}|${animRef.current.glow.toFixed(2)}`;
      if (renderKey !== lastRenderStateRef.current) {
        if (!manifest) {
          if (posterRef.current?.complete && posterRef.current.naturalWidth > 0) {
            ctx.fillStyle = "#03050a";
            ctx.fillRect(0, 0, cw, ch);
            ctx.drawImage(
              posterRef.current,
              0,
              0,
              posterRef.current.naturalWidth,
              posterRef.current.naturalHeight,
              dx,
              dy,
              dw,
              dh
            );
            lastRenderStateRef.current = renderKey;
          }
        } else {
          const targetMeta = manifest.frames[frameIdx];
          const req = canvas._requestSheet;
          if (req && targetMeta) {
            req(targetMeta.sheet);
            req(targetMeta.sheet + 1);
          }

          if (
            frameIdx <= 2 &&
            posterRef.current?.complete &&
            posterRef.current.naturalWidth > 0
          ) {
            ctx.fillStyle = "#03050a";
            ctx.fillRect(0, 0, cw, ch);
            ctx.drawImage(
              posterRef.current,
              0,
              0,
              posterRef.current.naturalWidth,
              posterRef.current.naturalHeight,
              dx,
              dy,
              dw,
              dh
            );
            lastRenderStateRef.current = renderKey;
          } else {
            let resolvedMeta = targetMeta;
            let cachedSheet = sheetCacheRef.current.get(resolvedMeta.sheet);
            if (!cachedSheet) {
              for (let delta = 1; delta < totalFrames; delta += 4) {
                const fFwd = manifest.frames[Math.min(frameIdx + delta, totalFrames - 1)];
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
              const sx = resolvedMeta.col * sw;
              const sy = resolvedMeta.row * sh;
              ctx.fillStyle = "#03050a";
              ctx.fillRect(0, 0, cw, ch);
              ctx.drawImage(source, sx, sy, sw, sh, dx, dy, dw, dh);

              if (animRef.current.glow > 0.02) {
                const gx = dx + dw * 0.5;
                const gy = dy + dh * 0.48;
                const grad = ctx.createRadialGradient(gx, gy, dw * 0.04, gx, gy, dw * 0.42);
                grad.addColorStop(
                  0,
                  `rgba(34, 211, 238, ${(animRef.current.glow * 0.14).toFixed(3)})`
                );
                grad.addColorStop(
                  0.5,
                  `rgba(168, 85, 247, ${(animRef.current.glow * 0.08).toFixed(3)})`
                );
                grad.addColorStop(1, "rgba(0, 0, 0, 0)");
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, cw, ch);
              }
              lastRenderStateRef.current = renderKey;
            }
          }
        }
      }

      // Project calibrated interactive labels & radial spotlight
      const showLabels =
        curStage === "EXPLODED_INTERACTIVE" &&
        window.scrollY <= window.innerHeight * 0.22;
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = window.innerHeight;
      const dprX = cw / Math.max(window.innerWidth, 1);
      const dprY = ch / Math.max(vh, 1);
      const heroCardEl = document.getElementById("hero-intro-card");
      const heroRect = heroCardEl ? heroCardEl.getBoundingClientRect() : null;

      const boxes = [];
      let hoveredScreenPt = null;

      COMPONENT_SECTIONS.forEach((item) => {
        const lblEl = labelRefs.current[item.key];
        if (!lblEl) return;

        if (!showLabels) {
          lblEl.style.opacity = "0";
          lblEl.style.pointerEvents = "none";
          lblEl.style.visibility = "hidden";
          return;
        }
        lblEl.style.visibility = "visible";

        const compX = (dx + item.nx * dw) / dprX;
        const compY = (dy + item.ny * dh) / dprY;
        componentScreenPtsRef.current[item.key] = { x: compX, y: compY };

        if (hoveredRef.current === item.key) {
          hoveredScreenPt = { x: compX, y: compY };
        }

        const w = lblEl.offsetWidth || 126;
        const h = lblEl.offsetHeight || 29;
        const halfW = w * 0.5 + (isMobile ? 10 : 8);
        const halfH = h * 0.5 + 6;
        const minY = isMobile && heroRect ? Math.max(heroRect.bottom + 12 + halfH, 74) : 74;
        const maxY = vh - (isMobile ? 56 : 64) - halfH;

        const offsetScale = isMobile ? 0.55 : 1.0;
        let lx = Math.min(Math.max(compX + item.labelDx * offsetScale, halfW), vw - halfW);
        let ly = Math.min(Math.max(compY + item.labelDy * offsetScale, minY), maxY);

        if (!isMobile && heroRect) {
          const pad = 14;
          if (
            lx - halfW < heroRect.right + pad &&
            lx + halfW > heroRect.left - pad &&
            ly - halfH < heroRect.bottom + pad &&
            ly + halfH > heroRect.top - pad
          ) {
            lx = Math.min(heroRect.right + halfW + pad, vw - halfW);
          }
        }

        boxes.push({ el: lblEl, x: lx, y: ly, halfW, halfH, minY, maxY });
      });

      if (spotlightRef.current) {
        if (showLabels && hoveredScreenPt) {
          spotlightRef.current.style.opacity = "1";
          spotlightRef.current.style.background = `radial-gradient(circle 220px at ${hoveredScreenPt.x}px ${hoveredScreenPt.y}px, rgba(34,211,238,0.12) 0%, rgba(3,5,10,0.48) 100%)`;
        } else {
          spotlightRef.current.style.opacity = "0";
        }
      }

      if (boxes.length > 1) {
        const minGap = isMobile ? 12 : 10;
        for (let iter = 0; iter < 10; iter++) {
          for (let i = 0; i < boxes.length; i++) {
            for (let j = i + 1; j < boxes.length; j++) {
              const a = boxes[i];
              const b = boxes[j];
              const overlapX = a.halfW + b.halfW + minGap - Math.abs(a.x - b.x);
              const overlapY = a.halfH + b.halfH + minGap - Math.abs(a.y - b.y);
              if (overlapX > 0 && overlapY > 0) {
                if (overlapY <= overlapX) {
                  const push = overlapY * 0.6;
                  if (a.y <= b.y) {
                    a.y -= push;
                    b.y += push;
                  } else {
                    a.y += push;
                    b.y -= push;
                  }
                } else {
                  const push = overlapX * 0.6;
                  if (a.x <= b.x) {
                    a.x -= push;
                    b.x += push;
                  } else {
                    a.x += push;
                    b.x -= push;
                  }
                }
                a.x = Math.min(Math.max(a.x, a.halfW), vw - a.halfW);
                b.x = Math.min(Math.max(b.x, b.halfW), vw - b.halfW);
                a.y = Math.min(Math.max(a.y, a.minY), a.maxY);
                b.y = Math.min(Math.max(b.y, b.minY), b.maxY);
              }
            }
          }
        }

        boxes.forEach((box) => {
          box.x = Math.min(Math.max(box.x, box.halfW), vw - box.halfW);
          box.y = Math.min(Math.max(box.y, box.minY), box.maxY);
          box.el.style.transform = `translate3d(${Math.round(box.x)}px, ${Math.round(box.y)}px, 0) translate(-50%, -50%)`;
          box.el.style.opacity = "1";
          box.el.style.pointerEvents = "auto";
        });
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.cursor = "";
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [manifestLoaded, scrollProgressRef, reducedMotion, onSelectComponent]);

  const showLabels = stage === "EXPLODED_INTERACTIVE";

  return (
    <>
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <canvas ref={canvasRef} className="w-full h-full block" />
        {/* Ultra-light corner feathering only; preserves 100% full brightness & contrast of the 3D scene */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 54% 48%, rgba(3,5,10,0) 58%, rgba(3,5,10,0.28) 100%)",
          }}
        />
        <div
          ref={spotlightRef}
          className="absolute inset-0 transition-opacity duration-200"
          style={{ opacity: 0 }}
        />
      </div>

      {/* Minimal Floating Component Section Labels (transparent typography directly over components) */}
      <div
        className={`pointer-events-none fixed inset-0 z-[25] transition-opacity duration-300 ${
          showLabels ? "opacity-100" : "opacity-0"
        }`}
      >
        {COMPONENT_SECTIONS.map((item) => {
          const isHover = hoveredKey === item.key;
          return (
            <button
              key={item.key}
              ref={(el) => {
                labelRefs.current[item.key] = el;
              }}
              type="button"
              onMouseEnter={() => {
                hoveredRef.current = item.key;
                setHoveredKey(item.key);
              }}
              onMouseLeave={() => {
                hoveredRef.current = null;
                setHoveredKey(null);
              }}
              onClick={() => onSelectComponent?.(item.key)}
              tabIndex={showLabels ? 0 : -1}
              style={{ opacity: 0 }}
              className={`fixed top-0 left-0 flex items-center gap-2 px-2.5 py-1.5 bg-transparent transition-all duration-200 cursor-pointer float-type ${
                isHover
                  ? "text-cyan-300 scale-105"
                  : "text-slate-100 hover:text-cyan-200"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full transition-all ${
                  isHover
                    ? "bg-cyan-300 scale-150 shadow-[0_0_10px_#22d3ee]"
                    : "bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.85)]"
                }`}
              />
              <span
                className={`font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] whitespace-nowrap border-b pb-0.5 transition-colors ${
                  isHover ? "border-cyan-300/90" : "border-cyan-400/35"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}
