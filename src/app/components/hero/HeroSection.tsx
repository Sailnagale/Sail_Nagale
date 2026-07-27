"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import HeroBackground from "./HeroBackground";
import TrustCarousel from "./TrustCarousel";

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = [
    "Machine Learning & Computer Vision",
    "AI-Powered Web Applications",
    "Data Science & Analytics"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 4000); // Change role every 4 seconds
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 80, damping: 15 },
    },
  };

  const ctaHover = {
    scale: 1.05,
    boxShadow: "0px 0px 15px rgba(6, 182, 212, 0.4)",
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center bg-[#050505] overflow-hidden pt-20">
      <HeroBackground />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 flex flex-col flex-grow justify-center">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          {/* Left Side (Content) - 60% */}
          <motion.div 
            className="w-full lg:w-[60%] flex flex-col items-center lg:items-start text-center lg:text-left pt-10 lg:pt-0"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Open to Opportunities Badge */}
            <motion.div variants={itemVariants} className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-500/30 bg-green-500/10 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-sm font-medium text-green-400">Open to Opportunities</span>
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold mb-4 tracking-tight text-white">
              <span className="relative inline-block">
                <span className="absolute -inset-1 bg-gradient-to-r from-neon-cyan to-neon-purple opacity-20 blur-lg rounded-lg"></span>
                <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-white">Sail Nagale</span>
              </span>
            </motion.h1>

            {/* Tagline / Typewriter */}
            <motion.div variants={itemVariants} className="mb-4 min-h-[80px] sm:min-h-[90px] lg:min-h-[100px]">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-300 flex flex-col items-center lg:items-start text-center lg:text-left">
                <span>Building intelligent solutions in</span>
                <div className="text-neon-purple mt-2 relative w-full h-[40px] sm:h-[48px] lg:h-[56px] overflow-hidden">
                  <AnimatePresence>
                    <motion.span
                      key={roleIndex}
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -30, opacity: 0 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      className="absolute inset-0 w-full text-center lg:text-left whitespace-nowrap"
                    >
                      {roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </h2>
            </motion.div>

            {/* Subtext */}
            <motion.p variants={itemVariants} className="text-gray-400 text-lg sm:text-xl font-medium max-w-2xl mb-8">
              B.Tech CSE (Data Science) undergraduate at VIT Pune. Passionate about computer vision, full-stack AI integrations, and scalable architectures.
            </motion.p>

            {/* CTA Cluster */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-10 w-full sm:w-auto">
              <Link href="#projects" className="w-full sm:w-auto">
                <motion.div 
                  whileHover={ctaHover}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3.5 rounded-lg bg-neon-cyan text-[#050505] font-bold text-lg transition-colors hover:bg-[#08c9eb] text-center cursor-pointer h-full flex items-center justify-center"
                >
                  View Projects
                </motion.div>
              </Link>
              <Link href="/contact" className="w-full sm:w-auto">
                <motion.div 
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3.5 rounded-lg border-2 border-gray-600 text-gray-300 font-bold text-lg hover:border-gray-400 transition-colors text-center cursor-pointer h-full flex items-center justify-center"
                >
                  Get in Touch
                </motion.div>
              </Link>
            </motion.div>

            {/* Key Metrics Snippet */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-gray-800/60 w-full max-w-xl">
              <div>
                <div className="text-2xl font-bold text-white">10+</div>
                <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">End-to-End AI Projects</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">1 YR</div>
                <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">Research Intern Exp</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-2xl font-bold text-white">B.Tech</div>
                <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">CSE (Data Science)</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side (Visual Focus) - 40% */}
          <motion.div 
            className="w-full lg:w-[40%] flex justify-center items-center relative mt-12 lg:mt-0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Styled Visual Container */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* Outer Glow / Ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-neon-cyan via-[#050505] to-neon-purple opacity-40 blur-xl animate-pulse"></div>
              
              {/* Rotating Gradient Border */}
              <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-bl from-neon-cyan via-transparent to-neon-purple animate-[spin_10s_linear_infinite]">
                <div className="w-full h-full bg-[#050505] rounded-full"></div>
              </div>

              {/* Profile Image */}
              <div className="absolute inset-2 rounded-full overflow-hidden bg-gray-900 border-4 border-[#0a0a0a] shadow-2xl z-10">
                <Image
                  src="/images/sail.jpg"
                  alt="Sail Nagale"
                  layout="fill"
                  objectFit="cover"
                  className="rounded-full transform transition-transform duration-700 hover:scale-110"
                />
              </div>

              {/* Floating Dynamic Tech Micro-Cards */}
              <motion.div 
                className="absolute -top-4 -right-4 z-20 px-3 py-1.5 rounded-full bg-[#111]/80 border border-gray-700/50 backdrop-blur-md shadow-lg flex items-center gap-2"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="w-2 h-2 rounded-full bg-[#5CDB95]"></div>
                <span className="text-xs font-bold text-white tracking-wide">OpenCV</span>
              </motion.div>

              <motion.div 
                className="absolute top-1/2 -left-10 -translate-y-1/2 z-20 px-3 py-1.5 rounded-full bg-[#111]/80 border border-gray-700/50 backdrop-blur-md shadow-lg flex items-center gap-2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <div className="w-2 h-2 rounded-full bg-[#00FFFF]"></div>
                <span className="text-xs font-bold text-white tracking-wide">YOLO</span>
              </motion.div>

              <motion.div 
                className="absolute -bottom-4 right-2 z-20 px-3 py-1.5 rounded-full bg-[#111]/80 border border-gray-700/50 backdrop-blur-md shadow-lg flex items-center gap-2"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <div className="w-2 h-2 rounded-full bg-[#61DAFB]"></div>
                <span className="text-xs font-bold text-white tracking-wide">React</span>
              </motion.div>

              <motion.div 
                className="absolute -bottom-2 -left-4 z-20 px-3 py-1.5 rounded-full bg-[#111]/80 border border-gray-700/50 backdrop-blur-md shadow-lg flex items-center gap-2"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              >
                <div className="w-2 h-2 rounded-full bg-[#8B5CF6]"></div>
                <span className="text-xs font-bold text-white tracking-wide">DevOps</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Trust Carousel positioned at the bottom of the section */}
      <TrustCarousel />
    </section>
  );
}
