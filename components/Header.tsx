
import React, { useState } from 'react';
import { Bars3Icon, XMarkIcon } from './Icons';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#practice-areas', text: 'Practice Areas' },
    { href: '#proven-results', text: 'Proven Results' },
    { href: '#testimonials', text: 'Testimonials' },
    { href: '#faq', text: 'FAQ' },
    { href: '#contact-us', text: 'Contact Us' },
  ];

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50 border-b border-slate-800">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl md:text-2xl font-bold">
            <a href="#">Houston Truck Accident Lawyers</a>
          </div>
          <nav className="hidden md:flex items-center gap-4">
             <a 
                href="#form-container"
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-colors duration-300"
              >
                Get Free Help Now
              </a>
          </nav>
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <XMarkIcon className="w-8 h-8" />
              ) : (
                <Bars3Icon className="w-8 h-8" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <div 
        className={`fixed inset-0 z-40 bg-slate-900/95 backdrop-blur-lg transition-transform duration-300 ease-in-out md:hidden ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="container mx-auto px-6 pt-24 pb-12 text-center h-full flex flex-col">
            <nav className="flex flex-col gap-6">
                {navLinks.map(link => (
                    <a 
                        key={link.href} 
                        href={link.href} 
                        className="text-2xl font-semibold text-slate-200 hover:text-red-500 transition-colors"
                        onClick={handleLinkClick}
                    >
                        {link.text}
                    </a>
                ))}
            </nav>
            <div className="mt-auto">
                 <a 
                    href="#form-container"
                    onClick={handleLinkClick}
                    className="w-full block bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-lg shadow-lg text-lg"
                  >
                    Get Free Case Review
                  </a>
            </div>
        </div>
      </div>
    </>
  );
};

export default Header;
