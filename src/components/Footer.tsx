import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="main-footer" style={{ backgroundColor: '#0F0F0F', color: '#E5E5E5' }}>
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 className="logo text-white mb-6" style={{ color: '#E2C08D' }}>
              ETHEREAL <span style={{ color: '#FFFFFF' }}>PHOTO</span>
            </h3>
            <p className="text-sm leading-loose" style={{ color: '#A0A0A0' }}>
              Capturing the raw beauty and emotional essence of your most significant milestones. Modern photography for souls in love.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg mb-6 font-serif" style={{ color: '#E2C08D' }}>Quick Links</h4>
            <ul className="flex flex-col gap-4 text-sm">
              <li><a href="/" className="hover:text-white transition-colors" style={{ color: '#E5E5E5' }}>Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors" style={{ color: '#E5E5E5' }}>About</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors" style={{ color: '#E5E5E5' }}>Portfolio</a></li>
              <li><a href="#services" className="hover:text-white transition-colors" style={{ color: '#E5E5E5' }}>Services</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg mb-6 font-serif" style={{ color: '#E2C08D' }}>Contact Info</h4>
            <ul className="flex flex-col gap-4 text-sm" style={{ color: '#E5E5E5' }}>
              <li>London, United Kingdom</li>
              <li>+44 (0) 20 7946 0958</li>
              <li>hello@etherealphoto.com</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg mb-6 font-serif" style={{ color: '#E2C08D' }}>Follow Us</h4>
            <div className="flex gap-4 mt-2">
              <a href="#" className="hover:text-white" style={{ color: '#E5E5E5' }}>Instagram</a>
              <a href="#" className="hover:text-white" style={{ color: '#E5E5E5' }}>Facebook</a>
              <a href="#" className="hover:text-white" style={{ color: '#E5E5E5' }}>Pinterest</a>
            </div>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-white/5 text-center text-xs tracking-widest uppercase" style={{ color: '#666666' }}>
          © 2026 Ethereal Photo Studio. Crafted with Passion.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
