"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const textVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 0.8, ease: "easeOut" as const } 
    },
  };

  return (
    <section
      id="about"
      className="relative p-8 py-24 min-h-screen flex flex-col justify-center bg-[#050505] text-white overflow-hidden"
    >
      {/* Subtle Background Element */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-neon-purple/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-neon-cyan/10 blur-[80px] rounded-full pointer-events-none" />

      <motion.div 
        className="max-w-5xl mx-auto z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Header */}
        <motion.h2 
          variants={textVariants}
          className="text-5xl md:text-6xl font-extrabold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple"
        >
          About Me.
        </motion.h2>

        <div className="space-y-12 text-lg md:text-xl text-gray-300 leading-relaxed font-light">
          {/* Paragraph 1: Intro & Education */}
          <motion.p variants={textVariants}>
            I am a{" "}
            <strong className="text-white font-medium">
              Data Science undergraduate
            </strong>{" "}
            at VIT Pune, driven by the mathematical beauty of intelligent
            systems and computer vision. Currently maintaining a{" "}
            <strong className="text-neon-cyan">9.32 CGPA</strong>, my academic
            foundation is built on a rigorous exploration of Deep Learning, Artificial Intelligence, and scalable architectures.
          </motion.p>

          {/* Paragraph 2: Professional Impact & Patent */}
          <motion.p variants={textVariants}>
            My work extends beyond the classroom. At{" "}
            <strong className="text-white font-medium">
              Herb Magic
            </strong>
            , I focus on engineering advanced machine learning solutions for real-world agricultural challenges. Recently, I achieved a significant milestone by securing a
            <strong className="text-neon-purple">
              {" "}
              Government of India Patent
            </strong>{" "}
            for an AI-powered quality assessment system. This solution automates
            the detection of microscopic defects in crops using cutting-edge computer vision techniques.
          </motion.p>

          {/* Paragraph 3: Technical Philosophy */}
          <motion.p variants={textVariants}>
            I specialize in the full lifecycle of AI applications—from training
            custom <strong className="text-white font-medium">YOLOv8</strong> models and fine-tuning neural networks with <strong className="text-white font-medium">PyTorch</strong> and <strong className="text-white font-medium">TensorFlow</strong>, to deploying them via full-stack <strong className="text-white font-medium">React and Flask</strong> architectures. Whether it&apos;s implementing <strong className="text-white font-medium">XGBoost</strong> for predictive analytics or <strong className="text-white font-medium">OpenCV</strong> for image processing, I don&apos;t just build models; I build reliable, patented systems that work in the real world.
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
