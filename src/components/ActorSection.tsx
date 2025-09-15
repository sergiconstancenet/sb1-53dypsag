import React, { useEffect, useRef, useState } from 'react';
import { Film, Star, Award, Play, Camera } from 'lucide-react';

const ActorSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Auto-play video when section becomes visible
          if (videoRef.current) {
            videoRef.current.play().catch(console.log);
          }
        } else {
          // Pause video when section is not visible
          if (videoRef.current) {
            videoRef.current.pause();
          }
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center bg-gold/20 backdrop-blur-sm border border-gold/50 rounded-full px-6 py-2 mb-6">
            <Film className="w-5 h-5 text-gold mr-2" />
            <span className="text-gold font-semibold text-sm">CARRERA CINEMATOGRÁFICA</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black mb-6 text-white">
            Zeus en Justice League
            <span className="block text-2xl md:text-3xl text-gold font-light mt-2">
              Del Olimpo del Fitness al Olimpo de los Dioses
            </span>
          </h2>
        </div>

        <div className={`max-w-6xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-gold/20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              
              {/* Movie Poster/Image */}
              <div className="relative">
                {/* Video Container */}
                <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl border-2 border-gold/30">
                  <video
                    ref={videoRef}
                    src="https://sergiconstance-9fn0dyoiqm.live-website.com/wp-content/uploads/2025/09/Corto-Sergi-Zeus-Video-Demo.mov"
                    className="w-full h-full object-cover object-center"
                    controls
                    muted
                    loop
                    playsInline
                    poster="https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
                    preload="metadata"
                    style={{ objectFit: 'cover' }}
                  >
                    Tu navegador no soporta el elemento de video.
                  </video>
                  
                  {/* Video Overlay Info */}
                  <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-sm rounded-lg p-3 border border-gold/30">
                    <div className="flex items-center space-x-2">
                      <Play className="w-4 h-4 text-gold" />
                      <span className="text-white text-sm font-bold">Sergi Constance Interpretando a Zeus</span>
                    </div>
                  </div>
                </div>

                <div className="absolute top-4 left-4 bg-gold/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-black font-bold text-sm">DC UNIVERSE</span>
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-3xl font-black text-gold mb-4">
                  Justice League (2017 & 2021)
                </h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center">
                    <span className="font-semibold text-gold w-24 mr-4">Personaje:</span>
                    <span className="text-gray-300">Zeus, Rey de los Dioses</span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-semibold text-gold w-24 mr-4">Director:</span>
                    <span className="text-gray-300">Zack Snyder</span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-semibold text-gold w-24 mr-4">Estudio:</span>
                    <span className="text-gray-300">Warner Bros / DC Films</span>
                  </div>
                </div>

                <blockquote className="text-lg text-gray-300 italic mb-6 border-l-4 border-gold pl-6">
                  "Interpretar a Zeus fue el resultado natural de años de disciplina y transformación. 
                  El físico que desarrollé como IFBB Pro me abrió las puertas de Hollywood."
                </blockquote>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-900/50 backdrop-blur-sm p-4 rounded-xl border border-gold/20">
                    <Film className="w-6 h-6 text-gold mb-2" />
                    <h4 className="font-bold text-white text-sm">Actor Internacional</h4>
                    <p className="text-gray-400 text-xs">Hollywood & Europa</p>
                  </div>
                  <div className="bg-gray-900/50 backdrop-blur-sm p-4 rounded-xl border border-gold/20">
                    <Star className="w-6 h-6 text-gold mb-2" />
                    <h4 className="font-bold text-white text-sm">Icono Visual</h4>
                    <p className="text-gray-400 text-xs">Cine & Fitness</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quote Section */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-4xl mx-auto bg-black/50 backdrop-blur-sm p-12 rounded-3xl border border-gold/20">
            <blockquote className="text-2xl md:text-3xl font-light text-white mb-6 italic">
              "Cada transformación física es una preparación para el próximo papel en la vida. 
              Mi experiencia como Zeus me enseñó que los límites solo existen en nuestra mente."
            </blockquote>
            <cite className="text-gold font-medium">— Sergi Constance, Actor & IFBB Pro</cite>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ActorSection;