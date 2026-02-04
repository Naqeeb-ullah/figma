
import React from 'react';
import { Heart, Bookmark, ExternalLink, Maximize2, Layers, MousePointer2 } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="flex space-x-6 items-start">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center flex-shrink-0 shadow-xl overflow-hidden p-3">
            <img src="https://raw.githubusercontent.com/creativetimofficial/public-assets/master/logos/vision-ui-logo.png" alt="Vision Logo" className="w-full h-full object-contain filter brightness-0 invert" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Vision UI Dashboard React - MUI Dashboard (Free Version)</h1>
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <span className="flex items-center hover:text-white cursor-pointer transition-colors">
                Design file <ChevronDown className="w-3 h-3 ml-1" />
              </span>
              <span>•</span>
              <span className="flex items-center group cursor-pointer">
                <Heart className="w-4 h-4 mr-1 group-hover:fill-red-500 group-hover:text-red-500 transition-colors" />
                1.3k
              </span>
              <span>•</span>
              <span>70.3k users</span>
            </div>
            <div className="flex items-center space-x-3 pt-4">
              <button className="bg-[#18a0fb] hover:bg-[#0d8de9] text-white px-6 py-2.5 rounded-lg font-bold flex items-center transition-all transform hover:scale-[1.02] shadow-lg shadow-blue-500/20">
                Open in Figma
              </button>
              <button className="p-2.5 rounded-lg border border-gray-700 hover:border-gray-500 hover:bg-gray-800 transition-all">
                <Heart className="w-5 h-5" />
              </button>
              <button className="p-2.5 rounded-lg border border-gray-700 hover:border-gray-500 hover:bg-gray-800 transition-all">
                <Bookmark className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Figma Editor Simulation Frame */}
      <div className="relative group rounded-2xl overflow-hidden border border-gray-800 shadow-2xl bg-[#1e1e1e]">
        {/* Top bar of the 'Figma Editor' */}
        <div className="h-10 bg-[#2c2c2c] border-b border-black flex items-center justify-between px-4">
          <div className="flex items-center space-x-4">
            <div className="flex space-x-1.5">
               <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
               <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
               <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
            </div>
            <div className="flex items-center space-x-3 ml-4">
              <MousePointer2 className="w-3.5 h-3.5 text-gray-400" />
              <Layers className="w-3.5 h-3.5 text-gray-400" />
              <div className="h-4 w-px bg-gray-700 mx-1" />
              <span className="text-[10px] text-gray-400 font-medium">Vision UI Dashboard / Dashboard</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
             <div className="text-[10px] text-gray-400 font-bold bg-black/20 px-2 py-0.5 rounded">100%</div>
             <Maximize2 className="w-3.5 h-3.5 text-gray-400" />
          </div>
        </div>

        <div className="relative aspect-[16/9] w-full bg-[#121212] overflow-hidden">
          {/* Main Screenshot with Hover Effect */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-[1.02]" 
            style={{ backgroundImage: 'url(https://s3.amazonaws.com/creativetim_bucket/products/495/original/vision-ui-dashboard-react.jpg)' }}
          >
            <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
          </div>
          
          {/* Editor Overlay Elements */}
          <div className="absolute top-4 left-4 p-2 bg-blue-600/90 text-white rounded text-[10px] font-bold shadow-lg">
            Dashboard Frame
          </div>
          
          <button className="absolute bottom-6 right-6 p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-all transform hover:scale-110 hover:bg-white/20">
            <ExternalLink className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </section>
  );
};

const ChevronDown = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
);

export default Hero;
