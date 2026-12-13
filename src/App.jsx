import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FrameSequencePlayer from "./components/FrameSequencePlayer";
import SpatialCore3D from "./components/SpatialCore3D";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import ChapterHud from "./components/ChapterHud";
import Footer from "./components/Footer";
import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import SkillsSection from "./sections/SkillsSection";
import ProjectsSection from "./sections/ProjectsSection";
import ArchitectureSection from "./sections/ArchitectureSection";
import ExperienceSection from "./sections/ExperienceSection";
import JourneySection from "./sections/JourneySection";
import ContactSection from "./sections/ContactSection";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const containerRef = useRef(null);
  const progressRef = useRef(0);
  const progressBarRef = useRef(null);

  const [loadProgress, setLoadProgress] = useState(8);
  const [sequenceReady, setSequenceReady] = useState(false);
  const [bootDone, setBootDone] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [visualMode, setVisualMode] = useState("sequence"); // "sequence" | "spatial"
  const [activeChapter, setActiveChapter] = useState("hero");
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      });

      const sections = el.querySelectorAll("[data-chapter]");
      sections.forEach((sec) => {
        const chapterId = sec.getAttribute("data-chapter");
        ScrollTrigger.create({
          trigger: sec,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => chapterId && setActiveChapter(chapterId),
          onEnterBack: () => chapterId && setActiveChapter(chapterId),
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleLoadProgress = useCallback((pct) => setLoadProgress(pct), []);
  const handleSequenceReady = useCallback(() => setSequenceReady(true), []);

  const handleWebGLError = useCallback(() => {
    setWebglSupported(false);
    setVisualMode("sequence");
  }, []);

  const handleToggleMode = useCallback(() => {
    setVisualMode((prev) => (prev === "sequence" ? "spatial" : "sequence"));
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-[#03050a] text-slate-100 selection:bg-cyan-400 selection:text-slate-950"
    >
      {!bootDone && (
        <LoadingScreen
          progress={loadProgress}
          ready={sequenceReady}
          onComplete={() => setBootDone(true)}
        />
      )}

      {/* Primary Scroll-Controlled 1,682-Frame Sequence Engine */}
      <FrameSequencePlayer
        progressRef={progressRef}
        active={visualMode === "sequence" || !webglSupported}
        reducedMotion={reducedMotion}
        onLoadProgress={handleLoadProgress}
        onReady={handleSequenceReady}
      />

      {/* Interactive 10-Stage Independent 3D Spatial Mode */}
      {webglSupported && (
        <SpatialCore3D
          progressRef={progressRef}
          active={visualMode === "spatial"}
          reducedMotion={reducedMotion}
          onError={handleWebGLError}
        />
      )}

      {/* Subtle readability gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(circle at 68% 48%, transparent 18%, rgba(3,5,10,0.52) 86%)",
        }}
      />

      <Navbar
        activeChapter={activeChapter}
        visualMode={visualMode}
        onToggleMode={handleToggleMode}
        webglSupported={webglSupported}
      />

      <ChapterHud activeChapter={activeChapter} progressBarRef={progressBarRef} />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ArchitectureSection />
        <ExperienceSection />
        <JourneySection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
