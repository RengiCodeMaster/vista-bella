import React from 'react';
import { motion } from 'framer-motion';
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
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-[#10b981] font-bold text-xs tracking-[0.2em] uppercase mb-4 block"
          >
            ¿Por qué elegir Vista Bella?
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight"
          >
            Ofrecemos un espacio único diseñado para tu bienestar y el de tu familia.
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.15, duration: 0.5, type: "spring", stiffness: 100 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="p-8 rounded-[2rem] border border-gray-100 hover:shadow-xl hover:border-emerald-100 transition-all duration-300 group bg-white"
            >
              <div className={`w-14 h-14 ${item.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ValueProps;