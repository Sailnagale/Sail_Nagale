"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  FaTimes,
  FaPaperPlane,
  FaRedo,
  FaEnvelope,
  FaVolumeUp,
  FaVolumeMute,
} from "react-icons/fa";
import { socialLinks } from "@/data/socialLinks";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
}

const MAX_QUESTIONS = 5;

const QUICK_PROMPTS = [
  "Tell me about Sail's Multi-Agent Stock project! 📈",
  "Tell me about Sail's Patent 📜",
  "What other projects has Sail built? 🚀",
  "What is his tech stack? 💻",
  "Where did Sail intern? 🏢",
  "How can I contact Sail? 📬",
];

/**
 * Authentic Web Audio API Cat Meow Synthesizer
 * Uses dual-harmonic FM / pitch-envelope modulation + bandpass formant filtering.
 * Works 100% offline, zero latency, no external audio files required.
 */
function playCatMeow(pitchMultiplier: number = 1.0) {
  if (typeof window === "undefined") return;
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const now = ctx.currentTime;

    // Dual oscillators for rich organic feline vocal cords
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const subOsc = ctx.createOscillator();

    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    // Formant filter (feline vocal tract: 'm' -> 'ee' -> 'oww')
    filter.type = "bandpass";
    filter.Q.value = 3.6;
    filter.frequency.setValueAtTime(650, now);
    filter.frequency.exponentialRampToValueAtTime(1750, now + 0.16);
    filter.frequency.exponentialRampToValueAtTime(520, now + 0.44);

    osc1.type = "sawtooth";
    osc2.type = "triangle";
    subOsc.type = "sine";

    const basePitch = 430 * pitchMultiplier;
    const peakPitch = 860 * pitchMultiplier;
    const endPitch = 380 * pitchMultiplier;

    // Pitch contour for expressive 'm-ee-ow'
    osc1.frequency.setValueAtTime(basePitch, now);
    osc1.frequency.exponentialRampToValueAtTime(peakPitch, now + 0.14);
    osc1.frequency.exponentialRampToValueAtTime(endPitch, now + 0.42);

    osc2.frequency.setValueAtTime(basePitch * 1.01, now);
    osc2.frequency.exponentialRampToValueAtTime(peakPitch * 1.015, now + 0.14);
    osc2.frequency.exponentialRampToValueAtTime(endPitch * 1.01, now + 0.42);

    subOsc.frequency.setValueAtTime(basePitch * 0.5, now);
    subOsc.frequency.exponentialRampToValueAtTime(peakPitch * 0.5, now + 0.14);
    subOsc.frequency.exponentialRampToValueAtTime(endPitch * 0.5, now + 0.42);

    // Dynamic volume envelope
    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.linearRampToValueAtTime(0.25, now + 0.06);
    gainNode.gain.exponentialRampToValueAtTime(0.18, now + 0.28);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);

    osc1.connect(filter);
    osc2.connect(filter);
    subOsc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    subOsc.start(now);

    osc1.stop(now + 0.48);
    osc2.stop(now + 0.48);
    subOsc.stop(now + 0.48);
  } catch {
    // Graceful fallback if audio is blocked
  }
}

/**
 * Complete Full-Body Animated Cat SVG Character
 * Includes: Head, Body, Mustache (whiskers), Hands (paws), and curled Tail with animations.
 */
function CompleteCatCharacter({
  className = "w-20 h-20",
  isHappy = false,
}: {
  className?: string;
  isHappy?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} overflow-visible`}
    >
      <defs>
        {/* Gradients */}
        <linearGradient id="catFurGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#164e63" />
          <stop offset="50%" stopColor="#0e3a45" />
          <stop offset="100%" stopColor="#082f3a" />
        </linearGradient>

        <linearGradient id="catChestGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.4" />
        </linearGradient>

        <linearGradient id="catEyeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>

      {/* 1. TAIL (Animated swaying in background) */}
      <g className="anim-cat-tail">
        <path
          d="M32 94 C15 98, 8 82, 12 70 C14 62, 22 60, 24 66 C26 72, 22 84, 34 88"
          stroke="#06b6d4"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M32 94 C15 98, 8 82, 12 70 C14 62, 22 60, 24 66 C26 72, 22 84, 34 88"
          stroke="#164e63"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* 2. BODY (Rounded torso sitting comfortably) */}
      <ellipse cx="60" cy="85" rx="28" ry="24" fill="url(#catFurGrad)" stroke="#06b6d4" strokeWidth="1.8" />
      {/* Fluffy Chest / Belly Patch */}
      <path
        d="M52 68 C52 68, 60 72, 68 68 C74 76, 73 95, 60 98 C47 95, 46 76, 52 68 Z"
        fill="url(#catChestGrad)"
      />

      {/* 3. HEAD WITH EARS */}
      <g className="anim-cat-idle">
        {/* Left Ear */}
        <g className="anim-cat-ear-left">
          <polygon points="34,44 40,16 56,36" fill="#164e63" stroke="#06b6d4" strokeWidth="1.8" />
          <polygon points="38,40 42,22 52,35" fill="#f472b6" />
        </g>

        {/* Right Ear */}
        <g className="anim-cat-ear-right">
          <polygon points="86,44 80,16 64,36" fill="#164e63" stroke="#06b6d4" strokeWidth="1.8" />
          <polygon points="82,40 78,22 68,35" fill="#f472b6" />
        </g>

        {/* Head Main Shape */}
        <circle cx="60" cy="48" r="26" fill="url(#catFurGrad)" stroke="#06b6d4" strokeWidth="2" />

        {/* Cheek Fur Fluffs */}
        <polygon points="33,52 26,56 34,60" fill="#164e63" />
        <polygon points="87,52 94,56 86,60" fill="#164e63" />

        {/* Eyes (With Blinking Animation) */}
        <g className="anim-cat-blink">
          {/* Left Eye */}
          <ellipse cx="48" cy="46" rx="5.5" ry="7" fill="url(#catEyeGrad)" />
          <ellipse cx="49" cy="46" rx="3" ry="5.5" fill="#082f49" />
          <circle cx="47" cy="43" r="2" fill="#ffffff" />
          <circle cx="50" cy="48" r="1" fill="#ffffff" />

          {/* Right Eye */}
          <ellipse cx="72" cy="46" rx="5.5" ry="7" fill="url(#catEyeGrad)" />
          <ellipse cx="71" cy="46" rx="3" ry="5.5" fill="#082f49" />
          <circle cx="71" cy="43" r="2" fill="#ffffff" />
          <circle cx="74" cy="48" r="1" fill="#ffffff" />
        </g>

        {/* Nose */}
        <polygon points="60,54 56,51 64,51" fill="#f472b6" />

        {/* Cat Smiling Mouth ('w' shape) */}
        <path
          d="M60 54 C58 59, 53 59, 50 56 M60 54 C62 59, 67 59, 70 56"
          stroke="#a5f3fc"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />

        {/* 4. MUSTACHE / WHISKERS (Left and Right) */}
        {/* Left Whiskers */}
        <g className="anim-cat-whisker-left">
          <line x1="42" y1="51" x2="16" y2="47" stroke="#22d3ee" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="41" y1="55" x2="14" y2="55" stroke="#a5f3fc" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="42" y1="59" x2="17" y2="63" stroke="#22d3ee" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        {/* Right Whiskers */}
        <g className="anim-cat-whisker-right">
          <line x1="78" y1="51" x2="104" y2="47" stroke="#22d3ee" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="79" y1="55" x2="106" y2="55" stroke="#a5f3fc" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="78" y1="59" x2="103" y2="63" stroke="#22d3ee" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </g>

      {/* 5. HANDS / PAWS */}
      {/* Left Front Paw (Resting on lap/edge) */}
      <g>
        <ellipse cx="46" cy="98" rx="8" ry="6" fill="#164e63" stroke="#06b6d4" strokeWidth="1.5" />
        <circle cx="43" cy="99" r="1.5" fill="#f472b6" />
        <circle cx="46" cy="98" r="1.5" fill="#f472b6" />
        <circle cx="49" cy="99" r="1.5" fill="#f472b6" />
      </g>

      {/* Right Front Paw (Animated Waving Paw!) */}
      <g className={isHappy ? "anim-cat-paw" : "anim-cat-paw"}>
        <path
          d="M74 86 C82 82, 92 78, 93 70 C94 64, 86 64, 82 72 L72 84 Z"
          fill="#164e63"
          stroke="#06b6d4"
          strokeWidth="1.5"
        />
        {/* Paw tip with pink toe pads */}
        <ellipse cx="91" cy="69" rx="6.5" ry="6" fill="#164e63" stroke="#06b6d4" strokeWidth="1.5" />
        <ellipse cx="91" cy="70" rx="3.5" ry="3" fill="#f472b6" />
        <circle cx="87" cy="66" r="1.5" fill="#f472b6" />
        <circle cx="91" cy="64" r="1.5" fill="#f472b6" />
        <circle cx="95" cy="66" r="1.5" fill="#f472b6" />
      </g>
    </svg>
  );
}

// Knowledge base processor for Sail Nagale's portfolio
function generateCatResponse(rawQuestion: string, remainingQuestions: number): string {
  const q = rawQuestion.toLowerCase().trim();

  // Greetings
  if (
    q.includes("hi") ||
    q.includes("hello") ||
    q.includes("hey") ||
    q.includes("who are you") ||
    q.includes("introduce")
  ) {
    return (
      "Purr! 🐾 Hello! I'm Neko, Sail Nagale's companion! I know all about Sail's AI/ML projects, his multi-agent stock market pipeline at Herb Magic, his Indian patent, tech skills, and internships. " +
      (remainingQuestions > 0
        ? `You have ${remainingQuestions} question${remainingQuestions > 1 ? "s" : ""} left this session. What would you like to explore?`
        : "You've used all 5 questions for this session!")
    );
  }

  // FinRAG — Financial Report Intelligence
  if (
    q.includes("finrag") ||
    q.includes("financial report") ||
    q.includes("10-k") ||
    q.includes("10-q") ||
    q.includes("rag")
  ) {
    return (
      "Meow! 📊 **FinRAG — Financial Report Intelligence** is Sail's full-stack React 19 + FastAPI multi-agent RAG platform!\n\n" +
      "• **Simple Overview**: Reads 50–300+ page Annual Reports, 10-K, and 10-Q PDFs and produces source-grounded insights, a /100 health score, interactive Recharts views, and Q&A in seconds.\n" +
      "• **5 Parallel Agents**: Growth & Strengths, Risks & Challenges, Objective Summary, Financial Metrics, and Risk Assessment streamed via SSE.\n" +
      "• **Architecture**: BYOK Gemini/Groq headers, browser `pdfjs-dist` extraction (>3.5 MB), IndexedDB cache, 500-word overlapping chunks, Cosine + BM25 reranking.\n" +
      "• **Live**: finrag-intelligence.vercel.app"
    );
  }

  // Multi-Agent Pipeline for Stock Market Analysis (Herb Magic)
  if (
    q.includes("multi agent") ||
    q.includes("multi-agent") ||
    q.includes("stock") ||
    q.includes("market analysis") ||
    q.includes("stock market") ||
    q.includes("crewai") ||
    q.includes("langchain")
  ) {
    return (
      "Meow! 📈 That is Sail's flagship project at **Herb Magic**!\n\n" +
      "**Project**: Multi Agent Pipeline for Stock Market Analysis\n" +
      "• **Architecture**: An autonomous multi-agent pipeline using **Python, LangChain, CrewAI, FastAPI, WebSockets & Pandas**.\n" +
      "• **How it works**: Specialized collaborating AI agents (Technical Analyst, Fundamental Evaluator, News Sentiment Agent, and Risk Officer) coordinate to ingest live equity feeds, synthesize momentum signals, evaluate macroeconomic sentiment, and generate institutional-grade trade theses and risk reports!\n" +
      "• **Impact**: Automates hours of complex equity research into real-time collaborative AI insights!"
    );
  }

  // Patent
  if (q.includes("patent") || q.includes("government") || q.includes("award") || q.includes("quality assessment")) {
    return (
      "Meow! 📜 That's one of Sail's biggest milestones! Sail secured an official **Government of India Patent** for an AI-powered agricultural quality assessment system.\n\n" +
      "It leverages computer vision to automatically detect and classify microscopic crop defects (like seed damage and fungal spots), replacing slow manual inspections with real-time automated intelligence!"
    );
  }

  // Internships & Work Experience
  if (
    q.includes("intern") ||
    q.includes("experience") ||
    q.includes("work") ||
    q.includes("company") ||
    q.includes("herb") ||
    q.includes("agharkar") ||
    q.includes("ari")
  ) {
    return (
      "Paw-some question! 🏢 Sail has worked with two prestigious organizations:\n\n" +
      "1. **Herb Magic**:\n" +
      "   • *Multi Agent Pipeline for Stock Market Analysis* (CrewAI, LangChain, FastAPI for collaborative market intelligence).\n" +
      "   • *Live Quant Trading Platform* (Real-time WebSockets, TradingView charting & ML strategy backtesting).\n\n" +
      "2. **Agharkar Research Institute (ARI)**:\n" +
      "   • Engineered computer vision systems including 97% accurate YOLOv8 Soybean Seed damage detection, Leaf Miner damage analysis, and automated legume root nodule measurement."
    );
  }

  // Projects
  if (
    q.includes("project") ||
    q.includes("built") ||
    q.includes("portfolio") ||
    q.includes("quant") ||
    q.includes("soybean") ||
    q.includes("hackathon")
  ) {
    return (
      "Purr! 🚀 Sail has built several impactful real-world systems:\n\n" +
      "• **Multi Agent Pipeline for Stock Market Analysis** (Herb Magic): CrewAI & LangChain multi-agent equity research.\n" +
      "• **Live Quant Trading Platform** (Herb Magic): Real-time market analytics, WebSockets & ML backtesting.\n" +
      "• **Soybean Seed Damage Detection** (ARI): YOLOv8 & PyTorch system with 97% accuracy.\n" +
      "• **AgriAI Hackathon Portal**: Full-stack Next.js/React & Node.js platform with team formation and JWT auth.\n" +
      "• **Leaf Miner & Legume Root Nodule Analyzers**: Image processing pipelines with reference-object calibration.\n\n" +
      "You can explore all of them on the Projects page!"
    );
  }

  // Tech Stack & Skills
  if (
    q.includes("skill") ||
    q.includes("tech") ||
    q.includes("stack") ||
    q.includes("python") ||
    q.includes("pytorch") ||
    q.includes("yolo") ||
    q.includes("react") ||
    q.includes("language") ||
    q.includes("framework")
  ) {
    return (
      "Meow-gical technical arsenal! 💻 Here is what Sail specializes in:\n\n" +
      "• **AI & Multi-Agent**: LangChain, CrewAI, PyTorch, TensorFlow, YOLOv8, CNNs, GANs, Scikit-learn, XGBoost.\n" +
      "• **Computer Vision**: OpenCV, Scikit-image, Pillow, Object Detection & Image Segmentation.\n" +
      "• **Full-Stack & Backend**: Next.js, React, Node.js, Express, FastAPI, Flask, Tailwind CSS, WebSockets.\n" +
      "• **Databases & DevOps**: MongoDB, Docker, Git, Linux, Postman, Vercel."
    );
  }

  // Education / College / CGPA / Bio
  if (
    q.includes("education") ||
    q.includes("college") ||
    q.includes("vit") ||
    q.includes("cgpa") ||
    q.includes("degree") ||
    q.includes("who is sail") ||
    q.includes("study") ||
    q.includes("background")
  ) {
    return (
      "Purr! 🎓 Sail Nagale is a Data Science undergraduate at Vishwakarma Institute of Technology (VIT Pune). " +
      "He maintains an impressive **9.32 CGPA** and combines rigorous mathematical foundations with practical deep learning and multi-agent AI systems!"
    );
  }

  // Contact / Hire / Email / Phone
  if (
    q.includes("contact") ||
    q.includes("hire") ||
    q.includes("email") ||
    q.includes("phone") ||
    q.includes("call") ||
    q.includes("reach") ||
    q.includes("github") ||
    q.includes("linkedin")
  ) {
    return (
      "Meow! 📬 Sail is actively open to opportunities! You can reach him here:\n\n" +
      `• Phone: ${socialLinks.phone}\n` +
      `• Academic Email: ${socialLinks.emailAcademic}\n` +
      `• Personal Email: ${socialLinks.emailPersonal}\n` +
      `• GitHub: github.com/Sailnagale\n` +
      `• LinkedIn: linkedin.com/in/sail-nagale-4891a5321/\n\n` +
      "Or visit the Contact page on this site to drop him a message!"
    );
  }

  // Praise or fun
  if (
    q.includes("cat") ||
    q.includes("cute") ||
    q.includes("meow") ||
    q.includes("good boy") ||
    q.includes("pet") ||
    q.includes("neko")
  ) {
    return "*purrrrrs happily and waves paw* 🐾 Meow! Thank you so much! Sail built me with head, body, mustache, and hands to be your personal portfolio guide. What else can I fetch for you about his work?";
  }

  // Default fallback
  return (
    "Meow! 🐾 Sail is a Data Science engineer with a 9.32 CGPA at VIT Pune, a Government of India Patent, and projects like his **Multi-Agent Stock Market Analysis Pipeline** at Herb Magic and **YOLOv8 Computer Vision Systems** at ARI. " +
    "Feel free to ask me about his **Projects**, **Patent**, **Skills**, **Internships**, or **Contact info**!"
  );
}

export default function CatChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasPrompted, setHasPrompted] = useState(false);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [questionsRemaining, setQuestionsRemaining] = useState(MAX_QUESTIONS);
  const [messages, setMessages] = useState<Message[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load session history and question count on mount
  useEffect(() => {
    try {
      const savedCount = sessionStorage.getItem("sail_cat_chat_remaining");
      const savedMessages = sessionStorage.getItem("sail_cat_chat_history");

      if (savedCount !== null) {
        setQuestionsRemaining(parseInt(savedCount, 10));
      } else {
        setQuestionsRemaining(MAX_QUESTIONS);
      }

      if (savedMessages) {
        setMessages(JSON.parse(savedMessages));
      } else {
        // Initial greeting
        const initialGreeting: Message = {
          id: "msg-welcome",
          sender: "bot",
          text: `Meow! 🐾 I'm Neko, Sail's animated cat assistant! Ask me anything about Sail's multi-agent stock market pipeline, patent, computer vision projects, skills, or contact info! (You have ${MAX_QUESTIONS} questions this session)`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages([initialGreeting]);
      }
    } catch {
      // Fallback
    }

    const timer = setTimeout(() => {
      setHasPrompted(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  // Save session when messages or remaining changes
  useEffect(() => {
    try {
      if (messages.length > 0) {
        sessionStorage.setItem("sail_cat_chat_history", JSON.stringify(messages));
      }
      sessionStorage.setItem("sail_cat_chat_remaining", String(questionsRemaining));
    } catch {
      // Ignore
    }
  }, [messages, questionsRemaining]);

  // Scroll to bottom on new message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && questionsRemaining > 0) {
      setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [isOpen, questionsRemaining]);

  const triggerMeow = () => {
    if (soundEnabled) {
      playCatMeow();
    }
  };

  const handleToggleOpen = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState) {
      triggerMeow();
    }
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isTyping) return;

    if (questionsRemaining <= 0) {
      return;
    }

    triggerMeow();

    const nextRemaining = questionsRemaining - 1;
    setQuestionsRemaining(nextRemaining);

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsTyping(true);

    // Natural typing delay
    setTimeout(() => {
      let botResponse = generateCatResponse(text, nextRemaining);

      if (nextRemaining === 0) {
        botResponse +=
          "\n\n🐾 *Purr... That was your 5th question for this session!* If you'd like to continue discussing opportunities, please reach out to Sail directly via email or the Contact page, or click Reset Session below to start over!";
      }

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
      triggerMeow();
    }, 650);
  };

  const handleResetSession = () => {
    setQuestionsRemaining(MAX_QUESTIONS);
    triggerMeow();
    const resetGreeting: Message = {
      id: `welcome-${Date.now()}`,
      sender: "bot",
      text: `Purr! 🐾 Session refreshed! You have ${MAX_QUESTIONS} fresh questions. What would you like to know about Sail Nagale?`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages([resetGreeting]);
    sessionStorage.removeItem("sail_cat_chat_remaining");
    sessionStorage.removeItem("sail_cat_chat_history");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Floating Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="w-[94vw] sm:w-[420px] h-[580px] max-h-[84vh] rounded-3xl bg-[#0a0d16]/95 border border-neon-cyan/40 backdrop-blur-2xl shadow-[0_12px_45px_rgba(0,0,0,0.85),0_0_35px_rgba(6,182,212,0.22)] flex flex-col overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-cyan-950/80 via-purple-950/50 to-black/90 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Cat Avatar in Header */}
                <div
                  onClick={triggerMeow}
                  title="Click for Meow!"
                  className="relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-purple-500/30 border border-neon-cyan/50 flex items-center justify-center shadow-inner cursor-pointer hover:scale-105 transition-transform"
                >
                  <CompleteCatCharacter className="w-11 h-11" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-[#0a0d16] rounded-full" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-white text-base">Sail&apos;s Cat AI</h3>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      Neko
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-cyan-200/80 font-mono">
                      🐾 {questionsRemaining} / {MAX_QUESTIONS} questions left
                    </span>
                  </div>
                </div>
              </div>

              {/* Header Actions */}
              <div className="flex items-center gap-1">
                {/* Meow Sound Toggle & Trigger */}
                <button
                  onClick={() => {
                    playCatMeow();
                    setSoundEnabled(!soundEnabled);
                  }}
                  title={soundEnabled ? "Sound enabled (Click to meow / toggle)" : "Sound muted"}
                  className={`p-2 rounded-xl transition-colors cursor-pointer ${
                    soundEnabled ? "text-neon-cyan hover:bg-neon-cyan/10" : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  {soundEnabled ? <FaVolumeUp size={14} /> : <FaVolumeMute size={14} />}
                </button>

                <button
                  onClick={handleResetSession}
                  title="Reset 5 Questions Session"
                  className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <FaRedo size={13} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="Close Assistant"
                  className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <FaTimes size={15} />
                </button>
              </div>
            </div>

            {/* Questions Progress Bar */}
            <div className="w-full bg-white/5 h-1">
              <div
                className="h-full bg-gradient-to-r from-neon-cyan via-teal-400 to-neon-purple transition-all duration-300"
                style={{ width: `${(questionsRemaining / MAX_QUESTIONS) * 100}%` }}
              />
            </div>

            {/* Chat Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-sm hide-scrollbar">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-cyan-600 to-cyan-500 text-white rounded-tr-xs shadow-[0_2px_12px_rgba(6,182,212,0.3)]"
                        : "bg-white/5 border border-white/10 text-gray-200 rounded-tl-xs backdrop-blur-md shadow-md whitespace-pre-line"
                    }`}
                  >
                    <p className="leading-relaxed font-light">{msg.text}</p>
                    <div
                      className={`text-[10px] mt-1 font-mono ${
                        msg.sender === "user" ? "text-cyan-100/70 text-right" : "text-gray-400 text-left"
                      }`}
                    >
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-xs p-3 text-cyan-300 flex items-center gap-2">
                    <span className="text-xs font-mono">Neko is purring & typing</span>
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-bounce" style={{ animationDelay: "300ms" }} />
                    </span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick prompt chips (shown when user still has questions) */}
            {questionsRemaining > 0 && messages.length <= 4 && (
              <div className="px-4 py-2 border-t border-white/5 bg-black/40">
                <div className="text-[11px] text-gray-400 font-mono mb-1.5 flex items-center justify-between">
                  <span>Quick Questions:</span>
                  <button
                    type="button"
                    onClick={triggerMeow}
                    className="text-[10px] text-cyan-400 hover:text-cyan-200 cursor-pointer"
                  >
                    🐾 Play Meow
                  </button>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
                  {QUICK_PROMPTS.map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(prompt)}
                      className="shrink-0 text-xs px-2.5 py-1 rounded-full bg-white/5 hover:bg-neon-cyan/20 border border-white/10 hover:border-neon-cyan/40 text-gray-300 hover:text-cyan-200 transition-all cursor-pointer whitespace-nowrap"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Limit reached view */}
            {questionsRemaining === 0 && (
              <div className="px-4 py-3 bg-neon-purple/10 border-t border-neon-purple/20 flex flex-col gap-2">
                <p className="text-xs text-purple-200">
                  🐾 You&apos;ve used all 5 questions for this session. Connect directly with Sail!
                </p>
                <div className="flex items-center gap-2">
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 py-1.5 text-center rounded-xl bg-neon-cyan/20 border border-neon-cyan/40 text-cyan-200 text-xs font-medium hover:bg-neon-cyan/30 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <FaEnvelope size={11} /> Contact Sail
                  </Link>
                  <button
                    onClick={handleResetSession}
                    className="py-1.5 px-3 rounded-xl bg-white/10 text-gray-200 text-xs hover:bg-white/20 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <FaRedo size={11} /> Reset
                  </button>
                </div>
              </div>
            )}

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 bg-black/70 border-t border-white/10 flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                disabled={questionsRemaining <= 0 || isTyping}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder={
                  questionsRemaining > 0
                    ? `Ask Neko about Sail (${questionsRemaining} left)...`
                    : "Session limit reached 🐾"
                }
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-neon-cyan transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || questionsRemaining <= 0 || isTyping}
                className="w-10 h-10 rounded-xl bg-gradient-to-r from-neon-cyan to-cyan-500 text-black flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                title="Send question"
              >
                <FaPaperPlane size={13} className="ml-0.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Prominent Complete Animated Cat Character Dock & Trigger */}
      <div className="relative flex items-center gap-3">
        {/* Cute Speech Bubble when collapsed */}
        <AnimatePresence>
          {!isOpen && hasPrompted && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={handleToggleOpen}
              className="hidden sm:flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-black/85 border border-neon-cyan/50 text-cyan-200 text-xs font-mono shadow-[0_0_20px_rgba(6,182,212,0.3)] backdrop-blur-md cursor-pointer hover:border-neon-cyan hover:scale-105 transition-all"
            >
              <span>Meow! Ask me about Sail</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                {questionsRemaining}/5
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Enlarged Complete Cat Character Button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={handleToggleOpen}
          aria-label="Open Cat Chatbot Assistant"
          className="relative w-20 h-24 sm:w-22 sm:h-26 rounded-3xl bg-gradient-to-t from-gray-950 via-[#0a1824] to-[#0d2a36] border-2 border-neon-cyan/70 shadow-[0_0_25px_rgba(6,182,212,0.45)] flex flex-col items-center justify-center cursor-pointer group"
        >
          {/* Neon Glow backdrop */}
          <div className="absolute inset-0 bg-neon-cyan/15 blur-lg rounded-3xl group-hover:bg-neon-cyan/30 transition-colors" />

          {isOpen ? (
            <div className="relative z-10 flex flex-col items-center justify-center text-white">
              <FaTimes className="text-2xl text-neon-cyan mb-1" />
              <span className="text-[10px] font-mono text-gray-300 uppercase tracking-wider">Close</span>
            </div>
          ) : (
            <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-1.5">
              {/* Full Cat Character (Head, Body, Mustache, Waving Hand, Tail) */}
              <CompleteCatCharacter className="w-16 h-16 sm:w-18 sm:h-18 transform group-hover:scale-110 transition-transform duration-300" />
              <span className="text-[10px] font-mono text-cyan-300 tracking-wider font-semibold -mt-1 group-hover:text-white transition-colors">
                MEOW 🐾
              </span>
            </div>
          )}

          {/* Online green indicator badge */}
          {!isOpen && (
            <span className="absolute top-1.5 right-1.5 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-black" />
            </span>
          )}
        </motion.button>
      </div>
    </div>
  );
}
