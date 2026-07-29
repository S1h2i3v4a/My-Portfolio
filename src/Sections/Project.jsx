import { useRef, useState, useEffect, useMemo } from "react";
import {
  useScroll,
  useMotionValueEvent,
  motion,
  AnimatePresence,
} from "framer-motion";
import {
  ExternalLink,
  Github,
  Sparkles,
  CheckCircle2,
  Filter,
  Layers,
  Code2,
  X,
} from "lucide-react";

// Asset imports
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.jpg";
import photo1 from "../assets/photo1.jpg";
import photo2 from "../assets/photo2.jpg";
import photo3 from "../assets/photo3.jpg";

// ─── Custom hook: detect mobile ──────────────────────────────────────────────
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

// ─── Top 6 Featured Projects Showcase Data ────────────────────────────────────
const featuredProjects = [
  {
    id: "e-commerce-cleaning",
    title: "E-Commerce Data Analyzer & Cleaning Engine",
    category: "Data Science",
    link: "https://github.com/S1h2i3v4a/E-commerce_cleaning",
    demo: null,
    bgColor: "#0d4d3d",
    image: (isMobile) => (isMobile ? photo1 : img1),
    status: "Completed",
    techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter"],
    shortDescription:
      "Comprehensive end-to-end data engineering pipeline built to ingest, sanitize, and transform chaotic multi-source transaction data (CSV & JSON) into structured business metrics.",
    keyFeatures: [
      "Multi-source ETL data ingestion blending relational CSVs with hierarchical JSON objects",
      "Strategic Left-Join integration preserving 100% of sales ledger transactions",
      "Robust datetime coercion and vectorized string whitespace & capitalization normalization",
      "Imputation logic for structural missing values and duplicate transaction purging",
      "Pivot table financial analytics exporting automated reports (Month vs. City sales trends)",
    ],
  },
  {
    id: "e-commerce-store",
    title: "E-Commerce Shopping Web Application",
    category: "Full Stack",
    link: "https://github.com/S1h2i3v4a/E-commerce",
    demo: null,
    bgColor: "#0f172a",
    image: (isMobile) => (isMobile ? photo3 : img3),
    status: "Completed",
    techStack: ["React.js", "Vite", "Tailwind CSS", "Context API", "JavaScript"],
    shortDescription:
      "Modern React + Vite e-commerce shopping platform featuring dynamic product listing, wishlist management, shopping cart state, and user order history.",
    keyFeatures: [
      "Product catalog browsing with interactive search & category filtering",
      "Dynamic shopping cart & wishlist state management using React Context API",
      "User authentication, profile management, and order history tracking",
      "Responsive glassmorphism UI styled with Tailwind CSS & Vite build optimization",
    ],
  },
  {
    id: "blog-management",
    title: "Blog Management System (BMS)",
    category: "Backend",
    link: "https://github.com/S1h2i3v4a/Blog-Management",
    demo: null,
    bgColor: "#1f1d36",
    image: (isMobile) => (isMobile ? photo2 : img2),
    status: "Completed",
    techStack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "EJS",
      "Socket.io",
      "JWT",
      "Multer",
    ],
    shortDescription:
      "Full-stack content management platform featuring JWT authentication, session handling, media file uploads, real-time messaging, and structured winston logging.",
    keyFeatures: [
      "Secure user authentication with JWT, bcrypt password hashing, and cookie session storage",
      "Full CRUD blog publishing pipeline with Multer image upload integration",
      "Real-time updates and interactive user communications powered by Socket.io",
      "Input validation pipelines using express-validator and centralized error logging",
    ],
  },
  {
    id: "expense-management",
    title: "MERN Expense Management System",
    category: "Full Stack",
    link: "https://github.com/S1h2i3v4a/Expense_Management",
    demo: null,
    bgColor: "#3d1a00",
    image: (isMobile) => (isMobile ? photo3 : img3),
    status: "Completed",
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
    ],
    shortDescription:
      "Full-stack financial tracking application allowing users to log daily expenses, monitor income streams, visualize budget breakdowns, and analyze financial health.",
    keyFeatures: [
      "Interactive income & expense transaction ledger with category classification",
      "Real-time expense visualization charts and monthly budget health indicators",
      "MERN stack RESTful API backend with MongoDB persistent data storage",
      "User authentication and customizable spending categories",
    ],
  },
  {
    id: "loan-approval",
    title: "Loan Approval Predictive Classifier",
    category: "Machine Learning",
    link: "https://github.com/S1h2i3v4a/LOAN_Approval",
    demo: null,
    bgColor: "#0d3b4f",
    image: (isMobile) => (isMobile ? photo1 : img1),
    status: "Completed",
    techStack: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Jupyter Notebook"],
    shortDescription:
      "Predictive machine learning pipeline designed to analyze applicant financial profiles, assess credit risk metrics, and predict loan approval eligibility.",
    keyFeatures: [
      "Exploratory Data Analysis (EDA) identifying key creditworthiness indicators",
      "Feature engineering, scaling, and categorical encoding pipeline",
      "Supervised ML classification modeling for loan status prediction",
      "Model validation using confusion matrix, precision, recall, and ROC metrics",
    ],
  },
  {
    id: "weather-app",
    title: "Real-Time Weather Forecasting App",
    category: "Frontend",
    link: "https://github.com/S1h2i3v4a/Weather_app",
    demo: null,
    bgColor: "#1b2838",
    image: (isMobile) => (isMobile ? photo2 : img2),
    status: "Completed",
    techStack: ["JavaScript", "HTML5", "CSS3", "OpenWeather API"],
    shortDescription:
      "Interactive atmospheric forecasting web application delivering real-time weather metrics, location search, and dynamic climate theme updates.",
    keyFeatures: [
      "Live integration with OpenWeatherMap REST API for global city lookup",
      "Dynamic background UI color transitions reflecting current weather conditions",
      "Displays humidity, wind speed, pressure, and multi-day temperature metrics",
      "Responsive glassmorphism UI styled with pure CSS layout principles",
    ],
  },
];

// ─── All Repositories Catalogue ──────────────────────────────────────────────
const allProjects = [
  ...featuredProjects,
  {
    id: "react-todo",
    title: "Stateful React Task & To-Do Manager",
    category: "Frontend",
    link: "https://github.com/S1h2i3v4a/ToDo-list1-with-react",
    demo: null,
    bgColor: "#1e1b4b",
    image: (isMobile) => (isMobile ? photo3 : img3),
    status: "Completed",
    techStack: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "LocalStorage"],
    shortDescription:
      "Modern React task management interface featuring component state synchronization, task categorization, and persistent browser storage.",
    keyFeatures: [
      "Modular React component structure utilizing useState & useEffect hooks",
      "Real-time task addition, completion toggle, editing, and deletion",
      "Browser LocalStorage synchronization preserving user state across reloads",
      "Clean UI with task completion filters and responsive design",
    ],
  },
  {
    id: "data-cleaning-structuring",
    title: "Data Cleaning & Structuring Utility",
    category: "Data Science",
    link: "https://github.com/S1h2i3v4a/Data-Cleaning-And-Structuring",
    demo: null,
    bgColor: "#1a2e3b",
    image: (isMobile) => (isMobile ? photo1 : img1),
    status: "Completed",
    techStack: ["Python", "Jupyter Notebook", "JSON"],
    shortDescription:
      "Automated data pipeline script designed to handle missing attributes, standardize non-uniform data types, and purge duplicate entries.",
    keyFeatures: [
      "Set-based deduplication algorithms for rapid record cleaning",
      "Missing value imputation with consistent null placeholders",
      "Standardized text casing and chronological formatting",
      "Export of sanitized dataset to JSON formats",
    ],
  },
  {
    id: "student-performer-numpy",
    title: "Student Academic Performance Analyzer",
    category: "Data Science",
    link: "https://github.com/S1h2i3v4a/StudentPerformer-numpy-",
    demo: null,
    bgColor: "#2d1a3b",
    image: (isMobile) => (isMobile ? photo2 : img2),
    status: "Completed",
    techStack: ["Python", "NumPy", "Jupyter Notebook"],
    shortDescription:
      "Vectorized numerical computation module leveraging NumPy arrays to perform analytical evaluations on student test performance.",
    keyFeatures: [
      "High-speed matrix operations for subject grade aggregation",
      "Statistical metrics computation (mean, standard deviation, percentile rank)",
      "Performance threshold filtering and academic score mapping",
      "Optimized Python NumPy array computations",
    ],
  },
  {
    id: "react-reusable",
    title: "Modular React UI Components Library",
    category: "Frontend",
    link: "https://github.com/S1h2i3v4a/React-Reusable-",
    demo: null,
    bgColor: "#1f2937",
    image: (isMobile) => (isMobile ? photo3 : img3),
    status: "Completed",
    techStack: ["React.js", "JavaScript (ES6+)", "CSS3"],
    shortDescription:
      "Collection of production-ready, highly configurable React UI components crafted to accelerate frontend application development.",
    keyFeatures: [
      "Decoupled UI component primitives with typed props",
      "Custom React state hooks for reusability",
      "Accessible markup with responsive design patterns",
      "Clean component architecture for scalability",
    ],
  },
  {
    id: "web-calculator",
    title: "Interactive Web Calculator",
    category: "Frontend",
    link: "https://github.com/S1h2i3v4a/Calculator",
    demo: null,
    bgColor: "#0f2027",
    image: (isMobile) => (isMobile ? photo1 : img1),
    status: "Completed",
    techStack: ["JavaScript", "HTML5", "CSS3"],
    shortDescription:
      "Sleek web calculator supporting standard arithmetic expressions, clear controls, and keyboard event interactions.",
    keyFeatures: [
      "Operator precedence evaluation & error handling",
      "Keyboard input event binding and display state update",
      "Responsive CSS grid layout with hover feedback",
      "Pure vanilla JavaScript DOM manipulation",
    ],
  },
  {
    id: "java-core",
    title: "Java Algorithms & Data Structures Practice",
    category: "Other",
    link: "https://github.com/S1h2i3v4a/java",
    demo: null,
    bgColor: "#2c3e50",
    image: (isMobile) => (isMobile ? photo2 : img2),
    status: "Completed",
    techStack: ["Java", "OOP", "Data Structures"],
    shortDescription:
      "Core Java programming repository containing algorithmic problem solutions, object-oriented design patterns, and data structures.",
    keyFeatures: [
      "Object-Oriented Programming (OOP) principles implementation",
      "Standard collection framework and array manipulation exercises",
      "Modular class structures and algorithm optimization",
      "Clean readable Java source code",
    ],
  },
];

const categories = [
  "All",
  "Frontend",
  "Backend",
  "Full Stack",
  "Machine Learning",
  "Data Science",
  "Mobile Development",
  "DevOps",
  "Other",
];

// ─── Component ───────────────────────────────────────────────────────────────
export default function Projects() {
  const sectionRef = useRef(null);
  const isMobile = useIsMobile();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeModalProject, setActiveModalProject] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const thresholds = useMemo(
    () => featuredProjects.map((_, i) => (i + 1) / featuredProjects.length),
    []
  );

  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = thresholds.findIndex((t) => v <= t);
    setActiveIndex(idx === -1 ? thresholds.length - 1 : idx);
  });

  const activeProject = featuredProjects[activeIndex];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return allProjects;
    return allProjects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="relative text-white bg-[#0a0a0f] py-12">
      {/* ─── STICKY FEATURED SHOWCASE ─── */}
      <div
        ref={sectionRef}
        className="relative"
        style={{
          height: `${100 * featuredProjects.length}vh`,
          minHeight: `${120 * featuredProjects.length}px`,
        }}
      >
        <div
          className="sticky top-0 h-screen flex flex-col items-center justify-center transition-colors duration-[500ms] overflow-hidden px-4"
          style={{ backgroundColor: activeProject.bgColor }}
        >
          {/* Header */}
          <div className="z-20 text-center mb-4 sm:mb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold uppercase tracking-wider text-pink-300 mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Featured Top Projects #{activeIndex + 1}
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white/95">
              My Projects Showcase
            </h2>
          </div>

          {/* Interactive Display Area */}
          <div className="relative w-[90%] max-w-[1100px] flex items-center justify-center">
            <div
              className="absolute inset-0 z-[11] pointer-events-none rounded-2xl"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.55) 75%)",
              }}
            />

            {featuredProjects.map((p, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={p.id}
                  className="absolute top-1/2 left-1/2 transition-all duration-700 ease-out"
                  style={{
                    transform: "translate(-50%, -50%)",
                    opacity: isActive ? 1 : 0,
                    zIndex: isActive ? 10 : 0,
                  }}
                >
                  <img
                    src={p.image(isMobile)}
                    alt={p.title}
                    className="rounded-2xl shadow-2xl object-cover border border-white/10"
                    style={{
                      height: isMobile ? "52vh" : "58vh",
                      width: "auto",
                      maxWidth: "88vw",
                      filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.75))",
                      loading: "lazy",
                    }}
                  />
                </div>
              );
            })}

            {/* Layout Placeholder */}
            <div
              style={{ height: isMobile ? "52vh" : "58vh", visibility: "hidden" }}
            >
              <img
                src={featuredProjects[0].image(isMobile)}
                alt=""
                className="h-full w-auto"
              />
            </div>
          </div>

          {/* Info Card Overlay */}
          <div className="relative z-20 mt-4 sm:mt-6 w-full max-w-2xl text-center px-4">
            <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-pink-500/20 text-pink-300 border border-pink-500/30">
                {activeProject.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {activeProject.status}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 transition-all">
              {activeProject.title}
            </h3>

            <p className="text-xs sm:text-sm text-white/80 line-clamp-2 max-w-xl mx-auto mb-3">
              {activeProject.shortDescription}
            </p>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mb-4">
              {activeProject.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded text-[11px] font-medium bg-black/40 text-white/90 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-center gap-3">
              <a
                href={activeProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-black font-semibold text-xs sm:text-sm hover:bg-gray-200 transition shadow-lg"
              >
                <Github className="w-4 h-4" /> View Code
              </a>
              <button
                onClick={() => setActiveModalProject(activeProject)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 text-white font-semibold text-xs sm:text-sm hover:bg-white/20 border border-white/20 transition backdrop-blur-sm"
              >
                <Layers className="w-4 h-4" /> Key Features
              </button>
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="absolute bottom-4 flex gap-2 z-20">
            {featuredProjects.map((_, i) => (
              <div
                key={i}
                className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                style={{
                  background:
                    i === activeIndex ? "#fff" : "rgba(255,255,255,0.3)",
                  transform: i === activeIndex ? "scale(1.2)" : "scale(1)",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ─── ALL REPOSITORIES CATEGORIZED GRID ─── */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 text-pink-400 text-xs font-semibold uppercase tracking-widest border border-pink-500/20 mb-3">
            <Code2 className="w-4 h-4" /> Repository Explorer
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            All Public GitHub Projects
          </h2>
          <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto">
            Categorized repositories automatically ingested and synced from GitHub profile.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => {
              const count =
                cat === "All"
                  ? allProjects.length
                  : allProjects.filter((p) => p.category === cat).length;
              if (cat !== "All" && count === 0) return null; // Hide empty categories
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 flex items-center gap-1.5 ${
                    isSelected
                      ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/25 scale-105"
                      : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10"
                  }`}
                >
                  <Filter className="w-3 h-3" />
                  {cat}
                  <span className="px-1.5 py-0.2 rounded-full bg-black/40 text-[10px] text-white/90">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredProjects.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-2xl bg-white/[0.03] border border-white/10 hover:border-pink-500/40 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-500/10"
              >
                <div>
                  {/* Category & Status */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-pink-500/15 text-pink-300 border border-pink-500/20">
                      {p.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {p.status}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-pink-400 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 mb-4 line-clamp-3 leading-relaxed">
                    {p.shortDescription}
                  </p>

                  {/* Key Features Quick Preview */}
                  <div className="space-y-1.5 mb-6">
                    {p.keyFeatures.slice(0, 3).map((feat, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-xs text-white/60"
                      >
                        <span className="text-pink-400 font-bold">•</span>
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {p.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[10px] font-medium bg-white/5 text-white/80 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Card Links */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-pink-400 transition-colors"
                    >
                      <Github className="w-4 h-4" /> GitHub
                    </a>

                    <button
                      onClick={() => setActiveModalProject(p)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-400 hover:text-pink-300 transition-colors"
                    >
                      Full Details <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ─── PROJECT DETAIL MODAL ─── */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-2xl rounded-2xl bg-[#12121a] border border-white/20 p-6 sm:p-8 text-white shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModalProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white/70 hover:text-white hover:bg-white/20 transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-pink-500/20 text-pink-300 border border-pink-500/30">
                  {activeModalProject.category}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {activeModalProject.status}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                {activeModalProject.title}
              </h3>

              <p className="text-sm text-white/80 mb-6 leading-relaxed">
                {activeModalProject.shortDescription}
              </p>

              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-pink-400 mb-3">
                  Key Features & Technical Implementations
                </h4>
                <ul className="space-y-2">
                  {activeModalProject.keyFeatures.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-pink-400 mb-2">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/10 text-white border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <a
                  href={activeModalProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-pink-600 text-white font-semibold text-sm hover:bg-pink-500 transition shadow-lg shadow-pink-600/30"
                >
                  <Github className="w-4 h-4" /> View Repository on GitHub
                </a>
                {activeModalProject.demo && (
                  <a
                    href={activeModalProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 text-white font-semibold text-sm hover:bg-white/20 border border-white/20 transition"
                  >
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
