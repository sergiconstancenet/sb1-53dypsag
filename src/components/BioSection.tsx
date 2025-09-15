import React, { useEffect, useRef, useState } from 'react';
import { Award, Star, Trophy, Target } from 'lucide-react';

const BioSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const achievements = [
    {
      icon: Trophy,
      title: "IFBB Europa Pro",
      subtitle: "Classic Physique",
      description: "Competidor de élite en la categoría más prestigiosa del culturismo profesional."
    },
    {
      icon: Star,
      title: "Mr. Olympia",
      subtitle: "Top 12 Mundial",
      description: "Entre los 12 mejores físicos del mundo en la competición más importante."
    },
    {
      icon: Award,
      title: "Actor de Hollywood",
      subtitle: "Zeus - Justice League",
      description: "Interpretando al Rey de los Dioses en el universo cinematográfico de DC."
    },
    {
      icon: Target,
      title: "Muscle & Fitness",
      subtitle: "Cover Model Winner",
      description: "Ganador del concurso que cambió mi carrera para siempre."
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          
          {/* Image Column */}
          <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop"
                alt="Sergi Constance"
                className="w-full h-[600px] object-cover rounded-2xl shadow-2xl"
              />
              
              <div className="absolute top-6 left-6 bg-gold/90 backdrop-blur-sm text-black px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                IFBB PRO
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="mb-8">
              <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight text-white">
                De España a Hollywood
                <span className="block text-2xl md:text-3xl text-gold font-light mt-2">
                  Actor • Atleta • Coach de Élite
                </span>
              </h2>
              
              <div className="w-16 h-1 bg-gold mb-6"></div>
            </div>
            
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Mi trayectoria única combinando el mundo del cine de Hollywood con el culturismo de élite 
              me ha dado una perspectiva incomparable sobre la transformación física y mental. 
              Desde interpretar a Zeus en Justice League hasta competir entre los mejores del mundo 
              en Mr. Olympia, cada experiencia ha forjado el método que ahora comparto contigo.
            </p>
            
            <blockquote className="text-xl text-gold italic mb-8 border-l-4 border-gold pl-6">
              "La verdadera transformación no es solo física. Es mental, emocional y espiritual. 
              Es convertirte en la mejor versión de ti mismo."
            </blockquote>

            {/* Achievements Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <div 
                  key={index}
                  className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gold/20 hover:border-gold/40"
                >
                  <div className="flex items-start mb-4">
                    <div className="bg-gold p-3 rounded-lg mr-4">
                      <achievement.icon className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gold mb-1">{achievement.title}</h3>
                      <p className="text-gray-400 text-sm font-medium">{achievement.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{achievement.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BioSection;