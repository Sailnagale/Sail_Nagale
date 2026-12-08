"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/data/projects";
import {
  FaKey,
  FaFileUpload,
  FaRobot,
  FaChartBar,
  FaChartLine,
  FaChartArea,
  FaChartPie,
  FaServer,
  FaDatabase,
  FaCogs,
  FaCloudUploadAlt,
  FaCheckCircle,
  FaCopy,
  FaCheck,
  FaLayerGroup,
  FaTerminal,
  FaShieldAlt,
  FaBolt,
} from "react-icons/fa";

type FinRAGDetailsProps = {
  project: Project;
};

type ViewMode = "all" | "non-technical" | "technical";
type DiagramMode = "interactive" | "ascii";
type ChartType = "Bar" | "Line" | "Area" | "Pie";

const PREVIEW_DATA: Record<
  string,
  {
    score: number;
    verdict: string;
    metrics: { label: string; value: string; delta: string }[];
    bars: number[];
  }
> = {
  "Apple Inc. Q1 FY2026": {
    score: 88,
    verdict: "Strong Cash Flow & Services Momentum",
    metrics: [
      { label: "Revenue Growth", value: "+11.4%", delta: "YoY" },
      { label: "Gross Margin", value: "46.9%", delta: "+80 bps" },
      { label: "Risk Index", value: "Low-Med", delta: "Supply Chain" },
    ],
    bars: [62, 74, 68, 86, 94],
  },
  "Reliance Industries FY 2025-26": {
    score: 83,
    verdict: "Diversified Digital & Retail Expansion",
    metrics: [
      { label: "EBITDA Growth", value: "+14.2%", delta: "YoY" },
      { label: "Net Debt / EBITDA", value: "0.78x", delta: "Healthy" },
      { label: "Risk Index", value: "Moderate", delta: "CapEx Cycle" },
    ],
    bars: [54, 67, 76, 82, 89],
  },
};

const REVIEWER_COLORS: Record<
  string,
  { border: string; bg: string; text: string; glow: string; dot: string }
> = {
  emerald: {
    border: "border-emerald-500/40",
    bg: "bg-emerald-500/10",
    text: "text-emerald-300",
    glow: "shadow-[0_0_25px_rgba(16,185,129,0.2)]",
    dot: "bg-emerald-400",
  },
  amber: {
    border: "border-amber-500/40",
    bg: "bg-amber-500/10",
    text: "text-amber-300",
    glow: "shadow-[0_0_25px_rgba(245,158,11,0.2)]",
    dot: "bg-amber-400",
  },
  cyan: {
    border: "border-cyan-500/40",
    bg: "bg-cyan-500/10",
    text: "text-cyan-300",
    glow: "shadow-[0_0_25px_rgba(6,182,212,0.2)]",
    dot: "bg-cyan-400",
  },
  purple: {
    border: "border-purple-500/40",
    bg: "bg-purple-500/10",
    text: "text-purple-300",
    glow: "shadow-[0_0_25px_rgba(139,92,246,0.2)]",
    dot: "bg-purple-400",
  },
  rose: {
    border: "border-rose-500/40",
    bg: "bg-rose-500/10",
    text: "text-rose-300",
    glow: "shadow-[0_0_25px_rgba(244,63,94,0.2)]",
    dot: "bg-rose-400",
  },
};

const sectionReveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

const staggerGrid = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09 },
  },
};

const cardItem = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 110, damping: 16 },
  },
};

export default function FinRAGDetails({ project }: FinRAGDetailsProps) {
  const details = project.finragDetails;
  const [viewMode, setViewMode] = useState<ViewMode>("all");
  const [diagramMode, setDiagramMode] = useState<DiagramMode>("interactive");
  const [activeAgentIndex, setActiveAgentIndex] = useState(0);
  const [selectedReport, setSelectedReport] = useState<string>(
    details?.nonTechnical.preloadedReports[0] ?? "Apple Inc. Q1 FY2026"
  );
  const [chartType, setChartType] = useState<ChartType>("Bar");
  const [activeLayerId, setActiveLayerId] = useState<string>(
    details?.technical.layers[0]?.id ?? "frontend"
  );
  const [copiedAscii, setCopiedAscii] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(0);

  const activePreview =
    PREVIEW_DATA[selectedReport] ?? PREVIEW_DATA["Apple Inc. Q1 FY2026"];

  // Animate health score count-up whenever selected report changes
  useEffect(() => {
    const target = activePreview.score;
    const startValue = Math.max(0, target - 28);
    let frame = 0;
    const totalFrames = 24;
    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(startValue + (target - startValue) * eased));
      if (frame >= totalFrames) clearInterval(timer);
    }, 20);
    return () => clearInterval(timer);
  }, [activePreview.score]);

  if (!details) return null;

  const { nonTechnical, technical } = details;
  const activeLayer =
    technical.layers.find((l) => l.id === activeLayerId) ?? technical.layers[0];

  const handleCopyAscii = async () => {
    try {
      await navigator.clipboard.writeText(technical.asciiDiagram);
      setCopiedAscii(true);
      setTimeout(() => setCopiedAscii(false), 2000);
    } catch {
      // Clipboard might be unavailable in restricted contexts
    }
  };

  const stepIcons = [FaKey, FaFileUpload, FaRobot, FaChartBar];
  const layerIcons: Record<string, typeof FaServer> = {
    frontend: FaLayerGroup,
    backend: FaServer,
    rag: FaDatabase,
    agents: FaCogs,
    deployment: FaCloudUploadAlt,
  };

  return (
    <div className="space-y-14 mt-4">
      {/* Interactive Mode Switcher */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl glass-card border border-white/10"
      >
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-neon-cyan" />
          </span>
          <span className="text-sm text-gray-300 font-medium">
            Explore FinRAG Breakdown
          </span>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-black/60 border border-white/10 self-start sm:self-auto">
          {(
            [
              { id: "all", label: "All Sections" },
              { id: "non-technical", label: "Simple Overview" },
              { id: "technical", label: "Tech Architecture" },
            ] as { id: ViewMode; label: string }[]
          ).map((tab) => {
            const active = viewMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setViewMode(tab.id)}
                className={`relative px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  active ? "text-black" : "text-gray-400 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="finrag-view-pill"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-neon-cyan to-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.45)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Interactive Simulated Dashboard Preview */}
      <motion.section
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative rounded-2xl p-6 md:p-8 glass-card border border-cyan-500/20 overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-neon-cyan/10 blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-neon-purple/10 blur-[100px] pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 relative z-10">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neon-cyan mb-1">
              <FaBolt className="text-amber-400" /> Interactive Report Preview
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-white">
              Pre-Loaded Intelligence &amp; Health Score Demo
            </h3>
          </div>

          {/* Preloaded Report Pills */}
          <div className="flex flex-wrap gap-2">
            {nonTechnical.preloadedReports.map((report) => {
              const isSelected = selectedReport === report;
              return (
                <button
                  key={report}
                  type="button"
                  onClick={() => setSelectedReport(report)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-neon-cyan/20 border-neon-cyan text-neon-cyan shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                      : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/30"
                  }`}
                >
                  {report}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
          {/* Health Score Gauge */}
          <div className="lg:col-span-4 rounded-xl bg-black/50 border border-white/10 p-5 flex flex-col items-center justify-center text-center">
            <div className="relative w-32 h-32 mb-3">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="10"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="url(#finragScoreGrad)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={314}
                  initial={{ strokeDashoffset: 314 }}
                  animate={{
                    strokeDashoffset: 314 - (314 * activePreview.score) / 100,
                  }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient
                    id="finragScoreGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold text-white">
                  {animatedScore}
                </span>
                <span className="text-[11px] font-mono text-gray-400">
                  / 100
                </span>
              </div>
            </div>
            <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">
              Overall Health Score
            </p>
            <p className="text-sm font-semibold text-neon-cyan">
              {activePreview.verdict}
            </p>
          </div>

          {/* Interactive Chart Mode Switcher */}
          <div className="lg:col-span-8 rounded-xl bg-black/50 border border-white/10 p-5 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="grid grid-cols-3 gap-3 flex-1 min-w-[240px]">
                {activePreview.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5"
                  >
                    <div className="text-[11px] text-gray-400 truncate">
                      {m.label}
                    </div>
                    <div className="text-base font-bold text-white">
                      {m.value}
                    </div>
                    <div className="text-[10px] font-mono text-neon-cyan">
                      {m.delta}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
                {(
                  [
                    { type: "Bar", icon: FaChartBar },
                    { type: "Line", icon: FaChartLine },
                    { type: "Area", icon: FaChartArea },
                    { type: "Pie", icon: FaChartPie },
                  ] as { type: ChartType; icon: typeof FaChartBar }[]
                ).map(({ type, icon: Icon }) => {
                  const active = chartType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setChartType(type)}
                      title={`${type} View`}
                      className={`px-2.5 py-1.5 rounded-md text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                        active
                          ? "bg-neon-cyan text-black font-bold"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      <Icon size={12} />
                      <span className="hidden sm:inline">{type}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Animated Chart Visualization */}
            <div className="h-32 flex items-end justify-center px-2 pt-2">
              <AnimatePresence mode="wait">
                {chartType === "Bar" && (
                  <motion.div
                    key="bar"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full h-full flex items-end justify-around gap-3"
                  >
                    {activePreview.bars.map((val, idx) => (
                      <div
                        key={idx}
                        className="flex-1 flex flex-col items-center justify-end h-full gap-1.5"
                      >
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${val}%` }}
                          transition={{
                            duration: 0.6,
                            delay: idx * 0.08,
                            ease: "easeOut",
                          }}
                          className="w-full max-w-[44px] rounded-t-md bg-gradient-to-t from-neon-purple/70 to-neon-cyan shadow-[0_0_12px_rgba(6,182,212,0.3)]"
                        />
                        <span className="text-[10px] font-mono text-gray-500">
                          Q{idx + 1}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                )}

                {(chartType === "Line" || chartType === "Area") && (
                  <motion.svg
                    key={chartType}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    viewBox="0 0 300 100"
                    className="w-full h-full overflow-visible"
                  >
                    <defs>
                      <linearGradient
                        id="areaFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#06b6d4"
                          stopOpacity="0.45"
                        />
                        <stop
                          offset="100%"
                          stopColor="#8b5cf6"
                          stopOpacity="0.0"
                        />
                      </linearGradient>
                    </defs>
                    {chartType === "Area" && (
                      <motion.path
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        d={`M 10 95 ${activePreview.bars
                          .map((v, i) => `L ${10 + i * 70} ${95 - v * 0.85}`)
                          .join(" ")} L 290 95 Z`}
                        fill="url(#areaFill)"
                      />
                    )}
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, ease: "easeInOut" }}
                      d={`M ${activePreview.bars
                        .map((v, i) => `${10 + i * 70} ${95 - v * 0.85}`)
                        .join(" L ")}`}
                      fill="none"
                      stroke="#06b6d4"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {activePreview.bars.map((v, i) => (
                      <motion.circle
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 + i * 0.08 }}
                        cx={10 + i * 70}
                        cy={95 - v * 0.85}
                        r="4.5"
                        fill="#050505"
                        stroke="#8b5cf6"
                        strokeWidth="2.5"
                      />
                    ))}
                  </motion.svg>
                )}

                {chartType === "Pie" && (
                  <motion.div
                    key="pie"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    className="flex items-center gap-6 h-full"
                  >
                    <svg viewBox="0 0 100 100" className="w-24 h-24 -rotate-90">
                      <circle
                        cx="50"
                        cy="50"
                        r="34"
                        fill="none"
                        stroke="#06b6d4"
                        strokeWidth="18"
                        strokeDasharray="115 214"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="34"
                        fill="none"
                        stroke="#8b5cf6"
                        strokeWidth="18"
                        strokeDasharray="62 214"
                        strokeDashoffset="-115"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="34"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="18"
                        strokeDasharray="37 214"
                        strokeDashoffset="-177"
                      />
                    </svg>
                    <div className="space-y-1.5 text-xs">
                      <div className="flex items-center gap-2 text-gray-300">
                        <span className="w-2.5 h-2.5 rounded-full bg-neon-cyan" />
                        Core Revenue (54%)
                      </div>
                      <div className="flex items-center gap-2 text-gray-300">
                        <span className="w-2.5 h-2.5 rounded-full bg-neon-purple" />
                        Services &amp; Digital (29%)
                      </div>
                      <div className="flex items-center gap-2 text-gray-300">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                        Operating Cash Flow (17%)
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.section>

      {/* SECTION 1: NON-TECHNICAL OVERVIEW */}
      <AnimatePresence mode="wait">
        {(viewMode === "all" || viewMode === "non-technical") && (
          <motion.section
            key="non-technical-section"
            variants={sectionReveal}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -12 }}
            className="space-y-10"
          >
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <span className="px-3 py-1 rounded-full bg-neon-cyan/15 border border-neon-cyan/30 text-neon-cyan text-xs font-mono font-bold">
                01
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                Non-Technical Overview{" "}
                <span className="text-gray-400 font-normal text-lg">
                  (Simple English)
                </span>
              </h2>
            </div>

            {/* Intro & Problem Card */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl glass-card border border-white/10 hover:border-neon-cyan/40 transition-colors"
              >
                <div className="text-xs font-mono uppercase tracking-wider text-neon-cyan mb-2">
                  In Simple Words
                </div>
                <p className="text-gray-200 text-base md:text-lg leading-relaxed">
                  {nonTechnical.intro}
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl glass-card border border-purple-500/20 hover:border-neon-purple/50 transition-colors relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-neon-purple/10 blur-2xl pointer-events-none" />
                <div className="text-xs font-mono uppercase tracking-wider text-neon-purple mb-2">
                  {nonTechnical.problemTitle}
                </div>
                <p className="text-gray-300 text-base leading-relaxed">
                  {nonTechnical.problemDescription}
                </p>
              </motion.div>
            </div>

            {/* How It Works for a User (4 Steps) */}
            <div>
              <h3 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
                <FaShieldAlt className="text-neon-cyan" />
                How It Works for a User
              </h3>
              <motion.div
                variants={staggerGrid}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                {nonTechnical.userSteps.map((step, index) => {
                  const Icon = stepIcons[index] ?? FaCheckCircle;
                  return (
                    <motion.div
                      key={step.step}
                      variants={cardItem}
                      whileHover={{ y: -5, scale: 1.01 }}
                      className="p-6 rounded-2xl bg-[#0e0e14] border border-white/10 hover:border-neon-cyan/40 transition-all group relative overflow-hidden"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-11 h-11 rounded-xl bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center text-neon-cyan flex-shrink-0 group-hover:scale-110 transition-transform">
                          <Icon size={18} />
                        </div>
                        <div>
                          <div className="text-xs font-mono text-neon-cyan/80 mb-1">
                            STEP {step.step}
                          </div>
                          <h4 className="text-lg font-bold text-white mb-2">
                            {step.title}
                          </h4>
                          <p className="text-sm text-gray-300 leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>

            {/* 5-Angle AI Review Interactive Showcase */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <FaRobot className="text-neon-purple" />
                  5-Angle Concurrent AI Review
                </h3>
                <span className="text-xs text-gray-400">
                  Click any reviewer to inspect its focus
                </span>
              </div>

              <motion.div
                variants={staggerGrid}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
              >
                {nonTechnical.reviewers.map((reviewer, idx) => {
                  const palette =
                    REVIEWER_COLORS[reviewer.accent] ?? REVIEWER_COLORS.cyan;
                  const isActive = activeAgentIndex === idx;
                  return (
                    <motion.button
                      key={reviewer.name}
                      type="button"
                      variants={cardItem}
                      whileHover={{ y: -6 }}
                      onClick={() => setActiveAgentIndex(idx)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                        isActive
                          ? `${palette.bg} ${palette.border} ${palette.glow}`
                          : "bg-[#0e0e14] border-white/10 hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${palette.border} ${palette.text}`}
                        >
                          {reviewer.badge}
                        </span>
                        <span className="relative flex h-2 w-2">
                          {isActive && (
                            <span
                              className={`animate-ping absolute inline-flex h-full w-full rounded-full ${palette.dot} opacity-75`}
                            />
                          )}
                          <span
                            className={`relative inline-flex rounded-full h-2 w-2 ${palette.dot}`}
                          />
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white mb-1.5">
                        {reviewer.name}
                      </h4>
                      <p className="text-xs text-gray-300 leading-relaxed">
                        {reviewer.focus}
                      </p>
                    </motion.button>
                  );
                })}
              </motion.div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* SECTION 2: TECHNICAL ARCHITECTURE */}
      <AnimatePresence mode="wait">
        {(viewMode === "all" || viewMode === "technical") && (
          <motion.section
            key="technical-section"
            variants={sectionReveal}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -12 }}
            className="space-y-10"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-neon-purple/15 border border-neon-purple/30 text-purple-300 text-xs font-mono font-bold">
                  02
                </span>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white">
                    Technical Architecture
                  </h2>
                  <p className="text-sm text-gray-400 mt-0.5">
                    {technical.intro}
                  </p>
                </div>
              </div>

              {/* Diagram View Toggle */}
              <div className="inline-flex p-1 rounded-xl bg-black/60 border border-white/10 self-start">
                {(
                  [
                    { id: "interactive", label: "Animated Flow" },
                    { id: "ascii", label: "ASCII Blueprint" },
                  ] as { id: DiagramMode; label: string }[]
                ).map((mode) => {
                  const active = diagramMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setDiagramMode(mode.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? "bg-neon-purple text-white shadow-[0_0_15px_rgba(139,92,246,0.45)]"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Architecture Diagram Container */}
            <AnimatePresence mode="wait">
              {diagramMode === "interactive" ? (
                <motion.div
                  key="interactive-diagram"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="p-6 md:p-8 rounded-2xl bg-[#09090f] border border-white/10 space-y-4"
                >
                  {/* Node 1: Frontend */}
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    onClick={() => setActiveLayerId("frontend")}
                    className="p-5 rounded-xl bg-gradient-to-r from-cyan-950/50 via-[#0d111a] to-cyan-950/30 border border-cyan-500/40 cursor-pointer shadow-[0_0_25px_rgba(6,182,212,0.12)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-sm md:text-base font-bold text-neon-cyan">
                        Frontend (React 19 + Vite)
                      </span>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                        Browser Layer
                      </span>
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs text-gray-300">
                      <li className="flex items-start gap-2">
                        <span className="text-neon-cyan mt-0.5">▸</span>
                        Light/Dark UI, Recharts Visualizations, BYOK Key Storage
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-neon-cyan mt-0.5">▸</span>
                        Browser PDF Parser (pdfjs-dist) for files &gt; 3.5 MB
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-neon-cyan mt-0.5">▸</span>
                        IndexedDB + localStorage cache for reports &amp; document chunks
                      </li>
                    </ul>
                  </motion.div>

                  {/* Animated Signal Flow 1 */}
                  <div className="flex flex-col items-center py-1">
                    <div className="relative h-10 w-[2px] bg-gradient-to-b from-cyan-400/70 to-purple-400/70 overflow-hidden">
                      <motion.div
                        animate={{ y: [-12, 42] }}
                        transition={{
                          duration: 1.4,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="w-2 h-3 -ml-[3px] rounded-full bg-white shadow-[0_0_10px_#06b6d4]"
                      />
                    </div>
                    <div className="px-3 py-1 rounded-full bg-black/80 border border-white/15 text-[11px] font-mono text-cyan-300 text-center">
                      HTTPS + X-Gemini-Api-Key / X-Groq-Api-Key + SSE Stream
                    </div>
                    <div className="relative h-6 w-[2px] bg-purple-400/70 overflow-hidden">
                      <motion.div
                        animate={{ y: [-10, 28] }}
                        transition={{
                          duration: 1.4,
                          repeat: Infinity,
                          ease: "linear",
                          delay: 0.4,
                        }}
                        className="w-2 h-3 -ml-[3px] rounded-full bg-neon-cyan"
                      />
                    </div>
                  </div>

                  {/* Node 2: Backend API */}
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    onClick={() => setActiveLayerId("backend")}
                    className="p-5 rounded-xl bg-gradient-to-r from-purple-950/50 via-[#100d1b] to-purple-950/30 border border-purple-500/40 cursor-pointer shadow-[0_0_25px_rgba(139,92,246,0.14)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-sm md:text-base font-bold text-purple-300">
                        Backend API (FastAPI - server.py)
                      </span>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30">
                        Python 3.12 Serverless
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-gray-300">
                      <div className="flex items-start gap-2">
                        <span className="text-purple-400 mt-0.5">▸</span>
                        Request-scoped API key ContextVars + ThreadPoolExecutor
                      </div>
                      <div className="flex items-start gap-2 font-mono text-[11px] text-cyan-300">
                        /api/upload • /api/ingest-pages • /api/analyze/stream •
                        /api/chat
                      </div>
                    </div>
                  </motion.div>

                  {/* Animated Branching Connectors */}
                  <div className="grid grid-cols-2 gap-6 px-8 md:px-24">
                    {[0, 1].map((branch) => (
                      <div key={branch} className="flex justify-center">
                        <div className="relative h-8 w-[2px] bg-gradient-to-b from-purple-400/70 to-emerald-400/70 overflow-hidden">
                          <motion.div
                            animate={{ y: [-10, 34] }}
                            transition={{
                              duration: 1.2,
                              repeat: Infinity,
                              ease: "linear",
                              delay: branch * 0.3,
                            }}
                            className="w-2 h-3 -ml-[3px] rounded-full bg-white"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Dual Engine Layer */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {/* Engine A: Ingestion & Retrieval */}
                    <motion.div
                      whileHover={{ y: -3 }}
                      onClick={() => setActiveLayerId("rag")}
                      className="p-5 rounded-xl bg-[#0c1414] border border-emerald-500/35 cursor-pointer hover:border-emerald-400 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-bold text-emerald-300">
                          Ingestion &amp; Retrieval Engine
                        </h4>
                        <span className="text-[10px] font-mono text-emerald-400/80">
                          RAG Pipeline
                        </span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-gray-300">
                        <li>▸ PyMuPDF / Selectolax parsing</li>
                        <li>▸ 500-word overlapping chunks (50-word overlap)</li>
                        <li>
                          ▸{" "}
                          <code className="text-emerald-300">
                            vector_store.py
                          </code>{" "}
                          (/tmp + bundled{" "}
                          <code className="text-emerald-300">
                            seed_data/*.json.gz
                          </code>
                          )
                        </li>
                        <li>▸ Cosine similarity + pure-Python BM25 reranker</li>
                      </ul>
                    </motion.div>

                    {/* Engine B: Multi-Agent Orchestrator */}
                    <motion.div
                      whileHover={{ y: -3 }}
                      onClick={() => setActiveLayerId("agents")}
                      className="p-5 rounded-xl bg-[#140e1a] border border-pink-500/35 cursor-pointer hover:border-pink-400 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-bold text-pink-300">
                          Multi-Agent Orchestrator
                        </h4>
                        <span className="text-[10px] font-mono text-pink-400/80">
                          Concurrent Swarm
                        </span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-gray-300">
                        <li>
                          ▸ 5 parallel agents (
                          <code className="text-pink-300">agents.py</code>)
                        </li>
                        <li>▸ Pydantic schema validation</li>
                        <li>
                          ▸ Overall synthesis &amp; deterministic chart builder
                        </li>
                        <li>▸ Gemini / Groq / local Ollama providers</li>
                      </ul>
                    </motion.div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="ascii-diagram"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="relative rounded-2xl bg-[#09090f] border border-white/10 p-5 overflow-x-auto"
                >
                  <button
                    type="button"
                    onClick={handleCopyAscii}
                    className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 transition-colors cursor-pointer"
                  >
                    {copiedAscii ? (
                      <>
                        <FaCheck className="text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <FaCopy />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <pre className="text-xs sm:text-sm font-mono text-cyan-300 leading-relaxed whitespace-pre">
                    {technical.asciiDiagram}
                  </pre>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Core Technical Layers Interactive Tabs */}
            <div className="space-y-5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <FaTerminal className="text-neon-cyan" />
                Core Technical Layers
              </h3>

              {/* Layer Pills */}
              <div className="flex flex-wrap gap-2">
                {technical.layers.map((layer) => {
                  const Icon = layerIcons[layer.id] ?? FaCogs;
                  const active = activeLayer?.id === layer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayerId(layer.id)}
                      className={`relative inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                        active
                          ? "border-neon-cyan bg-neon-cyan/15 text-neon-cyan shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                          : "border-white/10 bg-[#0e0e14] text-gray-400 hover:text-white hover:border-white/25"
                      }`}
                    >
                      <Icon size={14} />
                      <span>{layer.title}</span>
                      <span className="hidden md:inline text-[11px] font-mono opacity-70">
                        ({layer.files})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Layer Detail Card */}
              <AnimatePresence mode="wait">
                {activeLayer && (
                  <motion.div
                    key={activeLayer.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="p-6 rounded-2xl glass-card border border-white/15 space-y-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
                      <div>
                        <h4 className="text-xl font-bold text-white">
                          {activeLayer.title}
                        </h4>
                        <p className="text-sm text-gray-300 mt-1">
                          {activeLayer.summary}
                        </p>
                      </div>
                      <code className="px-3 py-1.5 rounded-lg bg-black/60 border border-cyan-500/30 text-xs font-mono text-neon-cyan self-start">
                        {activeLayer.files}
                      </code>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeLayer.highlights.map((item) => (
                        <div
                          key={item.label}
                          className="p-4 rounded-xl bg-black/40 border border-white/10 hover:border-neon-purple/40 transition-colors"
                        >
                          <div className="text-sm font-bold text-neon-cyan mb-1.5">
                            {item.label}
                          </div>
                          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
