"use client";

import Image from "next/image";
import ProjectCard from "../components/projects/ProjectCard";
import { projects } from "@/data/projects";

const categories = Array.from(new Set(projects.map((p) => p.category)));

export default function ProjectsPage() {
  return (
    <section id="projects-page" className="p-8 py-16 text-white">
      <h1 className="text-5xl text-center font-bold mb-12 text-neon-cyan">
        My Projects
      </h1>

      {categories.map((category) => {
        const categoryProjects = projects.filter(
          (project) => project.category === category
        );

        // Don't render empty categories
        if (categoryProjects.length === 0) return null;

        // Extract logo from the first project in the category, if available
        const categoryLogo = categoryProjects[0]?.logo;

        return (
          <div key={category} className="mb-16">
            <div className="flex items-center mb-8 border-b border-gray-700 pb-2 inline-flex">
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wide flex items-center gap-3">
                {(() => {
                  const isAgharkar = category.includes("Agharkar");
                  const containerStyle = isAgharkar 
                    ? "relative w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-white shadow-[0_0_15px_rgba(255,255,255,0.1)] flex-shrink-0 p-1 flex items-center justify-center" 
                    : "relative w-20 h-8 sm:w-24 sm:h-10 rounded-lg overflow-hidden bg-white shadow-[0_0_15px_rgba(255,255,255,0.1)] flex-shrink-0 p-1 flex items-center justify-center";
                  const innerStyle = isAgharkar 
                    ? "relative w-full h-full rounded-full overflow-hidden" 
                    : "relative w-full h-full rounded-md overflow-hidden";

                  const match = category.match(/^(.*?)\((.*?)\)$/);
                  if (match) {
                    return (
                      <>
                        <span>{match[1]}({match[2]}</span>
                        {categoryLogo && (
                          <div className={containerStyle}>
                            <div className={innerStyle}>
                              <Image
                                src={categoryLogo}
                                alt={`${match[2]} Logo`}
                                fill
                                className="object-contain"
                              />
                            </div>
                          </div>
                        )}
                        <span>)</span>
                      </>
                    );
                  }

                  // Fallback for categories without parentheses (e.g., Hackathon)
                  return (
                    <>
                      {categoryLogo && (
                        <div className={containerStyle}>
                          <div className={innerStyle}>
                            <Image
                              src={categoryLogo}
                              alt={`${category} Logo`}
                              fill
                              className="object-contain"
                            />
                          </div>
                        </div>
                      )}
                      <span>{category}</span>
                    </>
                  );
                })()}
              </h2>
            </div>

            {/* Simplified Layout: 
              Using a CSS Grid instead of horizontal scroll.
              1 column on mobile, 2 on tablet, 3 on desktop.
            */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categoryProjects.map((project) => (
                <div key={project.id} className="w-full">
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
