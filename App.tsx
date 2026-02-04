
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Tabs from './components/Tabs';
import AboutSection from './components/AboutSection';
import Sidebar from './components/Sidebar';
import MoreByCreator from './components/MoreByCreator';
import CommentsSection from './components/CommentsSection';
import Footer from './components/Footer';
import GeminiAssistant from './components/GeminiAssistant';
import DashboardPreview from './components/DashboardPreview';
import WebsitePreview from './components/WebsitePreview';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'about' | 'website' | 'preview' | 'comments'>('about');

  return (
    <div className="min-h-screen flex flex-col bg-[#121212] text-gray-200">
      <Header />
      
      <main className="flex-grow max-w-[1200px] mx-auto px-4 md:px-8 pt-6 pb-20">
        <nav className="flex items-center space-x-2 text-sm text-gray-400 mb-6">
          <span className="hover:text-white cursor-pointer">🏠</span>
          <span>›</span>
          <span className="hover:text-white cursor-pointer">Software development</span>
        </nav>

        <Hero />

        <div className="mt-12 flex flex-col lg:flex-row gap-12">
          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
            
            {activeTab === 'about' && <AboutSection />}
            {activeTab === 'website' && <WebsitePreview />}
            {activeTab === 'preview' && <DashboardPreview />}
            {activeTab === 'comments' && <CommentsSection />}
            
            <hr className="border-gray-800 my-16" />
            
            <MoreByCreator />
            
            <hr className="border-gray-800 my-16" />
            
            {(activeTab === 'about' || activeTab === 'website' || activeTab === 'preview') && (
              <section id="comments-anchor">
                <h3 className="text-xl font-bold mb-8">Comments</h3>
                <CommentsSection />
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:w-[320px] flex-shrink-0">
            <Sidebar />
          </aside>
        </div>
      </main>

      <Footer />
      
      <GeminiAssistant />
    </div>
  );
};

export default App;
