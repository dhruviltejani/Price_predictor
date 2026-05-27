import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#0f172a] text-slate-300 px-6 py-5 flex flex-col md:flex-row md:items-center md:justify-between border-t border-slate-800 mt-auto">
      
      {/* Left Section: Title / Copyright area */}
      <div className="mb-2 md:mb-0">
        <h2 className="text-lg font-bold text-slate-100 tracking-wide">
          House Price Predictor
        </h2>
      </div>

      {/* Middle Section: Tech Stack info */}
      <div className="mb-4 md:mb-0 md:absolute md:left-1/2 md:-translate-x-1/2">
        <p className="text-sm text-slate-500 font-medium">
          Built with React, Flask, Python, and Machine Learning
        </p>
      </div>

      {/* Right Section: Social/Profile Links */}
      <div className="flex items-center gap-6 text-sm font-medium">
        <a 
          href="https://github.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="hover:text-white transition-colors duration-200"
        >
          GitHub
        </a>
        <a 
          href="https://linkedin.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="hover:text-white transition-colors duration-200"
        >
          LinkedIn
        </a>
      </div>

    </footer>
  );
};

export default Footer;