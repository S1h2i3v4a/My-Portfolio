import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GitPullRequest, Code, FolderGit2, Star, Trophy, Activity, Terminal } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const GITHUB_USERNAME = "S1h2i3v4a";
const LEETCODE_USERNAME = "Shivam990shiv";

export default function GithubStats() {
  const [profileData, setProfileData] = useState({
    public_repos: 15,
    followers: 0,
    following: 0,
    created_at: "2023-10-13",
  });
  const [imgErrors, setImgErrors] = useState({});

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.public_repos !== undefined) {
          setProfileData(data);
        }
      })
      .catch((err) => console.log("GitHub API fetch error:", err));
  }, []);

  const handleImgError = (key) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section
      id="githubstats"
      className="relative min-h-screen w-full overflow-hidden bg-transparent px-6 py-20 text-white md:px-10"
    >
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-fuchsia-500/10 blur-[100px]" />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 mx-auto mb-16 max-w-2xl text-center"
      >
        <span className="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-violet-300">
          Live Activity & Metrics
        </span>
        <h2 className="text-4xl font-bold leading-tight md:text-5xl">
          GitHub & Coding <span className="text-violet-400">Stats</span>
        </h2>
        <p className="mt-4 text-sm sm:text-base text-white font-bold drop-shadow">
          Consistency over claims — live open-source analytics &amp; problem solving metrics.
        </p>
      </motion.div>

      {/* Stats Container */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col gap-8">
        
        {/* Metric Counter Cards Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          <div className="rounded-2xl border border-white/20 bg-white/[0.08] p-5 text-center backdrop-blur-md shadow-lg hover:border-violet-400/50 transition">
            <FolderGit2 className="w-6 h-6 text-violet-400 mx-auto mb-2 font-bold" />
            <p className="text-2xl sm:text-3xl font-extrabold text-white">{profileData.public_repos}</p>
            <p className="text-xs sm:text-sm text-white font-bold mt-1">Public Repositories</p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/[0.08] p-5 text-center backdrop-blur-md shadow-lg hover:border-violet-400/50 transition">
            <Trophy className="w-6 h-6 text-amber-400 mx-auto mb-2 font-bold" />
            <p className="text-2xl sm:text-3xl font-extrabold text-white">400+</p>
            <p className="text-xs sm:text-sm text-white font-bold mt-1">GFG Solved</p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/[0.08] p-5 text-center backdrop-blur-md shadow-lg hover:border-violet-400/50 transition">
            <Code className="w-6 h-6 text-pink-400 mx-auto mb-2 font-bold" />
            <p className="text-2xl sm:text-3xl font-extrabold text-white">5+</p>
            <p className="text-xs sm:text-sm text-white font-bold mt-1">Core Tech Stacks</p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/[0.08] p-5 text-center backdrop-blur-md shadow-lg hover:border-violet-400/50 transition">
            <Activity className="w-6 h-6 text-emerald-400 mx-auto mb-2 font-bold" />
            <p className="text-2xl sm:text-3xl font-extrabold text-white">100%</p>
            <p className="text-xs sm:text-sm text-white font-bold mt-1">Open Source Code</p>
          </div>
        </motion.div>

        {/* Top row: Profile Summary Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* GitHub Summary Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-sm hover:border-violet-400/40 transition"
          >
            {!imgErrors["card1"] ? (
              <img
                src={`https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=${GITHUB_USERNAME}&theme=midnight`}
                alt="GitHub profile stats"
                onError={() => handleImgError("card1")}
                className="w-full max-w-md rounded-xl"
              />
            ) : (
              <div className="p-6 text-center">
                <Terminal className="w-8 h-8 text-violet-400 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white mb-1">GitHub Developer Profile</h3>
                <p className="text-xs text-gray-400 mb-3">Username: {GITHUB_USERNAME}</p>
                <div className="flex justify-center gap-2 text-xs">
                  <span className="px-2.5 py-1 bg-violet-500/20 text-violet-300 rounded-md">
                    {profileData.public_repos} Repositories
                  </span>
                </div>
              </div>
            )}
          </motion.div>

          {/* GitHub Summary Card 2 (Languages / Stats) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-sm hover:border-violet-400/40 transition"
          >
            {!imgErrors["card2"] ? (
              <img
                src={`https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=${GITHUB_USERNAME}&theme=midnight`}
                alt="GitHub Language Breakdown"
                onError={() => handleImgError("card2")}
                className="w-full max-w-md rounded-xl"
              />
            ) : (
              <div className="p-6 text-center">
                <Code className="w-8 h-8 text-pink-400 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white mb-2">Tech Stack Distribution</h3>
                <div className="flex flex-wrap justify-center gap-2 text-xs">
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded">Python</span>
                  <span className="px-2 py-1 bg-yellow-500/20 text-yellow-300 rounded">JavaScript</span>
                  <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded">Node.js</span>
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded">React</span>
                  <span className="px-2 py-1 bg-amber-500/20 text-amber-300 rounded">Java</span>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Contribution Activity Graph */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-sm hover:border-violet-400/40 transition"
        >
          {!imgErrors["activity"] ? (
            <img
              src={`https://github-readme-activity-graph.vercel.app/graph?username=${GITHUB_USERNAME}&theme=react-dark&bg_color=00000000&hide_border=true&color=a78bfa&line=a78bfa&point=ffffff`}
              alt="GitHub activity graph"
              onError={() => handleImgError("activity")}
              className="w-full"
            />
          ) : (
            <div className="p-6 text-center w-full">
              <p className="text-sm font-semibold text-violet-300 mb-2">GitHub Activity Stream</p>
              <p className="text-xs text-gray-400">Active open-source contributions synced with GitHub main branch.</p>
            </div>
          )}
        </motion.div>

        {/* LeetCode + GFG Problem Solving Row */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* LeetCode Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-sm hover:border-violet-400/40 transition"
          >
            {!imgErrors["leetcode"] ? (
              <img
                src={`https://leetcard.jacoblin.cool/${LEETCODE_USERNAME}?theme=dark&font=baloo2&ext=heatmap`}
                alt="LeetCode stats"
                onError={() => handleImgError("leetcode")}
                className="w-full max-w-md rounded-xl"
              />
            ) : (
              <div className="p-6 text-center">
                <Trophy className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                <h3 className="text-lg font-bold text-white mb-1">LeetCode Profile</h3>
                <p className="text-xs text-gray-400">Handle: {LEETCODE_USERNAME}</p>
              </div>
            )}
          </motion.div>

          {/* GFG Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center backdrop-blur-sm hover:border-violet-400/40 transition"
          >
            <GitPullRequest className="h-8 w-8 text-violet-400" />
            <p className="text-4xl font-extrabold text-white">400+</p>
            <p className="text-sm font-semibold text-gray-300">GeeksforGeeks Problems Solved</p>
            <p className="text-xs text-gray-400">Data Structures & Core Algorithmic Problem Solving</p>
          </motion.div>
        </div>

        {/* GitHub Direct Link Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex justify-center mt-4"
        >
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-violet-500/40 bg-violet-500/10 px-8 py-3.5 text-sm font-semibold text-white hover:bg-violet-500/20 hover:border-violet-400 transition-all shadow-lg shadow-violet-500/10"
          >
            <FaGithub className="h-5 w-5 text-violet-300" />
            View Full GitHub Profile @{GITHUB_USERNAME}
          </a>
        </motion.div>

      </div>
    </section>
  );
}