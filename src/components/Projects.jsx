import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/portfolioData';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured <span className="neon-text">Projects</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass rounded-2xl overflow-hidden group hover:border-emerald-500/30 transition-colors duration-300"
              >
                <div className="h-48 bg-slate-800/50 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-emerald-500/20 group-hover:scale-110 transition-transform duration-500"></div>
                  <Icon size={64} className="text-slate-600 group-hover:text-emerald-400 transition-colors duration-500 relative z-10" />
                </div>
                <div className="p-8 relative">
                  <h3 className="text-2xl font-bold text-slate-100 mb-3">{project.title}</h3>
                  <p className="text-slate-400 mb-6 line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="px-3 py-1 text-xs font-medium bg-slate-800 text-blue-400 rounded-full border border-blue-500/20">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 border-t border-slate-700/50 pt-6">
                    <button className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors">
                      <ExternalLink size={16} />
                      View Details
                    </button>
                    {/* Placeholder for GitHub link if needed in future */}
                    <button className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors">
                      <FaGithub size={16} />
                      Source
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
