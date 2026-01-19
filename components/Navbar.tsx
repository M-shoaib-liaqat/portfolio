
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4 glass border-b border-white/10 dark:border-white/10 shadow-2xl' : 'py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-black tracking-tighter text-white dark:text-white group focus:outline-none focus:ring-2 focus:ring-blue-500/50 rounded-lg px-2">
          Shoaib<span className="text-blue-500 group-hover:text-blue-400 transition-colors"> Liaqat</span>
        </a>
        <div className="hidden md:flex items-center gap-10 text-xs font-bold uppercase tracking-[0.2em] text-gray-400 dark:text-gray-400">
          <a href="#projects" className="hover:text-white dark:hover:text-white transition-colors cursor-pointer focus:outline-none focus:underline decoration-blue-500 underline-offset-8">Projects</a>
          <a href="#skills" className="hover:text-white dark:hover:text-white transition-colors cursor-pointer focus:outline-none focus:underline decoration-blue-500 underline-offset-8">Capability</a>
          <a href="#contact" className="hover:text-white dark:hover:text-white transition-colors cursor-pointer focus:outline-none focus:underline decoration-blue-500 underline-offset-8">Contact</a>
          <a href="#contact" className="px-7 py-3 bg-white text-black dark:bg-white dark:text-black rounded-xl hover:bg-blue-500 hover:text-white transition-all cursor-pointer font-black shadow-lg shadow-white/5 active:scale-95 focus:outline-none focus:ring-4 focus:ring-blue-500/50">Hire Hub</a>
        </div>
        <div className="flex items-center gap-4">
          <button className="md:hidden text-2xl text-gray-600 dark:text-white focus:outline-none" aria-label="Open Menu">
            <i className="fa-solid fa-bars-staggered"></i>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
