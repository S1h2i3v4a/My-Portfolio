import { useRef, useState, useEffect, useMemo } from "react";
import {
  useScroll,
  useTransform,
  motion,
} from "framer-motion";
import { Sparkles, Code2, Brain, Database, Rocket, Laptop } from "lucide-react";

const experiences = [
  {
    role: "Foundations & Core Algorithms",
    company: "Self-Taught & B.Tech CSE",
    duration: "Year 1 - 2",
    icon: Code2,
    color: "from-blue-500 to-indigo-600",
    description:
      "Mastered Java Data Structures & Algorithms (400+ problems solved on GeeksforGeeks). Built early DOM manipulation web projects including Calculator, Weather App, and custom UI components.",
  },
  {
    role: "Full-Stack Web Engineering",
    company: "MERN Stack & Developer Tools",
    duration: "Year 2 - 3",
    icon: Laptop,
    color: "from-pink-500 to-rose-600",
    description:
      "Engineered production-grade web platforms: MockAPI Generator (custom REST endpoints), Blog Management System (BMS with JWT & Socket.io), MERN Expense Manager, and React E-Commerce Store.",
  },
  {
    role: "Data Engineering & AI/ML",
    company: "ETL Pipelines & Deep Learning",
    duration: "Year 3",
    icon: Brain,
    color: "from-purple-500 to-indigo-600",
    description:
      "Engineered automated E-Commerce Data Cleaning Engine (CSV/JSON multi-source ETL), Loan Approval Credit Risk Predictor (Scikit-Learn), and Skin Disease Detection System (CNN/TensorFlow).",
  },
  {
    role: "Placement Preparation & Open Source",
    company: "Active Repository Sync",
    duration: "Present",
    icon: Rocket,
    color: "from-emerald-500 to-teal-600",
    description:
      "Refining core Computer Science fundamentals, continuous algorithm practice in Java, and actively expanding open-source GitHub projects for software engineering roles.",
  },
];

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

export default function Experience() {
  const isMobile = useIsMobile();

  return (
    <section id="experience" className="relative text-white py-24 z-10">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="px-4 py-1.5 rounded-full bg-pink-500/10 text-pink-400 text-xs font-semibold uppercase tracking-widest border border-pink-500/20 inline-flex items-center gap-2 mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Technical Journey
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Learning & Development <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400">Milestones</span>
          </h2>
          <p className="text-white font-bold text-sm sm:text-base max-w-2xl mx-auto mt-3 drop-shadow">
            Chronological progression from foundational algorithm practice to full-stack systems and machine learning models.
          </p>
        </div>

        {/* 3D Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {experiences.map((exp, idx) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ rotateX: 6, rotateY: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                style={{ perspective: 1000, transformStyle: "preserve-3d" }}
                className="relative rounded-2xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/20 p-7 backdrop-blur-xl shadow-2xl hover:border-pink-500/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${exp.color} text-white shadow-lg`}>
                    <Icon className="w-5 h-5 font-bold" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-white/15 text-white border border-white/20 shadow-sm">
                    {exp.duration}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-white mb-1 drop-shadow">{exp.role}</h3>
                <p className="text-xs font-bold text-pink-300 mb-3">{exp.company}</p>
                <p className="text-xs sm:text-sm text-white font-bold leading-relaxed drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                  {exp.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}