import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/portfolioData';

const Skills = () => {
  const categories = [...new Set(skills.map(skill => skill.category))];

  return (
    <section id="skills" className="py-20 relative bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My <span className="neon-text">Skills</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {categories.map((category, catIndex) => (
            <motion.div 
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="glass p-8 rounded-2xl"
            >
              <h3 className="text-xl font-bold text-slate-200 mb-6 border-b border-slate-700/50 pb-2">{category}</h3>
              <div className="space-y-6">
                {skills.filter(s => s.category === category).map((skill, index) => {
                  const Icon = skill.icon;
                  // Generate a random width between 75 and 95 for the progress bar animation
                  const progressWidth = Math.floor(Math.random() * (95 - 75 + 1) + 75);
                  
                  return (
                    <div key={index} className="group">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <Icon size={18} className="text-emerald-400" />
                          <span className="text-slate-300 font-medium">{skill.name}</span>
                        </div>
                        <span className="text-xs text-slate-500 group-hover:text-emerald-400 transition-colors">Proficient</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${progressWidth}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
                          className="bg-gradient-to-r from-blue-500 to-emerald-500 h-full rounded-full"
                        ></motion.div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
