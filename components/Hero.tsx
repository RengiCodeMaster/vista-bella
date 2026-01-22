import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MessageCircle } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="w-full relative bg-white z-0">
      
      {/* Contenedor principal de la imagen con efecto Parallax */}
      {/* El padding-bottom extra es para compensar el rounded inferior y que no se corte el efecto */}
      <div className="relative w-full h-screen min-h-[700px] rounded-b-[3rem] overflow-hidden shadow-2xl">
        
        {/* Background Image Container with Parallax */}
        <div 
          className="absolute inset-0 z-0 will-change-transform"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`, // Efecto Parallax: la imagen baja a mitad de velocidad
            opacity: Math.max(0, 1 - scrollY / 900)      // Efecto Fade: la imagen se desvanece suavemente
          }}
        >
          <img 
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop" 
            alt="Montañas Tingo María" 
            className="w-full h-full object-cover scale-110" // Escala inicial para evitar bordes blancos al hacer scroll
          />
          {/* Gradientes fijos dentro del contenedor parallax */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black/50 to-transparent opacity-80"></div>
        </div>

        {/* Content - Mantiene su posición normal (no parallax) para que deslice SOBRE la imagen */}
        <div className="container mx-auto px-6 h-full flex flex-col justify-center pt-20 relative z-10">
          
          {/* Aplicamos una ligera transformación inversa al texto para acentuar el efecto 3D */}
          <motion.div 
            className="w-full md:w-3/4 lg:w-1/2 text-white flex flex-col items-start text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ 
              transform: `translateY(${-scrollY * 0.2}px)`, 
              opacity: Math.max(0, 1 - scrollY / 500) 
            }}
          >
            
            {/* Tag */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5, type: "spring", stiffness: 200 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider mb-6 border border-white/10 shadow-lg"
            >
              <Star size={12} className="text-yellow-400 fill-yellow-400" />
              Lanzamiento Exclusivo
            </motion.div>

            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight drop-shadow-2xl"
            >
              Tu terreno en Tingo María: naturaleza, tranquilidad y aire puro.
            </motion.h1>

            {/* Subheadline */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="text-base md:text-xl text-gray-100 mb-10 leading-relaxed font-normal max-w-xl drop-shadow-lg text-shadow"
            >
              Descubre el lugar perfecto para construir tus sueños en armonía con la selva peruana. Lotes exclusivos con vistas panorámicas a "La Bella Durmiente".
            </motion.p>

            {/* Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <button 
                onClick={onCtaClick}
                className="px-8 py-4 bg-[#10b981] hover:bg-[#059669] text-white rounded-full font-bold transition-all shadow-xl hover:shadow-green-900/40 text-sm md:text-base transform hover:scale-105 border border-transparent"
              >
                Ver Terrenos
              </button>
              <button className="px-8 py-4 bg-white/10 border border-white/40 hover:bg-white/20 text-white rounded-full font-bold transition-all flex items-center justify-center gap-2 text-sm md:text-base backdrop-blur-md shadow-lg">
                <MessageCircle size={18} /> WhatsApp
              </button>
            </motion.div>

          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Hero;