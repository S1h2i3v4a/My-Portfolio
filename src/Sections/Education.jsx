import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="relative text-white py-24 z-10">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="px-4 py-1.5 rounded-full bg-purple-500/10 text-purple-400 text-xs font-semibold uppercase tracking-widest border border-purple-500/20 inline-flex items-center gap-2 mb-3 backdrop-blur-md">
            <GraduationCap className="w-3.5 h-3.5" /> Academic Background
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Education &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400">Qualifications</span>
          </h2>
        </div>

        {/* 3D Holographic Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ rotateX: 4, rotateY: -4, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          style={{ perspective: 1000, transformStyle: "preserve-3d" }}
          className="rounded-3xl bg-gradient-to-b from-white/[0.06] to-white/[0.01] border border-white/20 p-8 sm:p-10 backdrop-blur-xl shadow-2xl relative overflow-hidden"
        >
          {/* Subtle Ambient Accent Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-xl">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-white">
                  B.Tech in Computer Science &amp; Engineering
                </h3>
                <p className="text-sm font-bold text-pink-300 mt-0.5 flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 font-bold" /> United Institute of Technology, Allahabad
                </p>
              </div>
            </div>

            <div className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-extrabold flex items-center gap-2 shadow-sm">
              <Calendar className="w-3.5 h-3.5 font-bold" /> Expected Graduation: 2027
            </div>
          </div>

          {/* Academic Focus & Core Subjects */}
          <div className="pt-8">
            <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-cyan-300 mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4 font-bold" /> Core Computer Science Coursework &amp; Competencies
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "Data Structures & Algorithms (Java)",
                "Object-Oriented Programming (OOP)",
                "Database Management Systems (DBMS)",
                "Web Engineering & REST Architectures",
                "Operating Systems & Process Management",
                "Computer Networks & Protocols",
              ].map((subject, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-white/[0.06] border border-white/20 flex items-center gap-2.5 text-xs sm:text-sm text-white font-bold shadow-md"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 font-bold" />
                  <span>{subject}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
