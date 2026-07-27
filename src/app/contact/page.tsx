"use client";

import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { useEffect, useRef, MouseEvent } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";
import ContactForm from "../components/contact/ContactForm";

export default function ContactPage() {
  const pathname = usePathname();
  const iconsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    gsap.from(iconsRef.current, {
      opacity: 0,
      y: 20,
      stagger: 0.1,
      duration: 0.5,
      ease: "power1.out",
      delay: 0.2,
    });
  }, [pathname]);

  const handleIconHover = (e: MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1.15,
      color: "#06b6d4",
      duration: 0.2,
    });
  };

  const handleIconHoverOut = (e: MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      color: "#ffffff",
      duration: 0.2,
    });
  };

  return (
    <div className="p-8 py-24 text-white min-h-screen flex flex-col items-center justify-start bg-[#050505] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto relative z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl text-center font-extrabold mb-16 tracking-tight">
          Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple">Connect</span>
        </h1>

        <div className="flex flex-col lg:flex-row items-stretch justify-center gap-10">
          
          {/* Contact Details Card */}
          <div className="w-full lg:w-1/2 glass-card rounded-2xl p-8 lg:p-10 flex flex-col h-full min-h-[550px]">
            <h2 className="text-3xl font-bold mb-8 text-white">Contact Info</h2>
            
            <div className="space-y-6 flex-grow">
              {/* Phone Pill */}
              <div className="group flex items-center p-4 rounded-xl bg-white/5 border border-white/10 hover:border-neon-cyan/50 hover:bg-white/10 transition-all duration-300">
                <div className="w-12 h-12 flex shrink-0 items-center justify-center rounded-full bg-neon-cyan/20 text-neon-cyan group-hover:bg-neon-cyan group-hover:text-[#050505] transition-colors duration-300">
                  <FaPhone className="text-xl" />
                </div>
                <div className="ml-5">
                  <div className="text-xs text-gray-400 font-semibold tracking-wider uppercase mb-1">Phone</div>
                  <a href="tel:7558347738" className="text-lg text-gray-100 font-medium tracking-wide block hover:text-neon-cyan transition-colors">
                    +91 7558347738
                  </a>
                </div>
              </div>

              {/* Academic Email Pill */}
              <div className="group flex items-center p-4 rounded-xl bg-white/5 border border-white/10 hover:border-neon-purple/50 hover:bg-white/10 transition-all duration-300">
                <div className="w-12 h-12 flex shrink-0 items-center justify-center rounded-full bg-neon-purple/20 text-neon-purple group-hover:bg-neon-purple group-hover:text-[#050505] transition-colors duration-300">
                  <FaEnvelope className="text-xl" />
                </div>
                <div className="ml-5 overflow-hidden">
                  <div className="text-xs text-gray-400 font-semibold tracking-wider uppercase mb-1">Academic / Work</div>
                  <a href="mailto:sail.nagale24@vit.edu" className="text-base sm:text-lg text-gray-100 font-medium tracking-wide break-all block hover:text-neon-purple transition-colors">
                    sail.nagale24@vit.edu
                  </a>
                </div>
              </div>

              {/* Personal Email Pill */}
              <div className="group flex items-center p-4 rounded-xl bg-white/5 border border-white/10 hover:border-neon-cyan/50 hover:bg-white/10 transition-all duration-300">
                <div className="w-12 h-12 flex shrink-0 items-center justify-center rounded-full bg-neon-cyan/20 text-neon-cyan group-hover:bg-neon-cyan group-hover:text-[#050505] transition-colors duration-300">
                  <FaEnvelope className="text-xl" />
                </div>
                <div className="ml-5 overflow-hidden">
                  <div className="text-xs text-gray-400 font-semibold tracking-wider uppercase mb-1">Personal</div>
                  <a href="mailto:sailnagale20@gmail.com" className="text-base sm:text-lg text-gray-100 font-medium tracking-wide break-all block hover:text-neon-cyan transition-colors">
                    sailnagale20@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-10 pt-8 border-t border-white/10">
              <div className="text-sm text-gray-400 font-semibold tracking-wider uppercase mb-6 text-center lg:text-left">Socials</div>
              <div className="flex justify-center lg:justify-start gap-6">
                <a
                  href="https://github.com/Sailnagale"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-300 transition-all duration-300 hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] hover:border-neon-cyan"
                  ref={(el) => { iconsRef.current[0] = el; }}
                  onMouseEnter={handleIconHover}
                  onMouseLeave={handleIconHoverOut}
                >
                  <FaGithub size={28} />
                </a>
                <a
                  href="https://www.linkedin.com/in/sail-nagale-4891a5321/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-300 transition-all duration-300 hover:shadow-[0_0_15px_rgba(139,92,246,0.5)] hover:border-neon-purple"
                  ref={(el) => { iconsRef.current[1] = el; }}
                  onMouseEnter={handleIconHover}
                  onMouseLeave={handleIconHoverOut}
                >
                  <FaLinkedin size={28} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="w-full lg:w-1/2 glass-card rounded-2xl p-8 lg:p-10 flex flex-col h-full min-h-[550px]">
             <ContactForm />
          </div>

        </div>
      </div>
    </div>
  );
}
