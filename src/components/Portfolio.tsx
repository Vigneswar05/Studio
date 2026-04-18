import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Weddings', 'Engagements', 'Portraits'];

  const items = [
    { url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1000', category: 'Weddings', title: 'Tuscany Romance' },
    { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000', category: 'Weddings', title: 'The Lake Como Union' },
    { url: 'https://images.unsplash.com/photo-1529634597503-139d3726fed5?auto=format&fit=crop&q=80&w=1000', category: 'Engagements', title: 'Fields of Gold' },
    { url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000', category: 'Portraits', title: 'Natural Light' },
    { url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1000', category: 'Weddings', title: 'Parisian Vows' },
    { url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000', category: 'Portraits', title: 'Studio Session' },
  ];

  const filteredItems = filter === 'All' ? items : items.filter(item => item.category === filter);

  return (
    <section id="portfolio" className="section-padding bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <span className="text-accent uppercase tracking-[4px] text-xs font-semibold mb-4 block">Portfolio</span>
          <h2 className="text-4xl md:text-5xl mb-12">Collections</h2>
          
          <div className="flex justify-center gap-8 mb-16 border-b border-gray-100 pb-6 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-[11px] uppercase tracking-[2px] transition-all relative pb-2 ${
                  filter === cat ? 'text-accent font-semibold' : 'text-gray-400 hover:text-black'
                }`}
              >
                {cat}
                {filter === cat && (
                  <motion.div 
                    layoutId="underline" 
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-accent" 
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredItems.map((item, i) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6 }}
                className="group relative aspect-[4/5] overflow-hidden bg-gray-100"
              >
                <img 
                  src={item.url} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-8 text-center">
                   <span className="text-accent text-[10px] uppercase tracking-[3px] mb-4">{item.category}</span>
                   <h3 className="text-white text-xl font-serif mb-6">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
