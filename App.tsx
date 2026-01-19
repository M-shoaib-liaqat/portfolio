
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import SkillGrid from './components/SkillGrid';
import AIAssistant from './components/AIAssistant';
import { PROJECTS } from './constants';
import { useTheme } from './context/ThemeContext';

const App: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <div className={`relative transition-colors duration-300 ${isDark ? 'bg-[#050505] text-white' : 'bg-white text-gray-900'} selection:bg-blue-500/30`}>
      <Navbar />
      
      <main>
        <Hero />

        {/* Tech Stack Marquee */}
        <div className="py-12 border-y border-gray-200 dark:border-white/5 bg-gray-50 dark:bg-[#080808] overflow-hidden whitespace-nowrap">
          <div className="flex animate-marquee gap-12 text-gray-600 dark:text-gray-500 font-mono text-sm font-medium uppercase tracking-[0.3em] opacity-40">
            <span>.NET Enterprise</span>
            <span>Laravel Ecosystem</span>
            <span>Flutter Framework</span>
            <span>PostgreSQL Architecture</span>
            <span>Node.js Backend</span>
            <span>React Interface</span>
            <span>Firebase Realtime</span>
            <span>Desktop Engineering</span>
            {/* Repeat for continuous look */}
            <span>.NET Enterprise</span>
            <span>Laravel Ecosystem</span>
            <span>Flutter Framework</span>
            <span>PostgreSQL Architecture</span>
            <span>Node.js Backend</span>
            <span>React Interface</span>
          </div>
        </div>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6 max-w-7xl mx-auto">
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[2px] w-12 bg-blue-600"></div>
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-500">Curated Work</h2>
            </div>
            <h3 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter leading-tight text-gray-900 dark:text-white">Featured <br/><span className="gradient-text">Architectures.</span></h3>
            <p className="text-gray-700 dark:text-gray-400 max-w-xl text-lg font-light">Deep-dive into full-stack ecosystems designed for high reliability and business scale.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {PROJECTS.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 bg-gray-50 dark:bg-[#080808] relative overflow-hidden border-y border-gray-200 dark:border-white/5">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-24">
              <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-blue-600 dark:text-blue-500 mb-6">Capabilities</h2>
              <h3 className="text-4xl md:text-6xl font-black tracking-tight text-gray-900 dark:text-white">The Technical Core</h3>
            </div>

            <SkillGrid />
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact" className="py-32 px-6">
          <div className="max-w-6xl mx-auto glass rounded-[4rem] p-12 md:p-32 text-center relative overflow-hidden border border-gray-300 dark:border-white/10">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>
            
            <h2 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter text-gray-900 dark:text-white">Let's build <br/> something <span className="gradient-text">extraordinary.</span></h2>
            <p className="text-gray-700 dark:text-gray-400 text-lg md:text-xl mb-14 max-w-2xl mx-auto leading-relaxed font-light">
              Available for architectural consulting, enterprise development, and high-impact digital products.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a href="mailto:contact@example.com" className="group px-12 py-6 bg-gray-900 dark:bg-white text-white dark:text-black font-black rounded-3xl hover:bg-gray-800 dark:hover:bg-blue-50 hover:scale-105 transition-all flex items-center justify-center gap-4 shadow-2xl shadow-white/5">
                <i className="fa-solid fa-paper-plane text-blue-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"></i>
                Initiate Project
              </a>
              <div className="flex gap-4">
                <a href="#" className="w-20 h-20 flex items-center justify-center glass rounded-3xl hover:bg-gray-200 dark:hover:bg-white/10 hover:border-gray-300 dark:hover:border-white/20 transition-all group text-gray-900 dark:text-white">
                  <i className="fa-brands fa-github text-2xl group-hover:scale-110 transition-transform"></i>
                </a>
                <a href="https://www.linkedin.com/in/shoaib-liaqat-0755363a0/" className="w-20 h-20 flex items-center justify-center glass rounded-3xl hover:bg-gray-200 dark:hover:bg-white/10 hover:border-gray-300 dark:hover:border-white/20 transition-all group text-gray-900 dark:text-white">
                  <i className="fa-brands fa-linkedin text-2xl group-hover:scale-110 transition-transform"></i>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-16 border-t border-gray-200 dark:border-white/5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div>
            <div className="font-black text-2xl tracking-tighter text-gray-900 dark:text-white mb-2">
              Shoaib<span className="text-blue-500">Liaqat</span>
            </div>
            <p className="text-gray-700 dark:text-gray-600 text-sm font-mono tracking-widest">AESTHETIC & FUNCTIONAL EXCELLENCE</p>
          </div>
          
          <div className="flex gap-12 text-sm font-bold uppercase tracking-widest text-gray-700 dark:text-gray-500">
            <a href="#projects" className="hover:text-gray-900 dark:hover:text-white transition-colors">Stack</a>
            <a href="#skills" className="hover:text-gray-900 dark:hover:text-white transition-colors">Labs</a>
            <a href="#contact" className="hover:text-gray-900 dark:hover:text-white transition-colors">Connect</a>
          </div>
          
          <div className="flex items-center gap-4 bg-gray-100 dark:bg-white/5 px-6 py-3 rounded-2xl border border-gray-300 dark:border-white/5">
            <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></span>
            <span className="text-xs font-bold text-gray-700 dark:text-gray-400 tracking-widest uppercase">System Operational</span>
          </div>
        </div>
        <div className="mt-16 text-center text-gray-700 text-[10px] uppercase tracking-[0.5em] font-bold">
          © 2024 Muhammad Shoaib Liaqat
        </div>
      </footer>

      <AIAssistant />

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
          width: fit-content;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default App;
