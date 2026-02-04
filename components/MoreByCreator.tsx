
import React from 'react';
import { Heart, User, ChevronRight } from 'lucide-react';
import { ProductCard } from '../types';

const products: ProductCard[] = [
  {
    id: '1',
    title: 'Purity UI Dashboard - Chakra...',
    author: 'Simmmple',
    thumbnail: 'https://s3.amazonaws.com/creativetim_bucket/products/434/original/purity-ui-dashboard.jpg',
    isFree: true,
    likes: '1.3k',
    users: '93.2k',
    type: 'chakra'
  },
  {
    id: '2',
    title: 'Horizon UI - Trendiest Open...',
    author: 'Simmmple',
    thumbnail: 'https://raw.githubusercontent.com/creativetimofficial/public-assets/master/horizon-ui-chakra/horizon-ui-chakra.jpg',
    isFree: true,
    likes: '1.5k',
    users: '90.7k',
    type: 'horizon'
  },
  {
    id: '3',
    title: 'Venus - Dashboard Builder...',
    author: 'Simmmple',
    thumbnail: 'https://raw.githubusercontent.com/creativetimofficial/public-assets/master/venus-design-system-pro/venus-design-system-pro.jpg',
    isFree: true,
    likes: '861',
    users: '49.8k',
    type: 'venus'
  }
];

const MoreByCreator: React.FC = () => {
  return (
    <section className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">More by this creator</h3>
        <button className="text-blue-400 hover:text-blue-300 flex items-center text-sm font-semibold group">
          View all <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.id} className="group cursor-pointer">
            <div className="aspect-[1.6] rounded-xl overflow-hidden mb-3 border border-gray-800 bg-[#1e1e1e] relative shadow-lg">
              <img src={product.thumbnail} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              {product.isFree && (
                <div className="absolute top-2 left-2 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                  Free
                </div>
              )}
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm truncate group-hover:text-blue-400 transition-colors">{product.title}</h4>
              <div className="flex items-center justify-between text-[11px] text-gray-500">
                <span>by {product.author}</span>
                <div className="flex items-center space-x-3">
                  <span className="flex items-center">
                    <Heart className="w-3 h-3 mr-1" />
                    {product.likes}
                  </span>
                  <span className="flex items-center">
                    <User className="w-3 h-3 mr-1" />
                    {product.users}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MoreByCreator;
