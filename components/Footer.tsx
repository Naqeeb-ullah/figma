
import React from 'react';

const footerData = [
  {
    title: 'Explore',
    links: ['Social media templates', 'Web ad templates', 'Instagram templates', 'LinkedIn templates', 'Facebook templates', 'YouTube templates', 'Card templates']
  },
  {
    title: 'Popular searches',
    links: ['Portfolio templates', 'Resume templates', 'Website templates', 'Mobile app templates', 'Presentations', 'Device mockups', 'Team meetings']
  },
  {
    title: 'Recommended',
    links: ['Calendar templates', 'Data templates', 'Accessibility tools', 'Fonts & typography', 'Design inspiration', 'Development plugins', 'Strategic planning']
  },
  {
    title: 'Top categories',
    links: ['Design tools', 'Libraries', 'Education', 'Whiteboarding', 'Visual assets', 'Illustrations']
  }
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#121212] border-t border-gray-800 pt-20 pb-12 px-8">
      <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
        {footerData.map((col) => (
          <div key={col.title} className="space-y-4">
            <h5 className="font-bold text-sm text-white mb-6 uppercase tracking-widest">{col.title}</h5>
            <ul className="space-y-3">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-[13px]">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-[1200px] mx-auto border-t border-gray-800 pt-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col space-y-6">
            <div className="flex items-center space-x-2 text-2xl font-bold text-white">
              <span>Figma</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
              <span>© 2024 Figma, Inc.</span>
              <a href="#" className="hover:text-white">• Site map</a>
              <a href="#" className="hover:text-white">• Community guidelines</a>
              <a href="#" className="hover:text-white">• Terms of service</a>
            </div>
          </div>
          <button className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-gray-800 transition-colors">
            <span className="text-gray-400 font-bold">?</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
