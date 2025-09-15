import React, { useEffect, useRef, useState } from 'react';
import { Quote, ArrowRight, Star, Trophy, CheckCircle } from 'lucide-react';

const Results = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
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

  const testimonials = [
    {
      name: "Carlos Martínez",
      age: "32 años, Madrid",
      transformation: "De 95kg a 78kg en 4 meses",
      quote: "El método de Sergi cambió completamente mi perspectiva sobre el fitness. No solo perdí peso, sino que gané confianza y disciplina que aplico en todas las áreas de mi vida.",
      before: "https://images.pexels.com/photos/6975474/pexels-photo-6975474.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop",
      after: "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop",
      stats: { weight: "-17kg", muscle: "+8kg", bf: "-15%" },
      rating: 5
    },
    {
      name: "Ana Rodríguez",
      age: "28 años, Barcelona",
      transformation: "Primera competición IFBB en 6 meses",
      quote: "Sergi me guió desde ser una principiante hasta competir a nivel nacional. Su experiencia como IFBB Pro fue clave para mi desarrollo como atleta.",
      before: "https://images.pexels.com/photos/6975474/pexels-photo-6975474.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop",
      after: "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop",
      stats: { weight: "-12kg", muscle: "+6kg", bf: "-18%" },
      rating: 5
    },
    {
      name: "Miguel Torres",
      age: "35 años, Valencia",
      transformation: "De oficinista sedentario a competidor",
      quote: "La transformación no fue solo física. Sergi me enseñó que la mentalidad es tan importante como el entrenamiento. Ahora soy una persona completamente diferente.",
      before: "https://images.pexels.com/photos/6975474/pexels-photo-6975474.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop",
      after: "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop",
      stats: { weight: "-20kg", muscle: "+12kg", bf: "-22%" },
      rating: 5
    }
  ];

  const stats = [
    { number: "2,000+", label: "Transformaciones", icon: Star },
    { number: "97%", label: "Tasa de Éxito", icon: Trophy },
    { number: "15+", label: "Años Experiencia", icon: CheckCircle }
  ];

  return (
    <section ref={sectionRef} id="results" className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center bg-gold/20 backdrop-blur-sm border border-gold/50 rounded-full px-6 py-2 mb-6">
            <CheckCircle className="w-5 h-5 text-gold mr-2" />
            <span className="text-gold font-semibold text-sm">CASOS DE ÉXITO VERIFICADOS</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black mb-6 text-white">
            Resultados Reales
            <span className="block text-2xl md:text-3xl text-gold font-light mt-2">
              Transformaciones que hablan por sí solas
            </span>
          </h2>
        </div>

        {/* Stats Row */}
        <div className={`grid grid-cols-3 gap-8 mb-16 max-w-4xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 hover:shadow-lg transition-all duration-300 border border-gold/20 hover:border-gold/40">
                <stat.icon className="w-8 h-8 text-gold mx-auto mb-4" />
                <div className="text-3xl font-black text-gold mb-2">{stat.number}</div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Testimonial */}
        <div className={`mb-16 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-6xl mx-auto">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-gold/20">
              
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Before/After Images */}
                <div className="relative">
                  <div className="flex gap-6">
                    <div className="flex-1">
                      <p className="text-gray-400 text-sm mb-3 text-center font-medium">ANTES</p>
                      <img 
                        src={testimonials[activeTestimonial].before} 
                        alt="Before transformation"
                        className="w-full h-64 object-cover rounded-xl shadow-lg"
                      />
                    </div>
                    
                    <div className="flex items-center">
                      <div className="bg-gold rounded-full p-3">
                        <ArrowRight className="w-6 h-6 text-black" />
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <p className="text-gold text-sm mb-3 text-center font-medium">DESPUÉS</p>
                      <img 
                        src={testimonials[activeTestimonial].after} 
                        alt="After transformation"
                        className="w-full h-64 object-cover rounded-xl shadow-lg"
                      />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mt-8">
                    <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 text-center shadow-sm border border-gold/20">
                      <div className="text-xl font-black text-gold">{testimonials[activeTestimonial].stats.weight}</div>
                      <div className="text-gray-400 text-sm">Peso</div>
                    </div>
                    <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 text-center shadow-sm border border-gold/20">
                      <div className="text-xl font-black text-gold">{testimonials[activeTestimonial].stats.muscle}</div>
                      <div className="text-gray-400 text-sm">Músculo</div>
                    </div>
                    <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 text-center shadow-sm border border-gold/20">
                      <div className="text-xl font-black text-gold">{testimonials[activeTestimonial].stats.bf}</div>
                      <div className="text-gray-400 text-sm">Grasa</div>
                    </div>
                  </div>
                </div>

                {/* Testimonial Content */}
                <div>
                  <Quote className="w-12 h-12 text-gold/60 mb-6" />
                  
                  <blockquote className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
                    "{testimonials[activeTestimonial].quote}"
                  </blockquote>
                  
                  <div className="mb-6">
                    <h4 className="text-xl font-black text-white mb-2">
                      {testimonials[activeTestimonial].name}
                    </h4>
                    <p className="text-gray-400 mb-2">{testimonials[activeTestimonial].age}</p>
                    <p className="text-gold font-semibold">{testimonials[activeTestimonial].transformation}</p>
                  </div>

                  {/* Star Rating */}
                  <div className="flex mb-8">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-gold fill-current" />
                    ))}
                    <span className="ml-3 text-gray-300 font-medium">5.0/5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center mt-8 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeTestimonial === index 
                    ? 'bg-gold scale-125' 
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className={`text-center transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-12 max-w-4xl mx-auto border border-gold/20">
            <h3 className="text-3xl font-black mb-6 text-white">¿Listo para tu transformación?</h3>
            <p className="text-xl text-gray-300 mb-8">
              Únete a los más de 2,000 atletas que ya han transformado sus vidas
            </p>
            
            <button className="bg-gold text-black px-12 py-4 rounded-xl text-lg font-bold hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105">
              Solicitar Consulta Gratuita
            </button>
            
            <p className="text-gray-400 text-sm mt-4">
              Garantía de satisfacción • Sin compromiso • Respuesta en 24h
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;