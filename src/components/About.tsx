import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="section-padding bg-[#FAFAF8]">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          {/* Visual Side */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="aspect-[4/5] bg-gray-200 shadow-2xl relative z-10 overflow-hidden"
            >
              <img 
                src="/artist.png" 
                alt="The Photographer" 
                className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000"
              />
            </motion.div>
            
            {/* Design Element */}
            <div className="absolute top-10 -right-10 w-full h-full border-[10px] border-accent/10 -z-0 hidden lg:block" />
            
            <div className="absolute -bottom-10 right-10 bg-white p-8 shadow-xl hidden md:block z-20 max-w-xs">
              <span className="text-accent text-[40px] font-serif leading-none italic">"</span>
              <p className="text-xs tracking-widest leading-relaxed text-gray-500 italic -mt-4">
                Creating art out of the everyday, and heirlooms out of the fleeting. Every frame is a page of your soul.
              </p>
            </div>
          </div>

          {/* Text Side */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-accent uppercase tracking-[4px] text-xs font-semibold mb-6 block">The Artist</span>
              <h2 className="text-5xl md:text-6xl mb-12">Meet Julianne</h2>
              
              <div className="space-y-8 text-muted leading-relaxed">
                <p>
                  I’m a London-based photographer with a heart for travel and a deep-seated passion for honest, editorial storytelling. My journey began with a vintage film camera and a fascination for how light could transform a simple look into a monumental moment.
                </p>
                <p>
                  Specializing in high-end weddings, I’ve spent the last decade documenting over 200 love stories across four continents. My approach is minimalist and unobtrusive—I believe the best photos happen when you’re fully present in your joy, not performing for the lens.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-12 mt-16 pb-12 border-b border-gray-200">
                <div>
                  <h4 className="text-2xl font-serif text-black mb-2">12+</h4>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">Years of Craft</p>
                </div>
                <div>
                  <h4 className="text-2xl font-serif text-black mb-2">85+</h4>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">Destination Trips</p>
                </div>
              </div>

              <div className="mt-12 flex items-center gap-12">
                 <a href="#contact" className="btn-book">Work With Me</a>
                 <div className="flex gap-4">
                    <span className="w-8 h-px bg-accent self-center" />
                    <span className="text-[10px] uppercase tracking-widest font-medium">As seen in VOGUE</span>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
