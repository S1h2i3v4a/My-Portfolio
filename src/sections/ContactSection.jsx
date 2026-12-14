import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Sparkles,
  Copy,
  Check,
  FileText,
  Send,
  Loader2,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import ReturnCoreButton from "../components/ReturnCoreButton";
import SocialIcon from "../components/SocialIcon";
import { PROFILE, SOCIAL_LINKS } from "../data/portfolioData";

const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;

export default function ContactSection({ onReturnHome }) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    if (SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY) {
      setStatus("sending");
      try {
        await emailjs.send(
          SERVICE_ID,
          TEMPLATE_ID,
          {
            from_name: form.name,
            reply_to: form.email,
            idea: form.message,
          },
          PUBLIC_KEY
        );
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
        return;
      } catch {
        setStatus("fallback");
      }
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <section
      id="contact"
      data-chapter="contact"
      className="relative z-10 flex min-h-screen items-center py-24 px-5 sm:px-8"
    >
      <div className="mx-auto w-full max-w-6xl text-scrim-left rounded-3xl p-4 sm:p-6 float-type">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>CONTACT · MY DIGITAL UNIVERSE</span>
              </div>
              <ReturnCoreButton onReturnHome={onReturnHome} />
            </div>

            <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Let&apos;s Build What Comes Next
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
              Open to software engineering internships, full-stack (MERN) roles, and applied ML collaborations.
            </p>

            <div className="mt-6 border-y border-white/15 py-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-slate-300">
                  Direct Email
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-sm sm:text-base font-semibold text-white hover:text-cyan-300 transition"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-1 font-mono text-xs text-slate-100 hover:border-cyan-300 hover:text-cyan-200 transition"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SOCIAL_LINKS.filter((s) => s.id !== "email").map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border-b border-white/15 py-2.5 text-sm text-slate-100 hover:border-cyan-300 hover:text-cyan-200 transition"
                >
                  <span className="flex items-center gap-2.5">
                    <SocialIcon id={link.id} className="h-4 w-4 text-cyan-300" />
                    <span className="font-medium">{link.label}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-300">
                    {link.handle}
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/60 bg-cyan-400/15 px-6 py-2.5 text-sm font-semibold text-cyan-100 hover:bg-cyan-400/25 hover:border-cyan-300 transition"
              >
                <FileText className="h-4 w-4" />
                <span>Download / View Resume</span>
              </a>
            </div>

            <p className="mt-6 pt-4 border-t border-white/10 font-mono text-xs text-cyan-200 italic">
              &ldquo;{PROFILE.closingStatement}&rdquo;
            </p>
          </div>

          {/* Transparent, crisp outline message form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-6 border-l border-white/15 lg:pl-8 space-y-4"
          >
            <h3 className="text-lg font-semibold text-white">Send a Message</h3>

            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] uppercase tracking-wider text-slate-200 mb-1.5"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none transition"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[11px] uppercase tracking-wider text-slate-200 mb-1.5"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none transition"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-wider text-slate-200 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share details about a role, project, or collaboration..."
                className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none transition resize-none"
              />
            </div>

            {status === "sent" && (
              <p className="flex items-center gap-2 text-xs font-medium text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                <span>Message ready / sent successfully.</span>
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cyan-400/55 bg-cyan-400/15 py-2.5 text-sm font-semibold text-cyan-100 hover:bg-cyan-400/25 hover:border-cyan-300 disabled:opacity-60 transition"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
