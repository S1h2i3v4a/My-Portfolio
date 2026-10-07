import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Cpu, Database, Layout, Terminal, Wrench, Sparkles, Network } from "lucide-react";

const SKILL_CATEGORIES = [
  {
    id: "programming",
    name: "Programming & DSA",
    icon: Code2,
    color: "from-pink-500 to-rose-600",
    skills: [
      { name: "Java", level: "Core / DSA Specialist", desc: "Object-oriented algorithms, 400+ GFG solved" },
      { name: "JavaScript (ES6+)", level: "Advanced", desc: "Async/await, DOM APIs, Closures" },
      { name: "Python", level: "Intermediate", desc: "Pandas, NumPy, Scikit-learn, TensorFlow" },
      { name: "C / Core CS", level: "Foundational", desc: "Memory management & OS principles" },
    ],
    connections: "Java -> DSA -> Problem Solving in Systems",
  },
  {
    id: "frontend",
    name: "Frontend Engineering",
    icon: Layout,
    color: "from-cyan-400 to-blue-600",
    skills: [
      { name: "React.js", level: "Expert", desc: "Context API, Custom Hooks, Performance" },
      { name: "Tailwind CSS", level: "Advanced", desc: "Responsive Glassmorphism & Cyber UI" },
      { name: "HTML5 & CSS3", level: "Advanced", desc: "Semantic markup, Flexbox, Grid layout" },
      { name: "Framer Motion", level: "Intermediate", desc: "3D perspective tilt & animations" },
    ],
    connections: "React -> Context API -> Tailwind -> Responsive Web Apps",
  },
  {
    id: "backend",
    name: "Backend & Systems",
    icon: Cpu,
    color: "from-purple-500 to-indigo-600",
    skills: [
      { name: "Node.js", level: "Advanced", desc: "Event loop, streams, non-blocking I/O" },
      { name: "Express.js", level: "Advanced", desc: "REST APIs, Middleware, Validation" },
      { name: "REST APIs", level: "Expert", desc: "Endpoint design, cURL, JSON Schemas" },
      { name: "Socket.io", level: "Intermediate", desc: "Real-time bidirectional WebSockets" },
      { name: "JWT & Security", level: "Advanced", desc: "Bcrypt, Cookie sessions, Auth guards" },
    ],
    connections: "Node.js -> Express -> REST APIs -> JWT Authentication",
  },
  {
    id: "database",
    name: "Databases & Storage",
    icon: Database,
    color: "from-emerald-400 to-teal-600",
    skills: [
      { name: "MongoDB", level: "Advanced", desc: "Mongoose ODM, Document Schemas, Aggregation" },
      { name: "MySQL", level: "Intermediate", desc: "Relational Queries, Joins, Indexing" },
      { name: "JSON Data Stores", level: "Advanced", desc: "Structured hierarchical file ingestion" },
    ],
    connections: "Express Backend -> Mongoose ODM -> MongoDB Cluster",
  },
  {
    id: "aiml",
    name: "AI / ML & Data Science",
    icon: Terminal,
    color: "from-amber-400 to-orange-600",
    skills: [
      { name: "Pandas & NumPy", level: "Advanced", desc: "ETL pipelines, matrix computation" },
      { name: "Scikit-Learn", level: "Intermediate", desc: "Supervised classification, model validation" },
      { name: "TensorFlow / CNN", level: "Intermediate", desc: "Convolutional Neural Networks, Skin AI" },
      { name: "Matplotlib & Seaborn", level: "Intermediate", desc: "Exploratory analytics & sales charts" },
    ],
    connections: "Python -> Pandas ETL -> Scikit-Learn -> CNN Computer Vision",
  },
  {
    id: "tools",
    name: "Developer Tools & DevOps",
    icon: Wrench,
    color: "from-blue-400 to-indigo-500",
    skills: [
      { name: "Git & GitHub", level: "Advanced", desc: "Version control, branching, PR review" },
      { name: "Postman", level: "Advanced", desc: "API testing, payload debugging, collections" },
      { name: "Vite", level: "Advanced", desc: "Lightning fast HMR & production builds" },
      { name: "VS Code", level: "Expert", desc: "Primary IDE & developer extensions" },
    ],
    connections: "VS Code -> Git -> GitHub -> Production Vite Deployment",
  },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState("programming");

  const currentCategory = SKILL_CATEGORIES.find((c) => c.id === activeTab);

  return (
    <section id="skills" className="relative text-white py-24 z-10">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="px-4 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-widest border border-cyan-500/20 inline-flex items-center gap-2 mb-3 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" /> 3D Skill Architecture
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400">Node Network</span>
          </h2>
          <p className="text-white font-bold text-sm sm:text-base max-w-2xl mx-auto mt-3 drop-shadow">
            Structured technological stack and inter-connected architectural competencies.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {SKILL_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`px-4 py-2.5 rounded-full text-xs font-extrabold transition-all duration-300 flex items-center gap-2 ${
                    isSelected
                      ? "bg-gradient-to-r from-pink-500 via-purple-600 to-cyan-500 text-white shadow-lg shadow-pink-500/30 scale-105"
                      : "bg-white/10 text-white hover:bg-white/20 hover:text-cyan-300 border border-white/20 shadow-md"
                  }`}
                >
                  <Icon className="w-4 h-4 font-bold" />
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Skill Category Card Grid */}
        <AnimatePresence mode="wait">
          {currentCategory && (
            <motion.div
              key={currentCategory.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/20 p-8 backdrop-blur-xl shadow-2xl"
            >
              {/* Connection Highway Banner */}
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 text-white text-xs font-mono font-bold mb-8 shadow-md">
                <Network className="w-4 h-4 text-cyan-300 flex-shrink-0 animate-pulse" />
                <span>Node Connection: {currentCategory.connections}</span>
              </div>

              {/* Skills Nodes Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {currentCategory.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ scale: 1.04, rotateX: 4, rotateY: -4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    style={{ perspective: 800, transformStyle: "preserve-3d" }}
                    className="p-5 rounded-2xl bg-white/[0.06] border border-white/15 hover:border-pink-500/60 hover:bg-white/[0.1] backdrop-blur-md shadow-xl transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg sm:text-xl font-extrabold text-white">{skill.name}</h4>
                        <span className="px-2.5 py-0.5 rounded text-[11px] font-extrabold bg-pink-500/20 text-pink-300 border border-pink-500/30">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-white font-bold leading-relaxed">
                        {skill.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}