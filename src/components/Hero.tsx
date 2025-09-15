import React, { useEffect, useState } from 'react';
import { ArrowRight, Star, Award } from 'lucide-react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-0">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/sg foto 1 copy copy copy.jpeg"
          alt="Sergi Constance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 md:py-0">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            
            {/* Left Column - Text Content */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              {/* Credibility Badge */}
              <div className="inline-flex items-center bg-gold/20 backdrop-blur-sm border border-gold/50 rounded-full px-6 py-2 mb-8">
                <img 
                  src="/corona_belegend-removebg-preview.png" 
                  alt="Corona Belegend" 
                  className="w-5 h-5 mr-2"
                />
                <span className="text-gold font-semibold text-sm tracking-wide">IFBB Pro • WBFF Champion</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 lg:mb-6 leading-tight">
                <span className="block text-gold mb-4">
                  ELITE
                </span>
                <span className="block text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                  COACHING
                </span>
              </h1>
              
              {/* Subtitle */}
              <p className="text-lg sm:text-xl md:text-2xl text-gold font-bold mb-8 lg:mb-12">
                Transformación de Elite
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center lg:justify-start items-center mb-8 lg:mb-12">
                <button className="bg-gold hover:bg-yellow-400 text-black px-8 sm:px-12 py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center w-full sm:w-auto justify-center">
                  Empieza Ahora
                  <ArrowRight className="ml-3 w-5 h-5" />
                </button>
                
                <button 
                  className="border-2 border-gold text-gold px-8 sm:px-12 py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold hover:bg-gold hover:text-black transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
                >
                  Ver Resultados
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 sm:gap-6">
                <div className="bg-black/40 backdrop-blur-sm border border-gold/30 rounded-xl p-3 sm:p-6 text-center">
                  <Star className="w-6 h-6 text-gold mx-auto mb-3" />
                  <div className="text-xl sm:text-2xl font-black text-gold mb-1">10+</div>
                  <div className="text-white text-xs sm:text-sm font-medium">Portadas</div>
                </div>
                
                <div className="bg-black/40 backdrop-blur-sm border border-gold/30 rounded-xl p-3 sm:p-6 text-center">
                  <img 
                    src="/corona_belegend-removebg-preview.png" 
                    alt="Corona Belegend" 
                    className="w-6 h-6 mx-auto mb-3"
                  />
                  <div className="text-xl sm:text-2xl font-black text-gold mb-1">12</div>
                  <div className="text-white text-xs sm:text-sm font-medium">Top Olympia</div>
                </div>
                
                <div className="bg-black/40 backdrop-blur-sm border border-gold/30 rounded-xl p-3 sm:p-6 text-center">
                  <Award className="w-6 h-6 text-gold mx-auto mb-3" />
                  <div className="text-xl sm:text-2xl font-black text-gold mb-1">1000+</div>
                  <div className="text-white text-xs sm:text-sm font-medium">Transformaciones</div>
                </div>
              </div>
            </div>

            {/* Right Column - YouTube Video Integrado */}
            <div className="relative order-1 lg:order-2">
              <div className="relative bg-black/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border-2 border-gold/30 shadow-2xl">
                {/* Video Title */}
                <div className="text-center mb-4 sm:mb-6">
                  <h3 className="text-lg sm:text-2xl font-black text-gold mb-2">Mi Transformación Completa</h3>
                  <p className="text-sm sm:text-base text-white font-medium">De principiante a IFBB Pro y Actor de Hollywood</p>
                </div>

                {/* Video Container */}
                <div className="relative aspect-video rounded-xl overflow-hidden shadow-xl">
                  <iframe
                    src="https://www.youtube.com/embed/UFDfl-9b2G8?rel=0&modestbranding=1&showinfo=0&autoplay=1&mute=1"
                    title="Sergi Constance - Mi Transformación Completa"
                    className="w-full h-full border-0"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>

                {/* Video Description */}
                <div className="mt-4 sm:mt-6 text-center">
                  <p className="text-gray-300 text-xs sm:text-sm mb-4">
                    ⏱️ 2:47 min • 🔥 La historia completa de mi transformación
                  </p>
                  
                  {/* Video Stats */}
                  <div className="flex justify-center space-x-4 sm:space-x-8">
                    <div className="text-center">
                      <div className="text-gold font-black text-sm sm:text-lg">500K+</div>
                      <div className="text-gray-400 text-xs">Views</div>
                    </div>
                    <div className="text-center">
                      <div className="text-gold font-black text-sm sm:text-lg">98%</div>
                      <div className="text-gray-400 text-xs">Likes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-gold font-black text-sm sm:text-lg">2.5K</div>
                      <div className="text-gray-400 text-xs">Comments</div>
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-3 -left-3 bg-gold rounded-full p-2">
                  <Star className="w-4 h-4 text-black" />
                </div>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gold/10 rounded-2xl blur-xl -z-10"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;