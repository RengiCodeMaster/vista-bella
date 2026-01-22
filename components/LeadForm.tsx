import React from 'react';
import { Send } from 'lucide-react';

const LeadForm: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
      
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <h2 className="text-4xl font-bold text-primary-900 mb-6">
          Empieza tu aventura hoy mismo
        </h2>
        <p className="text-gray-500 mb-12 text-lg">
          Nuestros asesores están listos para guiarte en la elección del lote perfecto. No pierdas la oportunidad de ser parte de Vista Bella.
        </p>

        <div className="bg-white p-2 rounded-[2rem] shadow-xl border border-gray-100 flex flex-col md:flex-row gap-2 relative z-10">
          <input 
            type="text" 
            placeholder="Tu nombre" 
            className="flex-1 px-6 py-4 bg-gray-50 rounded-[1.5rem] outline-none focus:ring-2 focus:ring-primary-100 transition-all text-gray-700"
          />
          <input 
            type="text" 
            placeholder="Email o WhatsApp" 
            className="flex-1 px-6 py-4 bg-gray-50 rounded-[1.5rem] outline-none focus:ring-2 focus:ring-primary-100 transition-all text-gray-700"
          />
          <button className="bg-primary-800 hover:bg-primary-700 text-white px-8 py-4 rounded-[1.5rem] font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-900/20">
            Solicitar Información
          </button>
        </div>
        
        <p className="mt-6 text-xs text-gray-400 flex items-center justify-center gap-2">
           <ShieldIcon /> Tus datos están seguros y protegidos.
        </p>
      </div>
    </section>
  );
};

const ShieldIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

export default LeadForm;