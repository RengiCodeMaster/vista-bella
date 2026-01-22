import React from 'react';
import { Cloud, Trees, TrendingUp } from 'lucide-react';

const ValueProps: React.FC = () => {
  const features = [
    {
      icon: <Cloud size={24} className="text-emerald-600" />,
      title: "Aire limpio y clima agradable",
      desc: "Disfruta de la frescura de la selva y un clima cálido todo el año. Ubicación privilegiada lejos de la contaminación urbana.",
      bgColor: "bg-emerald-50"
    },
    {
      icon: <Trees size={24} className="text-emerald-600" />,
      title: "Tranquilidad y espacio",
      desc: "Lotes amplios rodeados de vegetación virgen. El equilibrio perfecto entre privacidad absoluta y comunidad vibrante.",
      bgColor: "bg-emerald-50"
    },
    {
      icon: <TrendingUp size={24} className="text-emerald-600" />,
      title: "Conectividad y crecimiento",
      desc: "Una inversión segura con alta plusvalía. Cerca del centro de Tingo María pero inmerso en la paz de la montaña.",
      bgColor: "bg-emerald-50"
    }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-[#10b981] font-bold text-xs tracking-[0.2em] uppercase mb-4 block">
            ¿Por qué elegir Vista Bella?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
            Ofrecemos un espacio único diseñado para tu bienestar y el de tu familia.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, idx) => (
            <div key={idx} className="p-8 rounded-[2rem] border border-gray-100 hover:shadow-xl hover:border-emerald-100 transition-all duration-300 group bg-white">
              <div className={`w-14 h-14 ${item.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ValueProps;