import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section 
      className="hero-full"
      style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1529634597503-139d3726fed5?auto=format&fit=crop&q=80&w=2000")' }}
    >
      <div className="hero-overlay" />
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="text-accent uppercase tracking-[6px] text-xs font-semibold mb-6 block">Fields of Gold</span>
          <h1 className="leading-tight text-white mb-8">Capturing Your Purest Emotional Moments</h1>
          <p className="text-white/80 text-xl mb-12 font-light max-w-2xl mx-auto">
            Providing ethereal, editorial wedding photography focused on light, connection, and honest documentation.
          </p>
          <div className="flex gap-6 justify-center">
            <a href="#portfolio" className="btn-book !bg-accent !text-black font-bold">Explore Gallery</a>
            <a href="#contact" className="btn-book !bg-transparent border border-white hover:!bg-white hover:!text-black">Book Your Date</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
