
import React from 'react';
import { Shield, Zap, Layout, ArrowRight, Play, CheckCircle, Smartphone, Globe, Code } from 'lucide-react';

const WebsitePreview: React.FC = () => {
  return (
    <div className="bg-[#050505] rounded-3xl border border-white/10 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-500">
      {/* Website Navbar */}
      <nav className="h-20 flex items-center justify-between px-8 border-b border-white/5 bg-black/40 backdrop-blur-xl">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-sm">V</div>
          <span className="font-bold text-white tracking-tight uppercase text-sm">Vision UI</span>
        </div>
        <div className="hidden lg:flex items-center space-x-10 text-[13px] font-bold text-gray-500">
          <a href="#" className="hover:text-blue-400 transition-colors uppercase tracking-widest">Products</a>
          <a href="#" className="hover:text-blue-400 transition-colors uppercase tracking-widest">Features</a>
          <a href="#" className="hover:text-blue-400 transition-colors uppercase tracking-widest">Pricing</a>
          <a href="#" className="hover:text-blue-400 transition-colors uppercase tracking-widest">Docs</a>
        </div>
        <div className="flex items-center space-x-4">
          <button className="text-gray-400 hover:text-white text-xs font-bold uppercase tracking-widest">Login</button>
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-full text-[11px] font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95 uppercase tracking-widest">
            Join Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-28 px-8 text-center overflow-hidden">
        {/* Animated Glow Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 blur-[120px] rounded-full animate-pulse" />
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <div className="flex justify-center">
            <span className="px-4 py-1.5 rounded-full bg-blue-900/20 border border-blue-500/30 text-blue-400 text-[10px] font-black uppercase tracking-[0.2em]">
              The Ultimate MUI Dashboard
            </span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] flex flex-col">
            <span>UNLEASH YOUR</span>
            <span className="bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 bg-clip-text text-transparent">CREATIVITY.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-medium">
            Over 300+ elements, pages and components to build your next SaaS platform in days, not months.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-10">
            <button className="w-full sm:w-auto bg-white text-black px-10 py-5 rounded-2xl font-black flex items-center justify-center group hover:bg-blue-50 transition-all shadow-xl hover:shadow-white/10">
              GET STARTED NOW <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto bg-black text-white px-10 py-5 rounded-2xl font-black border border-white/10 transition-all flex items-center justify-center hover:bg-white/5">
              <Play className="mr-2 w-4 h-4 fill-white" /> VIEW DEMO
            </button>
          </div>
        </div>
      </section>

      {/* Hero Image / Screenshot */}
      <section className="px-8 md:px-20 pb-28">
        <div className="relative group">
          {/* Shadow/Glow behind the image */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[32px] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          
          <div className="relative bg-[#0a0b14] rounded-3xl overflow-hidden border border-white/10 shadow-2xl transform hover:-translate-y-2 transition-transform duration-700">
             <img 
               src="https://raw.githubusercontent.com/creativetimofficial/public-assets/master/vision-ui-dashboard-react/vision-ui-dashboard-react.jpg" 
               alt="Website Product View" 
               className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-opacity" 
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40" />
          </div>
        </div>
      </section>

      {/* Feature Sections */}
      <section className="bg-[#0a0a0a] py-32 px-8 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-24 space-y-4">
             <h2 className="text-4xl font-black text-white uppercase tracking-tighter">Everything you need to ship.</h2>
             <p className="text-gray-500 font-medium">A complete design system for high-performance teams.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
             {[
               { title: "Responsive Layout", icon: Smartphone, desc: "Perfectly optimized for mobile, tablet and desktop viewports out of the box." },
               { title: "Global Theming", icon: Globe, desc: "Easily switch between dark and light modes or customize your brand colors." },
               { title: "Clean Code", icon: Code, desc: "Built with React, MUI and Emotion for a developer-friendly experience." },
               { title: "Modern UI", icon: Layout, desc: "Glassmorphism effects, crisp typography and high-end visual aesthetics." },
               { title: "Fast Delivery", icon: Zap, desc: "Save thousands of hours on development with pre-built dashboard pages." },
               { title: "Enterprise Grade", icon: Shield, desc: "Secure, stable and used by 70,000+ developers for production apps." },
             ].map((feat, i) => (
               <div key={i} className="space-y-6 group">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600/10 to-indigo-600/10 border border-white/5 flex items-center justify-center text-blue-500 group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white transition-all duration-500 shadow-lg">
                     <feat.icon className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{feat.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed font-medium">{feat.desc}</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Pricing and Final CTA */}
      <section className="p-10 md:p-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/5 blur-[100px] rounded-full -mr-48 -mt-48" />
        <div className="bg-[#111111] rounded-[48px] border border-white/5 p-12 md:p-20 flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10">
          <div className="max-w-xl space-y-8 text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight">START BUILDING <br/><span className="text-blue-500">TODAY.</span></h2>
            <p className="text-lg text-gray-500 font-medium leading-relaxed">The professional dashboard kit trusted by designers and developers at the world's most innovative startups.</p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
               {['MUI 5.x', 'React 18', 'Dark Mode', '70k+ Users'].map(badge => (
                 <span key={badge} className="px-4 py-2 bg-white/5 rounded-xl text-[10px] font-black text-white uppercase tracking-widest border border-white/10">
                   {badge}
                 </span>
               ))}
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[40px] p-12 text-center w-full lg:w-[400px] shadow-2xl shadow-blue-600/20 group hover:scale-[1.02] transition-transform duration-500">
            <p className="text-white/60 text-xs font-black uppercase tracking-[0.3em] mb-4">The Best Deal</p>
            <h4 className="text-6xl font-black text-white mb-2">FREE</h4>
            <p className="text-white/80 text-sm font-bold mb-10 tracking-tight">Open Source Community Version</p>
            <button className="w-full py-5 bg-white text-blue-700 rounded-2xl font-black hover:bg-gray-100 transition-all shadow-xl uppercase text-xs tracking-[0.2em] active:scale-95">
              DOWNLOAD NOW
            </button>
            <p className="mt-6 text-[10px] text-white/40 font-bold uppercase tracking-widest">No credit card required</p>
          </div>
        </div>
      </section>

      {/* Footer / Brand Bar */}
      <div className="h-24 border-t border-white/5 bg-black flex items-center justify-center px-8">
        <div className="flex items-center space-x-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
           <span className="text-sm font-bold text-white tracking-widest uppercase">Creative Tim</span>
           <span className="text-sm font-bold text-white tracking-widest uppercase">Simmmple</span>
           <span className="text-sm font-bold text-white tracking-widest uppercase">MUI</span>
           <span className="text-sm font-bold text-white tracking-widest uppercase">React</span>
        </div>
      </div>
    </div>
  );
};

export default WebsitePreview;
