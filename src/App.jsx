import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FrameSequenceStage from "./components/FrameSequenceStage";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import ChapterHud from "./components/ChapterHud";
import Footer from "./components/Footer";
import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import SkillsSection from "./sections/SkillsSection";
import ProjectsSection from "./sections/ProjectsSection";
import ExperienceSection from "./sections/ExperienceSection";
import JourneySection from "./sections/JourneySection";
import EducationSection from "./sections/EducationSection";
import AchievementsSection from "./sections/AchievementsSection";
import ContactSection from "./sections/ContactSection";
import { COMPONENT_SECTIONS } from "./data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const SECTION_BY_KEY = Object.fromEntries(
  COMPONENT_SECTIONS.map((c) => [c.key, c.sectionId])
);

export default function App() {
  const containerRef = useRef(null);
  const progressRef = useRef(0);
  const progressBarRef = useRef(null);
  const scrollLockedRef = useRef(false);
  const stageRef = useRef("INITIAL_LOADING");
  const zoomTimerRef = useRef(null);

  const [loadProgress, setLoadProgress] = useState(8);
  const [sequenceReady, setSequenceReady] = useState(false);
  const [bootDone, setBootDone] = useState(false);

  /**
   * 9-State Coordinated Experience Machine:
   * INITIAL_LOADING | ASSEMBLED_INTRO | EXPLODING | EXPLODED_INTERACTIVE |
   * COMPONENT_SELECTED | CINEMATIC_ZOOM | SECTION_ACTIVE | SCROLL_EXPLORATION | REASSEMBLY
   */
  const [stage, setStage] = useState("INITIAL_LOADING");
  const [selectedKey, setSelectedKey] = useState(null);
  const [activeChapter, setActiveChapter] = useState("hero");
  const [explosionTrigger, setExplosionTrigger] = useState(0);
  const [reassembleTrigger, setReassembleTrigger] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const updateStage = useCallback((nextStage) => {
    stageRef.current = nextStage;
    setStage(nextStage);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // ScrollTrigger coordinates Mode B across all 1,682 sequential frames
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
          if (scrollLockedRef.current) return;

          progressRef.current = self.progress;
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${self.progress})`;
          }

          const heroThreshold = window.innerHeight * 0.25;
          if (window.scrollY > heroThreshold) {
            if (
              stageRef.current !== "SCROLL_EXPLORATION" &&
              stageRef.current !== "SECTION_ACTIVE"
            ) {
              updateStage("SCROLL_EXPLORATION");
            }
          } else if (window.scrollY <= window.innerHeight * 0.08) {
            if (
              stageRef.current === "SCROLL_EXPLORATION" ||
              stageRef.current === "SECTION_ACTIVE"
            ) {
              setSelectedKey(null);
              updateStage("EXPLODED_INTERACTIVE");
            }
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
  }, [updateStage]);

  const handleLoadProgress = useCallback((pct) => setLoadProgress(pct), []);
  const handleSequenceReady = useCallback(() => setSequenceReady(true), []);

  const handleBootComplete = useCallback(() => {
    setBootDone(true);
    updateStage("ASSEMBLED_INTRO");
  }, [updateStage]);

  const handleExplodeStart = useCallback(() => {
    updateStage("EXPLODING");
  }, [updateStage]);

  const handleExplodeComplete = useCallback(() => {
    if (
      stageRef.current === "EXPLODING" ||
      stageRef.current === "ASSEMBLED_INTRO"
    ) {
      updateStage("EXPLODED_INTERACTIVE");
    }
  }, [updateStage]);

  const handleReassembleComplete = useCallback(() => {
    if (stageRef.current === "REASSEMBLY") {
      updateStage("ASSEMBLED_IDLE");
    }
  }, [updateStage]);

  const scrollToElementDirect = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: "instant" });
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );
    const ratio = Math.min(Math.max(top / maxScroll, 0), 1);
    progressRef.current = ratio;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${ratio})`;
    }
    setActiveChapter(sectionId);
  }, []);

  const handleSelectComponent = useCallback(
    (key) => {
      const sectionId = SECTION_BY_KEY[key];
      if (!sectionId) return;

      clearTimeout(zoomTimerRef.current);

      scrollLockedRef.current = true;
      setSelectedKey(key);
      updateStage("COMPONENT_SELECTED");

      requestAnimationFrame(() => {
        updateStage("CINEMATIC_ZOOM");
      });

      zoomTimerRef.current = setTimeout(() => {
        scrollToElementDirect(sectionId);
        updateStage("SECTION_ACTIVE");
        setSelectedKey(null);
        setTimeout(() => {
          scrollLockedRef.current = false;
        }, 120);
      }, 980);
    },
    [scrollToElementDirect, updateStage]
  );

  const handleNavigateSection = useCallback(
    (sectionId, componentKey = null) => {
      if (sectionId === "hero") {
        clearTimeout(zoomTimerRef.current);
        scrollLockedRef.current = true;
        setSelectedKey(null);
        window.scrollTo({ top: 0, behavior: "instant" });
        progressRef.current = 0;
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = "scaleX(0)";
        }
        setActiveChapter("hero");
        updateStage("REASSEMBLY");
        setReassembleTrigger((n) => n + 1);
        setTimeout(() => {
          scrollLockedRef.current = false;
        }, 160);
        return;
      }

      if (
        componentKey &&
        window.scrollY < window.innerHeight * 0.25 &&
        stageRef.current === "EXPLODED_INTERACTIVE"
      ) {
        handleSelectComponent(componentKey);
        return;
      }

      clearTimeout(zoomTimerRef.current);
      scrollLockedRef.current = false;
      updateStage("SCROLL_EXPLORATION");
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    [handleSelectComponent, updateStage]
  );

  const handleReturnHome = useCallback(() => {
    handleNavigateSection("hero");
  }, [handleNavigateSection]);

  const handleTriggerExplore = useCallback(() => {
    setExplosionTrigger((n) => n + 1);
  }, []);

  const handleTriggerReassemble = useCallback(() => {
    updateStage("REASSEMBLY");
    setReassembleTrigger((n) => n + 1);
  }, [updateStage]);

  useEffect(() => {
    return () => {
      clearTimeout(zoomTimerRef.current);
    };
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
          onComplete={handleBootComplete}
        />
      )}

      {/* Single Unified 1,682-Frame Engine (Mode A: Intro/Explosion/Hotspots + Mode B: Scroll Sequence) */}
      <FrameSequenceStage
        scrollProgressRef={progressRef}
        stage={stage}
        selectedKey={selectedKey}
        reducedMotion={reducedMotion}
        explosionTrigger={explosionTrigger}
        reassembleTrigger={reassembleTrigger}
        onLoadProgress={handleLoadProgress}
        onReady={handleSequenceReady}
        onExplodeStart={handleExplodeStart}
        onExplodeComplete={handleExplodeComplete}
        onReassembleComplete={handleReassembleComplete}
        onSelectComponent={handleSelectComponent}
      />

      <Navbar
        activeChapter={activeChapter}
        onNavigateSection={handleNavigateSection}
        onReturnHome={handleReturnHome}
      />

      <ChapterHud
        activeChapter={activeChapter}
        progressBarRef={progressBarRef}
        onNavigateChapter={(id) => handleNavigateSection(id)}
      />

      <main className="relative z-10">
        <HeroSection
          stage={stage}
          webglSupported={true}
          onTriggerExplore={handleTriggerExplore}
          onTriggerReassemble={handleTriggerReassemble}
          onSelectComponent={handleSelectComponent}
        />
        <AboutSection onReturnHome={handleReturnHome} />
        <SkillsSection onReturnHome={handleReturnHome} />
        <ProjectsSection onReturnHome={handleReturnHome} />
        <ExperienceSection onReturnHome={handleReturnHome} />
        <JourneySection onReturnHome={handleReturnHome} />
        <EducationSection onReturnHome={handleReturnHome} />
        <AchievementsSection onReturnHome={handleReturnHome} />
        <ContactSection onReturnHome={handleReturnHome} />
      </main>

      <Footer />
    </div>
  );
}
