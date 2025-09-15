import React, { useEffect, useRef, useState } from 'react';
import { Check, Star, Award, Diamond } from 'lucide-react';

const Services = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      name: "Essential",
      price: "297€",
      period: "/mes",
      icon: Star,
      popular: false,
      features: [
        "Plan de entrenamiento personalizado",
        "Guía nutricional completa",
        "Soporte por email",
        "Comunidad privada",
        "Seguimiento mensual",
        "Garantía 30 días"
      ]
    },
    {
      name: "Professional",
      price: "597€",
      period: "/mes",
      icon: Award,
      popular: true,
      features: [
        "Todo lo anterior incluido",
        "Planes avanzados personalizados",
        "Videollamadas quincenales",
        "Acceso directo por WhatsApp",
        "Estrategias de competición",
        "Coaching mental incluido",
        "Contenido exclusivo",
        "Soporte prioritario"
      ]
    },
    {
      name: "Elite",
      price: "1.297€",
      period: "/mes",
      icon: Diamond,
      popular: false,
      features: [
        "Todo lo anterior incluido",
        "Sesiones 1:1 semanales",
        "Plan de competición completo",
        "Coaching mental avanzado",
        "Soporte 24/7",
        "Seminarios privados",
        "Certificación personal",
        "Acceso VIP a eventos"
      ]
    }
  ];

  return (
    <section ref={sectionRef} id="services" className="py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center bg-gold/20 backdrop-blur-sm border border-gold/50 rounded-full px-6 py-2 mb-6">
            <img 
              src="/corona_belegend-removebg-preview.png" 
              alt="Corona Belegend" 
              className="w-5 h-5 mr-2 brightness-0"
            />
            <span className="text-gold font-semibold text-sm">PROGRAMAS VIP</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black mb-6 text-white">
            Programas de Transformación
            <span className="block text-2xl md:text-3xl text-gold font-light mt-2">
              Elige el método que mejor se adapte a tus objetivos
            </span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`relative transition-all duration-700 transform ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              } ${service.popular ? 'scale-105' : ''}`}
              style={{ transitionDelay: `${index * 0.2}s` }}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-gold text-black px-6 py-2 rounded-full text-sm font-bold">
                    MÁS POPULAR
                  </div>
                </div>
              )}

              {/* Card */}
              <div className={`bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl border-2 transition-all duration-300 h-full ${
                service.popular 
                  ? 'border-gold shadow-2xl shadow-gold/20' 
                  : 'border-gold/20 hover:border-gold/40'
              }`}>
                
                <div className="p-8 h-full flex flex-col">
                  {/* Icon and Title */}
                  <div className="text-center mb-8">
                    <div className={`inline-flex p-4 rounded-2xl mb-4 ${
                      service.popular ? 'bg-gold' : 'bg-gold/20'
                    }`}>
                      <service.icon className={`w-8 h-8 ${
                        service.popular ? 'text-black' : 'text-gold'
                      }`} />
                    </div>
                    
                    <h3 className="text-2xl font-black text-white mb-4">{service.name}</h3>
                    
                    <div className="mb-6">
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-4xl font-black text-gold">{service.price}</span>
                        <span className="text-gray-400">{service.period}</span>
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-4 mb-8 flex-grow">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <div className="flex-shrink-0 mr-3 mt-1">
                          <div className="w-5 h-5 bg-gold rounded-full flex items-center justify-center">
                            <Check className="w-3 h-3 text-black" />
                          </div>
                        </div>
                        <span className="text-gray-300 leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                    service.popular
                      ? 'bg-gold text-black hover:bg-yellow-400'
                      : 'border-2 border-gold text-gold hover:bg-gold hover:text-black'
                  }`}>
                    {service.popular ? 'Empezar Ahora' : 'Más Información'}
                  </button>

                  {/* Guarantee */}
                  <div className="text-center mt-4">
                    <p className="text-gray-400 text-sm flex items-center justify-center">
                      <img 
                        src="/corona_belegend-removebg-preview.png" 
                        alt="Corona Belegend" 
                        className="w-4 h-4 mr-2 brightness-0"
                      />
                      Garantía 30 días
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`text-center transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-12 shadow-xl border border-gold/20 max-w-4xl mx-auto">
            <h3 className="text-3xl font-black mb-6 text-white">¿No estás seguro cuál elegir?</h3>
            <p className="text-xl text-gray-300 mb-8">
              Agenda una consulta gratuita de 15 minutos y te ayudo a encontrar el programa perfecto para ti.
            </p>
            
            <button className="bg-gold text-black px-12 py-4 rounded-xl text-lg font-bold hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105">
              Consulta Gratuita
            </button>
            
            <p className="text-gray-400 text-sm mt-4">
              Sin compromiso • Respuesta en 24h • Completamente personalizada
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;