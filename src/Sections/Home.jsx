import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { FaTwitter, FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import { Sparkles, ArrowUpRight, Terminal, FileText, Code2, ShieldCheck, Box } from "lucide-react";
import avatarImg from "../assets/avatar.png";
import HeroSphereCore from "../Componets/3d/HeroSphereCore";

const ROLES = [
  "Software Engineer",
  "Full Stack Developer",
  "AI & Data Science Enthusiast",
  "Java & DSA Problem Solver",
];

const SOCIALS = [
  { icon: FaGithub, label: "GitHub", href: "https://github.com/S1h2i3v4a" },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shivam15keshari/",
  },
  { icon: FaTwitter, label: "Twitter", href: "https://x.com/ShivamK11959343" },
  { icon: FaEnvelope, label: "Email", href: "mailto:shivamkeshari990@gmail.com" },
];

export default function Home() {
  const roles = useMemo(() => ROLES, []);
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];

    const timeout = setTimeout(
      () => {
        if (!deleting && subIndex < current.length) {
          setSubIndex((v) => v + 1);
        } else if (!deleting && subIndex === current.length) {
          setTimeout(() => setDeleting(true), 1500);
        } else if (deleting && subIndex > 0) {
          setSubIndex((v) => v - 1);
        } else if (deleting && subIndex === 0) {
          setDeleting(false);
          setIndex((v) => (v + 1) % roles.length);
        }
      },
      deleting ? 35 : 55
    );

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index, roles]);

  return (
    <section
      id="home"
      className="relative w-full min-h-screen bg-transparent overflow-hidden flex items-center pt-28 pb-16 z-10"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* LEFT COLUMN — Personal Introduction */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center lg:justify-start gap-2 mb-4"
          >
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-2 backdrop-blur-md shadow-lg shadow-emerald-500/5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Software Engineer &middot; Full Stack &amp; AI Core
            </span>
          </motion.div>

          {/* Intro Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight mb-2 drop-shadow-2xl"
          >
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400">
              Shivam Keshari
            </span>
          </motion.h1>

          {/* Subheading / Roles */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-cyan-300 min-h-[2em] flex items-center justify-center lg:justify-start gap-2 mb-4 drop-shadow-lg"
          >
            <Terminal className="w-6 h-6 text-pink-400 flex-shrink-0" />
            <span>{roles[index].substring(0, subIndex)}</span>
            <span className="inline-block w-[3px] h-[1.1em] bg-cyan-400 align-middle ml-1 animate-pulse" />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-base sm:text-lg text-white font-bold leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
          >
            Computer Science &amp; Engineering student specializing in <span className="text-cyan-300 underline decoration-pink-500 underline-offset-4 font-extrabold">Full-Stack MERN Web Development</span>, <span className="text-pink-300 underline decoration-purple-500 underline-offset-4 font-extrabold">Data Engineering ETL Pipelines</span>, and <span className="text-purple-300 underline decoration-cyan-500 underline-offset-4 font-extrabold">AI/ML Classification Systems</span>. Dedicated to writing clean algorithms in Java with 400+ GeeksforGeeks solutions.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-extrabold text-sm sm:text-base text-white bg-gradient-to-r from-pink-500 via-purple-600 to-cyan-500 shadow-xl shadow-pink-500/30 hover:scale-105 transition-all duration-300"
            >
              Explore My Work <ArrowUpRight className="w-5 h-5 font-bold" />
            </a>

            <a
              href="https://drive.google.com/file/d/1SgOOeGq1lRKYZzQWPO6HfMT0S8-ZiqXr/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-extrabold text-sm sm:text-base text-white bg-white/15 hover:bg-white/25 border-2 border-white/30 backdrop-blur-md hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <FileText className="w-5 h-5 text-cyan-400 font-bold" /> View Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex items-center justify-center lg:justify-start gap-3"
          >
            <span className="text-xs text-white uppercase tracking-widest font-extrabold mr-2 drop-shadow">Network:</span>
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-3 rounded-full bg-white/10 border border-white/20 text-white hover:text-pink-400 hover:border-pink-500/60 hover:bg-pink-500/20 transition-all duration-300 hover:-translate-y-1 backdrop-blur-md shadow-md"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </motion.div>

        </div>

        {/* RIGHT COLUMN — Continuous 360 Rotating 3D Holographic AI Sphere Core */}
        <div className="lg:col-span-5 flex items-center justify-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full flex items-center justify-center"
          >
            <HeroSphereCore />
          </motion.div>
        </div>

      </div>
    </section>
  );
}