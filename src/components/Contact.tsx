import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, Users, CheckCircle, Star } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    objective: '',
    experience: '',
    budget: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-32 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-gold/20 backdrop-blur-sm border border-gold/50 rounded-full px-8 py-3 mb-8">
            <Clock className="w-6 h-6 text-gold mr-3" />
            <span className="text-gold font-bold text-lg">CONSULTA GRATUITA</span>
          </div>

          <h2 className="text-5xl md:text-7xl font-black mb-8 leading-none">
            <span className="block bg-gradient-to-r from-gold via-yellow-300 to-gold bg-clip-text text-transparent">
              SOLICITA TU PLAZA
            </span>
            <span className="block text-white text-3xl md:text-4xl mt-4">
              TRANSFORMACIÓN GARANTIZADA
            </span>
          </h2>
          <p className="text-2xl text-gold font-bold mb-4">
            🔥 CONSULTA GRATUITA DE 15 MINUTOS 🔥
          </p>
          <p className="text-xl text-white max-w-4xl mx-auto">
            Habla directamente conmigo y descubre cómo puedo transformar tu cuerpo en 90 días
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-7xl mx-auto">
          {/* Contact Info & Social Proof */}
          <div>
            <h3 className="text-3xl font-black mb-8 text-gold">¿Por qué elegir mi método?</h3>
            
            {/* Benefits */}
            <div className="space-y-6 mb-12">
              <div className="flex items-start bg-gradient-to-r from-green-600/20 to-green-500/20 backdrop-blur-sm p-6 rounded-2xl border border-green-500/30">
                <CheckCircle className="w-8 h-8 text-green-400 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-black text-xl text-green-400 mb-2">Resultados Garantizados</h4>
                  <p className="text-gray-300">97% de mis clientes ven resultados en los primeros 30 días o les devuelvo su dinero</p>
                </div>
              </div>
              
              <div className="flex items-start bg-gradient-to-r from-gold/20 to-gold/10 backdrop-blur-sm p-6 rounded-2xl border border-gold/30">
                <Star className="w-8 h-8 text-gold mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-black text-xl text-gold mb-2">Método Único</h4>
                  <p className="text-gray-300">El mismo sistema que me llevó a ser Zeus en Justice League y Mr. Olympia Top 12</p>
                </div>
              </div>
              
              <div className="flex items-start bg-gradient-to-r from-blue-600/20 to-blue-500/20 backdrop-blur-sm p-6 rounded-2xl border border-blue-500/30">
                <Users className="w-8 h-8 text-blue-400 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-black text-xl text-blue-400 mb-2">Acceso Directo</h4>
                  <p className="text-gray-300">Hablas directamente conmigo, no con asistentes. Coaching personal real</p>
                </div>
              </div>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6 mb-8">
              <div className="flex items-center bg-gray-800/50 backdrop-blur-sm p-4 rounded-xl border border-gold/30">
                <div className="bg-gold/10 p-3 rounded-full mr-4">
                  <Mail className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="font-bold text-gold">Email Directo</p>
                  <p className="text-gray-300">coaching@sergiconstance.com</p>
                </div>
              </div>
              
              <div className="flex items-center bg-gray-800/50 backdrop-blur-sm p-4 rounded-xl border border-gold/30">
                <div className="bg-gold/10 p-3 rounded-full mr-4">
                  <Phone className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="font-bold text-gold">WhatsApp VIP</p>
                  <p className="text-gray-300">Solo para clientes activos</p>
                </div>
              </div>
              
              <div className="flex items-center bg-gray-800/50 backdrop-blur-sm p-4 rounded-xl border border-gold/30">
                <div className="bg-gold/10 p-3 rounded-full mr-4">
                  <MapPin className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="font-bold text-gold">Ubicación</p>
                  <p className="text-gray-300">España • Coaching Online Mundial</p>
                </div>
              </div>
            </div>

            {/* Guarantee */}
            <div className="bg-gradient-to-r from-green-600/20 to-green-500/20 backdrop-blur-sm p-8 rounded-2xl border-2 border-green-500/50">
              <div className="flex items-center mb-4">
                <img 
                  src="/corona_belegend-removebg-preview.png" 
                  alt="Corona Belegend" 
                  className="w-8 h-8 mr-3 brightness-0"
                />
                <h4 className="text-2xl font-black text-green-400">GARANTÍA TOTAL</h4>
              </div>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                  Consulta inicial gratuita (15 min)
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                  Respuesta garantizada en 24h
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                  Plan personalizado desde día 1
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                  30 días de garantía o reembolso total
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl p-8 rounded-3xl border-2 border-gold/40 shadow-2xl">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-black text-gold mb-4">CONSULTA GRATUITA</h3>
              <p className="text-lg text-white font-bold">Completa el formulario y te contacto en 24h</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2 text-gold">Nombre Completo *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 rounded-xl bg-black border-2 border-gold/30 text-white focus:border-gold focus:outline-none transition-colors font-medium"
                    placeholder="Tu nombre completo"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold mb-2 text-gold">Teléfono *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 rounded-xl bg-black border-2 border-gold/30 text-white focus:border-gold focus:outline-none transition-colors font-medium"
                    placeholder="+34 600 000 000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 text-gold">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 rounded-xl bg-black border-2 border-gold/30 text-white focus:border-gold focus:outline-none transition-colors font-medium"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 text-gold">Objetivo Principal *</label>
                <select
                  name="objective"
                  value={formData.objective}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 rounded-xl bg-black border-2 border-gold/30 text-white focus:border-gold focus:outline-none transition-colors font-medium"
                >
                  <option value="">Selecciona tu objetivo</option>
                  <option value="fat-loss">Pérdida de grasa (8-20kg)</option>
                  <option value="muscle-gain">Ganancia muscular</option>
                  <option value="competition">Preparación competición</option>
                  <option value="lifestyle">Estilo de vida saludable</option>
                  <option value="performance">Rendimiento atlético</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 text-gold">Cuéntame tu historia *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                  className="w-full px-4 py-4 rounded-xl bg-black border-2 border-gold/30 text-white focus:border-gold focus:outline-none transition-colors resize-none font-medium"
                  placeholder="¿Cuál es tu situación actual? ¿Qué has probado antes? ¿Cuáles son tus objetivos específicos? ¿Por qué quieres trabajar conmigo?"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-gold via-yellow-400 to-gold text-black py-6 rounded-2xl text-xl font-black hover:from-yellow-400 hover:to-gold transition-all duration-300 flex items-center justify-center group shadow-2xl hover:shadow-gold/50 transform hover:scale-105 hover:-translate-y-1"
              >
                SOLICITAR CONSULTA GRATUITA
                <Send className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
              </button>

              <div className="text-center">
                <p className="text-gray-400 text-sm">
                  Al enviar este formulario, aceptas recibir comunicaciones sobre el coaching.
                  <br />
                  <span className="text-green-400 font-bold">✅ 100% Confidencial • Sin Spam • Cancela cuando quieras</span>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;