import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Target, Zap } from 'lucide-react';

const About = () => {
  const highlights = [
    { icon: Cpu, title: 'Hardware Focused', desc: 'Deep understanding of analog and digital systems.' },
    { icon: Zap, title: 'Quick Learner', desc: 'Adaptable to new technologies and frameworks.' },
    { icon: Target, title: 'Problem Solver', desc: 'Analytical approach to complex engineering challenges.' },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About <span className="neon-text">Me</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="glass p-8 rounded-2xl relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-emerald-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <h3 className="text-2xl font-bold text-slate-100 mb-4">Who I Am</h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                I am an Electronics and Communication Engineering student with a profound passion for IoT, embedded systems, and hardware networking. My academic journey has been complemented by practical exposure through internships and hands-on projects.
              </p>
              <p className="text-slate-400 leading-relaxed">
                I specialize in Python programming, sensor integration, MATLAB, and analog circuit designing. My goal is to develop innovative, reliable, and scalable hardware solutions that make a tangible impact, leveraging my strong analytical, teamwork, and problem-solving abilities.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className={`glass p-6 rounded-xl hover:-translate-y-2 transition-transform duration-300 ${index === 2 ? 'sm:col-span-2' : ''}`}>
                  <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4 text-blue-400">
                    <Icon size={24} />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-200 mb-2">{item.title}</h4>
                  <p className="text-slate-400 text-sm">{item.desc}</p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
