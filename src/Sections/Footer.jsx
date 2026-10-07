import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";
import { Terminal, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#040407] py-12 text-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Left Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-cyan-400 p-[1px]">
            <div className="w-full h-full bg-[#07070e] rounded-[7px] flex items-center justify-center text-white font-extrabold text-xs">
              S
            </div>
          </div>
          <div>
            <p className="text-sm font-extrabold text-white tracking-tight">Shivam Keshari</p>
            <p className="text-xs text-white font-bold font-mono drop-shadow">Built with code, curiosity &amp; technology.</p>
          </div>
        </div>

        {/* Center Social Links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/S1h2i3v4a"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-full bg-white/10 border border-white/20 text-white hover:text-pink-400 hover:border-pink-500/50 transition shadow-sm"
          >
            <FaGithub className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/shivam15keshari/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-full bg-white/10 border border-white/20 text-white hover:text-pink-400 hover:border-pink-500/50 transition shadow-sm"
          >
            <FaLinkedin className="w-4 h-4" />
          </a>
          <a
            href="https://x.com/ShivamK11959343"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="p-2.5 rounded-full bg-white/10 border border-white/20 text-white hover:text-pink-400 hover:border-pink-500/50 transition shadow-sm"
          >
            <FaTwitter className="w-4 h-4" />
          </a>
          <a
            href="mailto:shivamkeshari990@gmail.com"
            aria-label="Email"
            className="p-2.5 rounded-full bg-white/10 border border-white/20 text-white hover:text-pink-400 hover:border-pink-500/50 transition shadow-sm"
          >
            <FaEnvelope className="w-4 h-4" />
          </a>
        </div>

        {/* Right Copyright */}
        <p className="text-xs text-white font-bold font-mono text-center sm:text-right drop-shadow">
          &copy; {currentYear} Shivam Keshari. All rights reserved.
        </p>

      </div>
    </footer>
  );
}