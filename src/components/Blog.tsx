import React from 'react';
import { Calendar, ArrowRight, Dumbbell, Apple, Brain } from 'lucide-react';

const Blog = () => {
  const categories = [
    { name: "Entrenamiento", icon: Dumbbell, count: 15 },
    { name: "Nutrición", icon: Apple, count: 12 },
    { name: "Mentalidad", icon: Brain, count: 8 }
  ];

  const posts = [
    {
      title: "Los 3 ejercicios que revolucionarán tu press de banca",
      excerpt: "Descubre las técnicas avanzadas que uso para maximizar la activación del pecho y romper plateaus.",
      category: "Entrenamiento",
      date: "15 Marzo 2025",
      image: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
      readTime: "5 min"
    },
    {
      title: "Cheat meals estratégicos: cuándo y cómo usarlos",
      excerpt: "La guía definitiva para usar cheat meals como herramienta de progreso, no como autosabotaje.",
      category: "Nutrición", 
      date: "12 Marzo 2025",
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
      readTime: "7 min"
    },
    {
      title: "La fuerza viene del interior: mentalidad de campeón",
      excerpt: "Cómo desarrollé la mentalidad que me llevó a Mr. Olympia y cómo puedes aplicarla en tu vida.",
      category: "Mentalidad",
      date: "10 Marzo 2025", 
      image: "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
      readTime: "4 min"
    }
  ];

  return (
    <section id="blog" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-gold/20 backdrop-blur-sm border border-gold/50 rounded-full px-6 py-2 mb-6">
            <Brain className="w-5 h-5 text-gold mr-2" />
            <span className="text-gold font-semibold text-sm">CONOCIMIENTO EXCLUSIVO</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black mb-6">
            <span className="text-gold">BLOG</span>
          </h2>
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
          {categories.map((category, index) => (
            <div key={index} className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gold/20 hover:border-gold/40 transition-all duration-300 text-center group cursor-pointer">
              <div className="flex justify-center mb-4">
                <div className="bg-gold/10 p-3 rounded-full group-hover:bg-gold/20 transition-colors duration-300">
                  <category.icon className="w-6 h-6 text-gold" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gold mb-2">{category.name}</h3>
              <p className="text-gray-400">{category.count} artículos</p>
            </div>
          ))}
        </div>

        {/* Featured Posts */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {posts.map((post, index) => (
            <article key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gold/20 hover:border-gold/40 transition-all duration-300 hover:scale-105 group">
              <div className="relative">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-gold text-black px-3 py-1 rounded-full text-sm font-semibold">
                    {post.category}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4">
                  <span className="bg-black/70 text-white px-2 py-1 rounded text-sm">
                    {post.readTime}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-gray-400 text-sm mb-3">
                  <Calendar className="w-4 h-4 mr-2" />
                  {post.date}
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-gold transition-colors duration-300">
                  {post.title}
                </h3>
                
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <button className="flex items-center text-gold hover:text-white transition-colors duration-300 font-semibold">
                  Leer más
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-gold/15 to-gold/10 backdrop-blur-sm p-8 rounded-2xl border border-gold/30 text-center">
            <h3 className="text-2xl font-bold mb-4 text-gold">
              🎁 Descarga GRATIS: Los 3 ejercicios favoritos de Sergi
            </h3>
            <p className="text-gray-300 mb-6">
              Accede al contenido exclusivo y recibe tips semanales directamente en tu inbox.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Tu email aquí"
                className="w-full px-4 py-3 rounded-full bg-black border border-gold/30 text-white placeholder-gray-400 focus:border-gold focus:outline-none"
              />
              <button className="bg-gold text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-400 transition-all duration-300 whitespace-nowrap">
                Descargar Gratis
              </button>
            </div>
            
            <p className="text-gray-400 text-sm mt-4">
              No spam. Solo contenido de valor. Cancela cuando quieras.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;