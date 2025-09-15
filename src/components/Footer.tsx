import React from 'react';
import { Instagram, Twitter, Youtube, Mail } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    servicios: [
      { name: 'Basic VIP', href: '#services' },
      { name: 'Pro VIP', href: '#services' },
      { name: 'Elite VIP', href: '#services' },
      { name: 'Ultimate Transformation', href: '#services' }
    ],
    recursos: [
      { name: 'Blog', href: '#blog' },
      { name: 'Testimonios', href: '#results' },
      { name: 'Sobre Sergi', href: '#about' },
      { name: 'Contacto', href: '#contact' }
    ],
    legal: [
      { name: 'Política de Privacidad', href: '#' },
      { name: 'Términos y Condiciones', href: '#' },
      { name: 'Política de Cookies', href: '#' },
      { name: 'Política de Reembolso', href: '#' }
    ]
  };

  return (
    <footer className="bg-gradient-to-b from-black to-gray-900 border-t border-gold/20">
      <div className="container mx-auto px-4">
        {/* Main Footer */}
        <div className="py-12">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-2 mb-6">
                <div className="bg-gold p-2 rounded-lg">
                  <img 
                    src="/corona_belegend-removebg-preview.png" 
                    alt="Corona Belegend" 
                    className="w-6 h-6 brightness-0"
                  />
                </div>
                <span className="text-2xl font-bold text-gold">SERGI CONSTANCE</span>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                Transformando vidas a través del Elite Coaching. 
                Llevando atletas al siguiente nivel desde 2008.
              </p>

              {/* Social Links */}
              <div className="flex space-x-4">
                <a href="#" className="bg-gray-700 p-3 rounded-full hover:bg-gold/20 transition-colors duration-300 group">
                  <Instagram className="w-5 h-5 text-gray-400 group-hover:text-gold" />
                </a>
                <a href="#" className="bg-gray-700 p-3 rounded-full hover:bg-gold/20 transition-colors duration-300 group">
                  <Twitter className="w-5 h-5 text-gray-400 group-hover:text-gold" />
                </a>
                <a href="#" className="bg-gray-700 p-3 rounded-full hover:bg-gold/20 transition-colors duration-300 group">
                  <Youtube className="w-5 h-5 text-gray-400 group-hover:text-gold" />
                </a>
                <a href="#" className="bg-gray-700 p-3 rounded-full hover:bg-gold/20 transition-colors duration-300 group">
                  <Mail className="w-5 h-5 text-gray-400 group-hover:text-gold" />
                </a>
              </div>
            </div>

            {/* Services Links */}
            <div>
              <h4 className="text-lg font-bold text-gold mb-6">Servicios VIP</h4>
              <ul className="space-y-3">
                {footerLinks.servicios.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-gray-300 hover:text-gold transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h4 className="text-lg font-bold text-gold mb-6">Recursos</h4>
              <ul className="space-y-3">
                {footerLinks.recursos.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-gray-300 hover:text-gold transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="text-lg font-bold text-gold mb-6">Legal</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-gray-300 hover:text-gold transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gold/20">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Sergi Constance VIP Coaching. Todos los derechos reservados.
            </p>
            
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <span className="text-gray-400 text-sm">Sígueme:</span>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">
                @sergiconstance
              </a>
              <span className="text-gold text-sm font-semibold">
                🔥 IFBB Pro Internacional
              </span>
            </div>
          </div>
        </div>

        {/* Achievement Banner */}
        <div className="py-4 bg-gradient-to-r from-gold/5 to-gold/10 rounded-lg mb-4">
          <div className="text-center">
            <p className="text-gold font-semibold text-sm">
              🏆 IFBB Pro | 🥇 WBFF Champion | 📰 +10 Portadas Internacionales | 💪 Mr. Olympia Top 12
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;