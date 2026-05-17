import React from 'react';
import { motion } from 'framer-motion';
import { experience } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="py-20 relative bg-slate-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Internship <span className="neon-text">Experience</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative border-l border-slate-700/50 ml-4 md:ml-0 md:pl-0">
          {experience.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="mb-12 relative pl-8 md:pl-0 md:flex items-start group"
              >
                {/* Timeline dot */}
                <div className="absolute left-[-5px] md:left-1/2 md:-ml-[5px] top-0 w-3 h-3 bg-slate-800 border-2 border-emerald-500 rounded-full group-hover:bg-emerald-500 transition-colors duration-300 md:mt-6 z-10 hidden md:block"></div>
                <div className="absolute left-[-5px] top-6 w-3 h-3 bg-slate-800 border-2 border-emerald-500 rounded-full group-hover:bg-emerald-500 transition-colors duration-300 z-10 md:hidden"></div>

                <div className="md:w-1/2 md:pr-12 md:text-right hidden md:block mt-2">
                  <h3 className="text-xl font-bold text-slate-100">{exp.role}</h3>
                  <p className="text-emerald-400 font-medium mb-1">{exp.company}</p>
                </div>

                <div className="md:w-1/2 md:pl-12 w-full">
                  <div className="glass p-6 rounded-xl hover:-translate-y-1 transition-transform duration-300">
                    <div className="md:hidden mb-4">
                      <h3 className="text-xl font-bold text-slate-100">{exp.role}</h3>
                      <p className="text-emerald-400 font-medium">{exp.company}</p>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4 text-blue-400">
                      <Icon size={20} />
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {exp.description}
                    </p>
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

export default Experience;
