import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-2xl font-bold neon-text">
            Akshay<span className="text-slate-200">Dev.</span>
          </div>

          <p className="text-slate-500 text-sm text-center md:text-left">
            &copy; {currentYear} Akshay Dev M. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/50 transition-all">
              <FaLinkedin size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-400 hover:text-slate-100 hover:border-slate-500/50 transition-all">
              <FaGithub size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/50 transition-all">
              <FaTwitter size={18} />
            </a>
          </div>
          
        </div>
      </div>
      
      {/* Subtle background glow */}
      <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-full max-w-lg h-32 bg-blue-500/10 blur-[100px] pointer-events-none"></div>
    </footer>
  );
};

export default Footer;
