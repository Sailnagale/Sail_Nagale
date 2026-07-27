"use client";

import { motion } from "framer-motion";
import { FaGlobe, FaTools, FaBrain, FaCamera } from "react-icons/fa";

export default function SkillsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 80, damping: 12 }
    },
  };

  return (
    <section id="skills" className="p-8 py-24 text-white relative bg-[#050505] overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-neon-purple/10 rounded-full blur-[100px] pointer-events-none" />

      <h2 className="text-4xl md:text-5xl text-center font-bold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-white z-10 relative">
        Technical Arsenal
      </h2>
      
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto z-10 relative"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {/* Machine Learning & Data Science Card */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -10 }}
          className="glass-card p-6 rounded-2xl relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="flex items-center mb-6 text-blue-400">
            <FaBrain className="text-4xl mr-4" />
            <h3 className="text-2xl font-bold tracking-wide">ML & Data</h3>
          </div>
          <ul className="space-y-3 text-gray-300 font-light">
            <li className="flex items-center"><span className="w-2 h-2 rounded-full bg-blue-500 mr-3"></span>PyTorch & TensorFlow</li>
            <li className="flex items-center"><span className="w-2 h-2 rounded-full bg-blue-500 mr-3"></span>XGBoost & Scikit-learn</li>
            <li className="flex items-center"><span className="w-2 h-2 rounded-full bg-blue-500 mr-3"></span>Pandas & NumPy</li>
            <li className="flex items-center"><span className="w-2 h-2 rounded-full bg-blue-500 mr-3"></span>Deep Learning (CNN, GANs)</li>
          </ul>
        </motion.div>

        {/* Computer Vision Card */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -10 }}
          className="glass-card p-6 rounded-2xl relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="flex items-center mb-6 text-neon-cyan">
            <FaCamera className="text-4xl mr-4" />
            <h3 className="text-2xl font-bold tracking-wide">Computer Vision</h3>
          </div>
          <ul className="space-y-3 text-gray-300 font-light">
            <li className="flex items-center"><span className="w-2 h-2 rounded-full bg-neon-cyan mr-3"></span>YOLOv8 & Object Detection</li>
            <li className="flex items-center"><span className="w-2 h-2 rounded-full bg-neon-cyan mr-3"></span>OpenCV & Image Processing</li>
            <li className="flex items-center"><span className="w-2 h-2 rounded-full bg-neon-cyan mr-3"></span>Scikit-image</li>
            <li className="flex items-center"><span className="w-2 h-2 rounded-full bg-neon-cyan mr-3"></span>Real-time Inference</li>
          </ul>
        </motion.div>

        {/* Web Development Card */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -10 }}
          className="glass-card p-6 rounded-2xl relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="flex items-center mb-6 text-purple-400">
            <FaGlobe className="text-4xl mr-4" />
            <h3 className="text-2xl font-bold tracking-wide">Web Dev</h3>
          </div>
          <ul className="space-y-3 text-gray-300 font-light">
            <li className="flex items-center"><span className="w-2 h-2 rounded-full bg-purple-500 mr-3"></span>React.js & Next.js</li>
            <li className="flex items-center"><span className="w-2 h-2 rounded-full bg-purple-500 mr-3"></span>Flask (Python Backend)</li>
            <li className="flex items-center"><span className="w-2 h-2 rounded-full bg-purple-500 mr-3"></span>Tailwind CSS & Glassmorphism</li>
            <li className="flex items-center"><span className="w-2 h-2 rounded-full bg-purple-500 mr-3"></span>Framer Motion</li>
          </ul>
        </motion.div>

        {/* Tools & Platforms Card */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -10 }}
          className="glass-card p-6 rounded-2xl relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="flex items-center mb-6 text-green-400">
            <FaTools className="text-4xl mr-4" />
            <h3 className="text-2xl font-bold tracking-wide">Tools</h3>
          </div>
          <ul className="space-y-3 text-gray-300 font-light">
            <li className="flex items-center"><span className="w-2 h-2 rounded-full bg-green-500 mr-3"></span>Git & GitHub</li>
            <li className="flex items-center"><span className="w-2 h-2 rounded-full bg-green-500 mr-3"></span>Jupyter Notebook & Colab</li>
            <li className="flex items-center"><span className="w-2 h-2 rounded-full bg-green-500 mr-3"></span>VS Code</li>
            <li className="flex items-center"><span className="w-2 h-2 rounded-full bg-green-500 mr-3"></span>Figma UI Design</li>
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
