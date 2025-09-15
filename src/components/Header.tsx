import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-black/95 backdrop-blur-xl shadow-lg border-b border-gold/20' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-gold p-2 rounded-lg">
              <img 
                src="/corona_belegend-removebg-preview.png" 
                alt="Corona Belegend" 
                className="w-7 h-7 brightness-0"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black text-gold tracking-tight">
                SERGI CONSTANCE
              </span>
              <span className="text-xs font-medium text-white tracking-wider uppercase">
                Elite Coaching
              </span>
            </div>
          </div>

          {/* CTA Button */}
          <div className="flex items-center">
            <button className="bg-gold hover:bg-yellow-400 text-black px-8 py-3 rounded-full font-bold transition-all duration-300 transform hover:scale-105">
              EMPIEZA AHORA
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;