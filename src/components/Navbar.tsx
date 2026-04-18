import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#portfolio' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`main-header ${scrolled ? 'scrolled' : ''} ${mobileMenuOpen ? 'bg-white h-screen flex flex-col' : ''}`}>
      <div className="container h-full">
        <div className="header-inner h-full">
          <a href="/" className="logo">
            ETHEREAL <span className="text-accent">PHOTO</span>
          </a>

          {/* Desktop Links */}
          <nav className="nav-links hidden md:flex">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href}>{link.name}</a>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden flex flex-col gap-1.5 z-[2000] p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className={`w-8 h-px bg-black transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-8 h-px bg-black ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-8 h-px bg-black transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>

          {/* Call to action (Desktop) */}
          <a href="#contact" className="btn-book hidden md:inline-block">Book Now</a>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden flex flex-col items-center justify-center gap-10 flex-1 pb-20">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-2xl font-serif tracking-widest text-black"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="btn-book mt-10 w-48 text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book Now
            </a>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
