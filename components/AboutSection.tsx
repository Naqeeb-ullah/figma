
import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <div className="space-y-12 text-gray-300 leading-relaxed">
      <div className="space-y-6">
        <p>
          Most trendiest, complex and innovative Dashboard Made by <span className="text-blue-400 hover:underline cursor-pointer">Creative Tim</span> & <span className="text-blue-400 hover:underline cursor-pointer">Simmmple</span>. Check our latest Free ReactJS Dashboard based on Material UI.
        </p>
        <p>
          Designed for those who like modern UI elements and beautiful websites. Made of hundred of elements, designed blocks and fully coded pages, Vision UI Dashboard is ready to help you create stunning websites and webapps.
        </p>
        <p>
          We created many examples for pages like Sign In, Profile and so on. Just choose between a Basic Design, an illustration or a cover and you are good to go!
        </p>
      </div>

      <div className="space-y-2">
        <a href="https://www.creative-tim.com/product/vision-ui-dashboard-react" target="_blank" rel="noopener noreferrer" className="block text-blue-400 font-semibold hover:underline">Free Code Version</a>
        <a href="https://www.creative-tim.com/learning-lab/vision-ui-dashboard-react/overview/vision-ui" target="_blank" rel="noopener noreferrer" className="block text-blue-400 font-semibold hover:underline">Documentation</a>
        <a href="https://demos.creative-tim.com/vision-ui-dashboard-react/#/dashboard" target="_blank" rel="noopener noreferrer" className="block text-blue-400 font-semibold hover:underline">Live Preview</a>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-bold text-white">Socials</h4>
        <div className="space-y-1">
          <p>Follow Simmmple on <span className="text-blue-400 hover:underline cursor-pointer">Instagram</span>!</p>
          <p>Follow Creative Tim on <span className="text-blue-400 hover:underline cursor-pointer">Instagram</span>!</p>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-bold text-white">Preview</h4>
        <div className="aspect-video w-full bg-[#1e1e1e] rounded-xl flex items-center justify-center border border-gray-800 overflow-hidden relative group">
           <img src="https://raw.githubusercontent.com/creativetimofficial/public-assets/master/vision-ui-dashboard-react/vision-ui-dashboard-react.jpg" alt="Preview" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
           <div className="absolute bottom-4 right-4 p-2 bg-black/60 rounded-lg">
             <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
