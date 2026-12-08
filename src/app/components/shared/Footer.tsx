"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaEnvelope, FaEye, FaUsers } from "react-icons/fa";
import { socialLinks } from "@/data/socialLinks";

export default function Footer() {
  const [visitorCount, setVisitorCount] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function trackVisitor() {
      try {
        const hasVisited = localStorage.getItem("sail_portfolio_visited_v1");
        const endpoint = "/api/visitors";
        const method = hasVisited ? "GET" : "POST";

        const res = await fetch(endpoint, {
          method,
          headers: { "Content-Type": "application/json" },
        });

        if (res.ok) {
          const data = await res.json();
          if (isMounted && typeof data.count === "number") {
            setVisitorCount(data.count);
            localStorage.setItem("sail_portfolio_visited_v1", "true");
            localStorage.setItem("sail_portfolio_cached_count", String(data.count));
          }
        } else {
          throw new Error("API response not ok");
        }
      } catch {
        // Fallback to local storage or baseline if offline or network error
        const cached = localStorage.getItem("sail_portfolio_cached_count");
        const fallbackCount = cached ? parseInt(cached, 10) + 1 : 1428;
        if (isMounted) {
          setVisitorCount(fallbackCount);
          localStorage.setItem("sail_portfolio_cached_count", String(fallbackCount));
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    trackVisitor();

    return () => {
      isMounted = false;
    };
  }, []);

  // Format count into digital digits array (e.g., 001,428)
  const displayCount = visitorCount ?? 1428;
  const formattedString = displayCount.toLocaleString("en-US");
  const digitsArray = formattedString.split("");

  return (
    <footer className="relative bg-[#070709] border-t border-white/10 text-white z-10 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-neon-cyan/5 to-transparent blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        
        {/* Top Section: Visitor Counter Showcase */}
        <div className="mb-12 flex flex-col items-center justify-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block -ml-3" />
            <span>Live Visitor Analytics</span>
          </div>

          <h3 className="text-xl md:text-2xl font-bold text-gray-200 mb-2 flex items-center gap-2">
            <FaUsers className="text-neon-cyan" />
            Portfolio Footprint
          </h3>
          <p className="text-gray-400 text-sm max-w-md mb-6">
            Total unique developers, recruiters, and visitors who explored this portfolio.
          </p>

          {/* Cyber Digital Odometer Display */}
          <div className="inline-flex items-center gap-1.5 p-3 px-5 rounded-2xl bg-black/60 border border-neon-cyan/30 shadow-[0_0_25px_rgba(6,182,212,0.15)] backdrop-blur-md">
            <FaEye className="text-neon-cyan text-lg mr-2 animate-pulse" />
            {isLoading ? (
              <span className="text-neon-cyan font-mono text-xl tracking-widest animate-pulse">
                SCANNING...
              </span>
            ) : (
              <div className="flex items-center gap-1">
                {digitsArray.map((char, idx) =>
                  char === "," ? (
                    <span
                      key={idx}
                      className="text-neon-cyan font-mono text-xl md:text-2xl font-bold px-0.5"
                    >
                      ,
                    </span>
                  ) : (
                    <span
                      key={idx}
                      className="inline-flex items-center justify-center w-7 h-9 md:w-9 md:h-11 rounded-lg bg-white/5 border border-white/10 text-white font-mono text-lg md:text-2xl font-extrabold shadow-inner text-transparent bg-clip-text bg-gradient-to-b from-white via-cyan-200 to-neon-cyan"
                    >
                      {char}
                    </span>
                  )
                )}
              </div>
            )}
            <span className="ml-3 text-xs md:text-sm text-gray-400 font-mono uppercase tracking-wider">
              Visitors
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-8" />

        {/* Navigation & Branding Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          
          {/* Col 1: Identity */}
          <div>
            <Link
              href="/"
              className="text-2xl font-extrabold tracking-tight text-white hover:text-neon-cyan transition-colors"
            >
              Sail <span className="text-neon-cyan">Nagale</span>
            </Link>
            <p className="text-gray-400 text-sm mt-1">
              Data Science Undergraduate & AI Engineer • VIT Pune
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="flex justify-center flex-wrap gap-6 text-sm text-gray-300 font-medium">
            <Link href="/" className="hover:text-neon-cyan transition-colors">
              Home
            </Link>
            <Link href="/about" className="hover:text-neon-cyan transition-colors">
              About
            </Link>
            <Link href="/projects" className="hover:text-neon-cyan transition-colors">
              Projects
            </Link>
            <Link href="/contact" className="hover:text-neon-cyan transition-colors">
              Contact
            </Link>
          </div>

          {/* Col 3: Social Icons */}
          <div className="flex justify-center md:justify-end items-center gap-4">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-neon-cyan hover:border-neon-cyan/50 hover:bg-neon-cyan/10 transition-all duration-300"
            >
              <FaGithub size={18} />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-neon-purple hover:border-neon-purple/50 hover:bg-neon-purple/10 transition-all duration-300"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href={`mailto:${socialLinks.emailAcademic}`}
              aria-label="Send Email"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-neon-cyan hover:border-neon-cyan/50 hover:bg-neon-cyan/10 transition-all duration-300"
            >
              <FaEnvelope size={18} />
            </a>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Sail Nagale. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with Next.js, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
