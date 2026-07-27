"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SiPytorch, SiTensorflow, SiReact, SiNextdotjs, SiPython, SiCplusplus, SiTailwindcss, SiJavascript } from "react-icons/si";

export default function TrustCarousel() {
  const logos = [
    { name: "Herb Magic", icon: <Image src="/images/herbmagic.png" alt="Herb Magic" width={80} height={40} className="object-contain" /> },
    { name: "ARI", icon: <Image src="/images/ARI.png" alt="ARI" width={80} height={40} className="object-contain" /> },
    { name: "JyoSH", icon: <Image src="/images/jyosh.png" alt="JyoSH" width={80} height={40} className="object-contain" /> },
    { name: "PyTorch", icon: <SiPytorch size={40} /> },
    { name: "TensorFlow", icon: <SiTensorflow size={40} /> },
    { name: "Python", icon: <SiPython size={40} /> },
    { name: "React", icon: <SiReact size={40} /> },
    { name: "Next.js", icon: <SiNextdotjs size={40} /> },
    // Duplicate for infinite scroll
    { name: "Herb Magic", icon: <Image src="/images/herbmagic.png" alt="Herb Magic" width={80} height={40} className="object-contain" /> },
    { name: "ARI", icon: <Image src="/images/ARI.png" alt="ARI" width={80} height={40} className="object-contain" /> },
    { name: "JyoSH", icon: <Image src="/images/jyosh.png" alt="JyoSH" width={80} height={40} className="object-contain" /> },
    { name: "PyTorch", icon: <SiPytorch size={40} /> },
    { name: "TensorFlow", icon: <SiTensorflow size={40} /> },
    { name: "Python", icon: <SiPython size={40} /> },
    { name: "React", icon: <SiReact size={40} /> },
    { name: "Next.js", icon: <SiNextdotjs size={40} /> },
  ];

  return (
    <div className="w-full py-8 overflow-hidden bg-transparent border-t border-b border-gray-800/50 mt-12 relative z-10">
      <div className="text-center mb-6 text-sm font-semibold tracking-wider text-gray-500 uppercase">
        Organizations, Research & Tech Stack I Work With
      </div>
      
      {/* Gradient masks for smooth fade on edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#050505] to-transparent z-20 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#050505] to-transparent z-20 pointer-events-none" />

      <div className="flex w-fit">
        <motion.div
          className="flex space-x-16 px-8 items-center"
          animate={{ x: [0, -1035] }} // adjust based on total width, rough estimate for infinite loop
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 20,
          }}
        >
          {logos.map((logo, index) => (
            <div 
              key={index}
              className="flex flex-col items-center justify-center min-w-[80px] text-gray-500 opacity-60 hover:opacity-100 hover:text-white transition-all duration-300 grayscale hover:grayscale-0 cursor-pointer"
              title={logo.name}
            >
              {logo.icon}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
