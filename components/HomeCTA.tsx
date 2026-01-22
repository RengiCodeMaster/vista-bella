import React from 'react';

interface HomeCTAProps {
  onCtaClick: () => void;
}

const HomeCTA: React.FC<HomeCTAProps> = ({ onCtaClick }) => {
  return (
    <section className="pb-12 px-4 md:px-6">
      <div className="container mx-auto">
        <div className="bg-[#052e26] rounded-[2.5rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
          
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-emerald-900/20 to-transparent pointer-events-none"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight leading-tight">
              ¿Listo para conocer tu <br className="hidden md:block"/> futuro hogar?
            </h2>
            <p className="text-gray-300 mb-10 text-lg leading-relaxed font-light">
              Agenda una visita guiada personalizada y descubre por qué somos el proyecto más exclusivo de la región.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={onCtaClick}
                className="w-full sm:w-auto px-8 py-4 bg-[#10b981] hover:bg-[#059669] text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-green-900/30 transform hover:scale-105"
              >
                Agendar Visita Ahora
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-transparent border border-gray-600 hover:border-white text-gray-300 hover:text-white rounded-xl font-bold transition-all">
                Ver Masterplan
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeCTA;