import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';

function App() {
  return (
    <div className="app">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        
        {/* Services Section */}
        <section id="services" className="section-padding bg-white">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl mb-4">Our Photography Services</h2>
              <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
              <p className="text-muted leading-relaxed">
                From intimate elopements to grand celebrations, we provide professional coverage tailored to your unique journey.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* Weddings */}
              <div className="service-card !p-0 !text-left overflow-hidden bg-white shadow-xl">
                <div className="h-64 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800" alt="Weddings" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
                <div className="p-10">
                  <h3 className="mb-4 text-2xl font-serif">Weddings</h3>
                  <p className="text-muted mb-8 text-sm leading-relaxed">Full-day editorial coverage focusing on the grand moments and the silent beauty in between.</p>
                  <a href="#contact" className="text-accent text-[10px] font-bold tracking-[3px] border-b border-accent pb-1">INQUIRE</a>
                </div>
              </div>

              {/* Engagements */}
              <div className="service-card !p-0 !text-left overflow-hidden bg-white shadow-xl">
                <div className="h-64 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1529634597503-139d3726fed5?auto=format&fit=crop&q=80&w=800" alt="Engagements" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
                <div className="p-10">
                  <h3 className="mb-4 text-2xl font-serif">Engagements</h3>
                  <p className="text-muted mb-8 text-sm leading-relaxed">A cinematic portrait session designed to capture the unique rhythm of your bond before the big day.</p>
                  <a href="#contact" className="text-accent text-[10px] font-bold tracking-[3px] border-b border-accent pb-1">INQUIRE</a>
                </div>
              </div>

              {/* Portraits */}
              <div className="service-card !p-0 !text-left overflow-hidden bg-white shadow-xl">
                <div className="h-64 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800" alt="Portraits" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
                <div className="p-10">
                  <h3 className="mb-4 text-2xl font-serif">Portraits</h3>
                  <p className="text-muted mb-8 text-sm leading-relaxed">Individual fine-art sessions focused on depth, personality, and the play of natural light.</p>
                  <a href="#contact" className="text-accent text-[10px] font-bold tracking-[3px] border-b border-accent pb-1">INQUIRE</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Portfolio />
        
        {/* Simple Stats/Counter section */}
        <section className="bg-gray-100 py-20 text-center">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
              <div>
                <h4 className="text-4xl text-accent mb-2">150+</h4>
                <p className="uppercase text-[10px] tracking-widest text-[#888]">Weddings Shot</p>
              </div>
              <div>
                <h4 className="text-4xl text-accent mb-2">12</h4>
                <p className="uppercase text-[10px] tracking-widest text-[#888]">Countries</p>
              </div>
              <div>
                <h4 className="text-4xl text-accent mb-2">5k</h4>
                <p className="uppercase text-[10px] tracking-widest text-[#888]">Moments Captured</p>
              </div>
              <div>
                <h4 className="text-4xl text-accent mb-2">100%</h4>
                <p className="uppercase text-[10px] tracking-widest text-[#888]">Happy Couples</p>
              </div>
            </div>
          </div>
        </section>

        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
