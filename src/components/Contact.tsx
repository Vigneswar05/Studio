import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="section-padding bg-[#111111] relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[120%] bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center brightness-[0.2] grayscale opacity-40 z-0" />
      
      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row bg-white overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.5)]">
          {/* Visual Side */}
          <div className="lg:w-1/2 relative min-h-[400px]">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200")' }}
            >
              <div className="absolute inset-0 bg-black/20" />
            </div>
            <div className="absolute bottom-10 left-10 text-white">
              <h3 className="text-3xl font-serif mb-2">Let's Talk.</h3>
              <p className="text-sm tracking-widest opacity-80">Available Worldwide — 2026/27</p>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-1/2 p-12 md:p-20 bg-white relative overflow-hidden">
            {/* Artistic Watermark */}
            <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[url('https://images.unsplash.com/photo-1519225495810-7517c339ee81?auto=format&fit=crop&q=80&w=800')] bg-contain bg-no-repeat opacity-[0.03] grayscale pointer-events-none" />
            
            <span className="text-accent uppercase tracking-[4px] text-xs font-semibold mb-6 block relative z-10">Inquiry</span>
            <h2 className="text-4xl font-serif mb-10 text-black relative z-10">Contact Us</h2>
            
            <form className="space-y-8 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Name</label>
                  <input type="text" className="border-b border-gray-200 py-2 outline-none focus:border-accent transition-colors text-sm" placeholder="Your Name" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Email</label>
                  <input type="email" className="border-b border-gray-200 py-2 outline-none focus:border-accent transition-colors text-sm" placeholder="Your Email" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Date & Location</label>
                <input type="text" className="border-b border-gray-200 py-2 outline-none focus:border-accent transition-colors text-sm" placeholder="MM/DD/YYYY - Location" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Tell us your story</label>
                <textarea rows={4} className="border-b border-gray-200 py-2 outline-none focus:border-accent transition-colors text-sm resize-none" placeholder="We'd love to hear more..." />
              </div>

              <button className="btn-book w-full mt-6 !rounded-none !bg-black hover:!bg-accent">
                Send Message
              </button>
            </form>

            <div className="mt-16 pt-10 border-t border-gray-100 grid grid-cols-2 gap-8 text-xs">
               <div className="flex flex-col gap-2">
                  <span className="font-bold tracking-widest uppercase text-[10px] text-gray-400">Direct</span>
                  <p>hello@etherealphoto.com</p>
                  <p>+44 20 7946 0958</p>
               </div>
               <div className="flex flex-col gap-2">
                  <span className="font-bold tracking-widest uppercase text-[10px] text-gray-400">Social</span>
                  <div className="flex gap-4">
                    <a href="#" className="hover:text-accent">Instagram</a>
                    <a href="#" className="hover:text-accent">Pinterest</a>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
