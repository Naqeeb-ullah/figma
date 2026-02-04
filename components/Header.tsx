
import React from 'react';
import { Search, Globe, ChevronDown, User } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="h-14 border-b border-gray-800 bg-[#121212] flex items-center justify-between px-4 sticky top-0 z-50">
      <div className="flex items-center space-x-6">
        <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-white p-1">
          <img src="https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg" alt="Figma Logo" className="w-full h-full object-contain" />
        </div>
        <div className="flex items-center text-gray-400 space-x-2 text-sm hover:text-white cursor-pointer group">
          <Globe className="w-4 h-4" />
          <span className="font-medium">Browse</span>
        </div>
      </div>

      <div className="flex-1 max-w-2xl px-8 hidden md:block">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search community" 
            className="w-full bg-[#1e1e1e] border border-transparent focus:border-blue-600 focus:outline-none rounded-full h-9 pl-10 pr-4 text-sm transition-all"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button className="text-gray-400 hover:text-white">
          <Search className="w-5 h-5 md:hidden" />
        </button>
        <button className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors">
          Publish
        </button>
        <div className="flex items-center space-x-1 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>
    </header>
  );
};

export default Header;
