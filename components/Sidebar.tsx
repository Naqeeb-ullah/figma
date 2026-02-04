
import React from 'react';
import { Share2, Twitter, Facebook, Link2, Info } from 'lucide-react';

const Sidebar: React.FC = () => {
  const tags = [
    '#2022', '#admin', '#dashboard', '#dashboard admin', 
    '#design system', '#free', '#freebie', '#material ui', 
    '#mui', '#simmmple', '#trending', '#ui kit'
  ];

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Tags</h4>
        <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <span key={tag} className="text-sm text-gray-400 hover:text-white cursor-pointer hover:bg-gray-800 px-1 rounded transition-colors">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Share</h4>
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-full border border-gray-800 hover:bg-gray-800 transition-colors">
            <Link2 className="w-4 h-4 text-gray-400" />
          </button>
          <button className="p-2 rounded-full border border-gray-800 hover:bg-gray-800 transition-colors">
            <Twitter className="w-4 h-4 text-gray-400" />
          </button>
          <button className="p-2 rounded-full border border-gray-800 hover:bg-gray-800 transition-colors">
            <Facebook className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      <div className="pt-6 border-t border-gray-800">
        <div className="flex items-center space-x-3 group cursor-pointer">
          <div className="w-10 h-10 bg-[#18a0fb] rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
            </svg>
          </div>
          <span className="text-blue-400 font-medium group-hover:underline">For Figma</span>
        </div>
      </div>

      <div className="space-y-2 text-sm text-gray-500 pt-6 border-t border-gray-800">
        <div className="flex justify-between">
          <span>Last updated</span>
          <span className="text-gray-300">4 years ago</span>
        </div>
        <div className="flex justify-between">
          <span>Licensed under</span>
          <span className="text-gray-300 hover:underline cursor-pointer">CC BY 4.0</span>
        </div>
      </div>
      
      <div className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-xl">
        <div className="flex items-start space-x-3">
          <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-blue-200 leading-relaxed">
            Use the Gemini Assistant in the bottom right corner to learn more about this dashboard or get help integrating it into your project!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
