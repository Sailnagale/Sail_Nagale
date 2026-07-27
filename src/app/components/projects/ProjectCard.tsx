"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

type Project = {
  id: string;
  category: string;
  title: string;
  team?: string;
  image: string;
  logo?: string;
  description: string;
  techStack?: string[];
  gitHubLink?: string;
  liveLink?: string;
};

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const router = useRouter();
  
  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 }
    },
  };

  return (
    <motion.div 
      variants={cardVariants}
      whileHover={{ y: -10 }}
      onClick={() => router.push(`/projects/${project.id}`)}
      className="group relative flex flex-col h-[520px] w-full rounded-2xl glass-card overflow-hidden transition-all duration-300 hover:shadow-neon-cyan/20 hover:border-neon-cyan/50 cursor-pointer"
    >
      {/* 1. Image Section */}
      <div className="relative w-full h-48 overflow-hidden bg-gray-900 flex-shrink-0">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/40 to-transparent"></div>
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-black/60 text-neon-cyan border border-neon-cyan/30 backdrop-blur-md">
            {project.category}
          </span>
        </div>
      </div>

      {/* 2. Content Section */}
      <div className="flex flex-col flex-grow p-6 z-10 bg-gradient-to-b from-[#0a0a0f] to-transparent">
        <h3 className="mb-2 text-2xl font-bold text-white line-clamp-2 group-hover:text-neon-cyan transition-colors" title={project.title}>
          {project.title}
        </h3>

        {project.team && (
          <p className="mb-3 text-xs text-gray-400">Team: {project.team}</p>
        )}

        {/* Tech Stack Pills (if provided) */}
        {project.techStack && project.techStack.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {project.techStack.slice(0, 3).map((tech, i) => (
              <span key={i} className="text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-gray-300">
                {tech}
              </span>
            ))}
            {project.techStack.length > 3 && (
              <span className="text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-gray-400">
                +{project.techStack.length - 3}
              </span>
            )}
          </div>
        )}

        <p className="mb-4 text-sm text-gray-400 font-light line-clamp-3 leading-relaxed">
          {project.description}
        </p>

        {/* 3. Footer / Action Buttons */}
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/10 relative z-20">
          <Link href={`/projects/${project.id}`} passHref onClick={(e) => e.stopPropagation()}>
            <span className="cursor-pointer rounded-full bg-neon-cyan/10 px-5 py-2 text-sm font-semibold text-neon-cyan transition-all hover:bg-neon-cyan hover:text-black hover:shadow-[0_0_15px_rgba(6,182,212,0.5)]">
              Details
            </span>
          </Link>

          <div className="flex space-x-4 relative z-20">
            {project.gitHubLink && (
              <a
                href={project.gitHubLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-gray-400 transition-colors hover:text-white hover:scale-110 transform"
                title="View Code"
              >
                <FaGithub size={22} />
              </a>
            )}
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-gray-400 transition-colors hover:text-neon-cyan hover:scale-110 transform"
                title="Live Link"
              >
                <FaExternalLinkAlt size={20} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
