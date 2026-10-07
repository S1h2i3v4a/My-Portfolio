import { motion } from "framer-motion";
import { Code2, Brain, Database, Rocket, ArrowRight, Award, Terminal } from "lucide-react";
import profileImg from "../assets/astro.png";

const HIGHLIGHTS = [
  {
    icon: Code2,
    title: "Java & Algorithm Mastery",
    desc: "400+ Data Structures & Algorithms problem solutions on GeeksforGeeks utilizing Java.",
  },
  {
    icon: Database,
    title: "Full-Stack MERN Architecture",
    desc: "Production-grade web apps (Blog Management System, MERN Expense Tracker, React E-Commerce).",
  },
  {
    icon: Brain,
    title: "AI & Data Systems",
    desc: "Multi-source ETL data cleaning engines, predictive machine learning credit classifiers & CNN vision models.",
  },
];

const STATS = [
  { label: "Degree", value: "B.Tech CSE" },
  { label: "Institution", value: "UIT Allahabad" },
  { label: "Core Lang", value: "Java & JS" },
  { label: "GFG Solved", value: "400+" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen bg-transparent text-white flex items-center justify-center overflow-hidden py-24 px-6 md:px-10 z-10"
    >
      <div className="relative z-10 w-full max-w-6xl mx-auto">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="px-4 py-1.5 rounded-full bg-pink-500/10 text-pink-400 text-xs font-semibold uppercase tracking-widest border border-pink-500/20 inline-flex items-center gap-2 mb-3 backdrop-blur-md">
            <Rocket className="w-3.5 h-3.5" /> Digital Profile &amp; Journey
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400">Shivam Keshari</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN — Holographic 3D Card with Continuous Floating Motion */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            animate={{
              y: [0, -10, 0],
              rotateX: [0, 3, 0],
              rotateY: [0, -3, 0],
            }}
            transition={{
              opacity: { duration: 0.7 },
              x: { duration: 0.7 },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
              rotateX: { duration: 7, repeat: Infinity, ease: "easeInOut" },
              rotateY: { duration: 8, repeat: Infinity, ease: "easeInOut" },
            }}
            viewport={{ once: true }}
            style={{ perspective: 1000, transformStyle: "preserve-3d" }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative rounded-3xl bg-gradient-to-b from-white/10 to-white/[0.02] p-6 border border-white/20 backdrop-blur-xl shadow-2xl w-full max-w-md text-center hover:border-pink-500/50 transition-colors">
              
              <div className="relative w-40 h-40 mx-auto mb-6 rounded-2xl overflow-hidden border-2 border-pink-500/30 shadow-xl">
                <img
                  src={profileImg}
                  alt="Shivam Keshari"
                  className="w-full h-full object-cover select-none pointer-events-none"
                  loading="lazy"
                />
              </div>

              <h3 className="text-2xl font-bold text-white mb-1">Shivam Keshari</h3>
              <p className="text-xs font-semibold text-pink-400 mb-4">CSE Student &middot; Aspiring Software Development Engineer</p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-2.5 my-4">
                {STATS.map(({ label, value }) => (
                  <div
                    key={label}
                    className="p-3 rounded-xl bg-white/[0.08] border border-white/20 text-center shadow-md"
                  >
                    <p className="text-[11px] text-white font-extrabold uppercase tracking-wider">{label}</p>
                    <p className="text-base font-extrabold text-cyan-300 mt-0.5">{value}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center gap-3 mt-6">
                <a
                  href="#projects"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-extrabold text-xs text-white bg-gradient-to-r from-pink-500 to-purple-600 shadow-lg shadow-pink-500/30 hover:scale-105 transition"
                >
                  View Work <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-extrabold text-xs text-white bg-white/20 hover:bg-white/30 border border-white/30 transition shadow-md"
                >
                  Get In Touch
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN — Developer Story */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4 drop-shadow-md">
              Building Scalable Software Systems &amp; Intelligent AI Solutions
            </h3>

            <p className="text-white font-bold leading-relaxed text-sm sm:text-base mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              I am a Computer Science &amp; Engineering undergraduate driven by a strong passion for software architecture, full-stack web engineering, and data science. My journey started with building end-to-end web applications—ranging from a full-featured <span className="text-cyan-300 underline font-extrabold">Blog Management System</span> with JWT authentication and Socket.io real-time chat, to a <span className="text-pink-300 underline font-extrabold">MERN Expense Manager</span> and an interactive <span className="text-purple-300 underline font-extrabold">React E-Commerce Platform</span>.
            </p>

            <p className="text-white font-bold leading-relaxed text-sm sm:text-base mb-8 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              Advancing into Data Engineering and Machine Learning, I built an automated <span className="text-cyan-300 underline font-extrabold">E-Commerce Data Cleaning Engine</span> in Python to process messy multi-source streams (CSV/JSON), alongside a <span className="text-pink-300 underline font-extrabold">Skin Disease Detection CNN System</span> and a <span className="text-purple-300 underline font-extrabold">Loan Approval Predictive Classifier</span>. I actively hone my Data Structures &amp; Algorithms skills in Java (400+ GeeksforGeeks solutions), focusing on writing clean, scalable, production-ready code.
            </p>

            {/* Highlights List */}
            <div className="space-y-4">
              {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="p-4 rounded-2xl bg-white/[0.06] border border-white/20 hover:border-pink-500/50 transition flex items-start gap-4 backdrop-blur-md shadow-lg"
                >
                  <div className="p-2.5 rounded-xl bg-pink-500/20 border border-pink-500/40 text-pink-300 flex-shrink-0">
                    <Icon className="w-5 h-5 font-bold" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-extrabold text-white mb-1">{title}</h4>
                    <p className="text-xs sm:text-sm text-white font-bold leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}