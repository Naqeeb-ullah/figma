
import React from 'react';

interface TabsProps {
  activeTab: 'about' | 'website' | 'preview' | 'comments';
  onTabChange: (tab: 'about' | 'website' | 'preview' | 'comments') => void;
}

const Tabs: React.FC<TabsProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="flex items-center space-x-8 border-b border-gray-800 mb-8 sticky top-14 bg-[#121212]/80 backdrop-blur-md z-40">
      <button 
        onClick={() => onTabChange('about')}
        className={`pb-4 text-sm font-semibold transition-colors relative ${activeTab === 'about' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
      >
        About
        {activeTab === 'about' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"></div>}
      </button>
      <button 
        onClick={() => onTabChange('website')}
        className={`pb-4 text-sm font-semibold transition-colors relative ${activeTab === 'website' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
      >
        Website <span className="ml-1 text-[10px] bg-indigo-600/30 text-indigo-400 px-1.5 py-0.5 rounded uppercase">Landing Page</span>
        {activeTab === 'website' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"></div>}
      </button>
      <button 
        onClick={() => onTabChange('preview')}
        className={`pb-4 text-sm font-semibold transition-colors relative ${activeTab === 'preview' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
      >
        Live Preview <span className="ml-1 text-[10px] bg-blue-600/30 text-blue-400 px-1.5 py-0.5 rounded uppercase">Dashboard</span>
        {activeTab === 'preview' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"></div>}
      </button>
      <button 
        onClick={() => onTabChange('comments')}
        className={`pb-4 text-sm font-semibold transition-colors relative ${activeTab === 'comments' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
      >
        Comments <span className="ml-1 text-xs opacity-60">7</span>
        {activeTab === 'comments' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"></div>}
      </button>
    </div>
  );
};

export default Tabs;
