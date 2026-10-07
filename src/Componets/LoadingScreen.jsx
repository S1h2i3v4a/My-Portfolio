import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Cpu, ShieldCheck } from "lucide-react";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);

  const statusMessages = [
    "INITIALIZING PORTFOLIO KERNEL...",
    "LOADING 3D CITY ENVIRONMENT...",
    "CONNECTING AI NEURAL CORE...",
    "SYNCHRONIZING GITHUB DATA...",
    "SYSTEM READY",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete && onComplete(), 400);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 15) + 5;
        return next > 100 ? 100 : next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    if (progress < 25) setStatusIndex(0);
    else if (progress < 50) setStatusIndex(1);
    else if (progress < 75) setStatusIndex(2);
    else if (progress < 95) setStatusIndex(3);
    else setStatusIndex(4);
  }, [progress]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050508] text-white select-none px-6"
    >
      <div className="relative w-full max-w-md p-8 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-xl shadow-2xl text-center">
        
        {/* Animated Cyber Core Spinner */}
        <div className="relative w-20 h-20 mx-auto mb-6 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-pink-500/20 border-t-pink-500 animate-spin" />
          <div className="absolute inset-2 rounded-full border-2 border-cyan-500/20 border-b-cyan-400 animate-spin [animation-duration:1.5s]" />
          <Cpu className="w-8 h-8 text-pink-400 animate-pulse" />
        </div>

        <h2 className="text-xl font-bold tracking-wider text-white mb-2 flex items-center justify-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          SHIVAM KESHARI
        </h2>
        
        <p className="text-xs font-mono text-cyan-300/80 mb-6 h-5">
          {statusMessages[statusIndex]}
        </p>

        {/* Progress Bar */}
        <div className="relative w-full h-2 rounded-full bg-white/10 overflow-hidden mb-3">
          <motion.div
            className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-gray-400">
          <span>STATUS: ONLINE</span>
          <span className="text-pink-400 font-bold">{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
}
