
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-24 relative overflow-hidden pt-20">
      {/* Dynamic background layers */}
      <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none animate-pulse [animation-delay:2s]"></div>

      <div className="z-10 text-left max-w-3xl flex-1">
        <div className="inline-flex items-center px-4 py-2 mb-8 rounded-full glass border border-white/10 text-[11px] font-bold tracking-[0.25em] text-blue-400 uppercase">
          <span className="relative flex h-2.5 w-2.5 mr-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
          </span>
          Protocol: Deployment Ready
        </div>
        
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tighter leading-[0.9] text-white">
          Architecting <br />
          <span className="gradient-text">Digital Ops.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-xl font-light leading-relaxed">
          Full-Stack Specialist engineering high-reliability ecosystems across Web, Mobile, and Enterprise Desktop.
        </p>

        <div className="flex flex-wrap gap-6">
          <a 
            href="#projects" 
            className="group px-12 py-5 rounded-2xl bg-white text-black font-extrabold transition-all hover:bg-blue-50 hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.1)] flex items-center gap-3 cursor-pointer focus:outline-none focus:ring-4 focus:ring-blue-500/50"
            aria-label="View Project Archives"
          >
            Project Archives
            <i className="fa-solid fa-arrow-right-long transition-transform group-hover:translate-x-1" aria-hidden="true"></i>
          </a>
          <a 
            href="#contact" 
            className="px-12 py-5 rounded-2xl glass font-extrabold transition-all hover:bg-white/10 border border-white/20 active:scale-95 text-white cursor-pointer focus:outline-none focus:ring-4 focus:ring-white/20"
            aria-label="Go to Contact Section"
          >
            Secure Connection
          </a>
        </div>
      </div>

      <div className="flex-1 flex justify-center mt-20 md:mt-0 relative">
        {/* Elite Circular Profile Container */}
        <div className="relative group cursor-crosshair">
          {/* Animated Background Ring - Subtle and slow */}
          <div className="absolute inset-[-10px] rounded-full border border-white/5 animate-[spin_40s_linear_infinite] opacity-30"></div>
          
          {/* Main Frame - Circle */}
          <div className="relative w-64 h-64 md:w-[480px] md:h-[480px] rounded-full p-2 transition-all duration-1000 bg-transparent border border-white/10 group-hover:border-blue-500/60 group-hover:shadow-[0_0_60px_rgba(59,130,246,0.25)] ring-0 group-hover:ring-4 ring-blue-500/10">
            <div className="relative h-full w-full rounded-full overflow-hidden bg-[#0d0d0d] flex items-center justify-center border border-white/5 shadow-inner">
              {/* Profile Image */}
              <img 
                src="/assets/my_image.png" 
                alt="Developer Portrait"
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 via-transparent to-purple-900/20 z-10"></div>
              
              {/* Status Indicator */}
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-green-500 border-4 border-[#0d0d0d] animate-pulse z-30"></div>

              {/* Scanline Effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent h-[15%] w-full animate-[scan_6s_linear_infinite] pointer-events-none opacity-5"></div>
            </div>
          </div>
          
          {/* Status Floating Nodes */}
          <div className="absolute -top-4 -right-4 glass p-4 rounded-2xl border border-white/10 shadow-2xl animate-float pointer-events-none">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center text-blue-400">
                <i className="fa-solid fa-shield-check" aria-hidden="true"></i>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Security</div>
                <div className="text-sm font-bold text-white">Verified</div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-10 -left-6 glass p-6 rounded-3xl border border-white/10 shadow-2xl animate-float [animation-delay:1.5s] pointer-events-none">
            <div className="text-3xl font-black gradient-text">Top-Tier</div>
            <div className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Industry Proficiency</div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0% { top: -15%; }
          100% { top: 115%; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
