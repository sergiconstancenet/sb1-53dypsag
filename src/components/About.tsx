import React from 'react';
import { Calendar, MapPin, Award } from 'lucide-react';

const About = () => {
  const timeline = [
    {
      year: "2008",
      title: "Inicio como Powerlifter",
      description: "Los cimientos de la fuerza que definiría mi carrera.",
      icon: MapPin
    },
    {
      year: "2011",
      title: "Muscle & Fitness Cover Model",
      description: "Winner del concurso que cambió mi vida para siempre.",
      icon: Award
    },
    {
      year: "2017",
      title: "Mr. Olympia Top 12",
      description: "Men's Physique - Compitiendo con la élite mundial.",
      icon: Award
    },
    {
      year: "2020",
      title: "IFBB Europa Pro Classic",
      description: "Top 14 - Consolidando mi legado en el culturismo.",
      icon: Award
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-gold/20 backdrop-blur-sm border border-gold/50 rounded-full px-6 py-2 mb-6">
            <Award className="w-5 h-5 text-gold mr-2" />
            <span className="text-gold font-semibold text-sm">TRAYECTORIA MUNDIAL</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black mb-6">
            <span className="bg-gradient-to-r from-gold via-yellow-300 to-gold bg-clip-text text-transparent">
              TRAYECTORIA MUNDIAL
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Desde powerlifter hasta icono mundial. Una década transformando la industria del fitness.
          </p>
          
          <blockquote className="text-2xl md:text-3xl font-bold text-gold italic max-w-4xl mx-auto">
            "Cada competición, cada portada, cada transformación... he amado cada parte del viaje."
            <cite className="block text-lg text-gray-300 mt-4 not-italic">— Sergi Constance</cite>
          </blockquote>
        </div>

        {/* Timeline */}
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {timeline.map((item, index) => (
              <div key={index} className="relative">
                {/* Timeline line (hidden on mobile) */}
                {index < timeline.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-px bg-gold/30 z-0"></div>
                )}
                
                <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gold/20 hover:border-gold/40 transition-all duration-300 relative z-10">
                  <div className="flex items-center justify-center w-12 h-12 bg-gold rounded-full mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-black" />
                  </div>
                  
                  <div className="text-center">
                    <span className="text-3xl font-bold text-gold block mb-2">{item.year}</span>
                    <h3 className="text-lg font-bold mb-3 text-white">{item.title}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Magazine covers section */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-12 text-gold">
            Portadas Internacionales
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {[
              { src: "/revistas/revista 1.jpg", alt: "Revista 1" },
              { src: "/revistas/revista 2.jpg", alt: "Revista 2" },
              { src: "/revistas/revista 3.jpg", alt: "Revista 3" },
              { src: "/revistas/revista 4.jpg", alt: "Revista 4" },
              { src: "/revistas/revista 5.jpg", alt: "Revista 5" }
            ].map((magazine, index) => (
              <div key={index} className="group relative bg-gray-800 aspect-[3/4] rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-gold/30 border border-gold/20">
                <img
                  src={magazine.src}
                  alt={magazine.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Award className="w-6 h-6 text-gold" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;