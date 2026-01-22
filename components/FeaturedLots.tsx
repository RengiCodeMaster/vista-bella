import React from 'react';
import { motion } from 'framer-motion';
import { 
  SlidersHorizontal, Droplets, Zap, Ruler, MapPin, 
  ArrowRight, ChevronLeft, ChevronRight, Check, Map
} from 'lucide-react';

interface FeaturedLotsProps {
  onCardClick: () => void;
}

const FeaturedLots: React.FC<FeaturedLotsProps> = ({ onCardClick }) => {
  // Datos basados en el diseño proporcionado
  const lots = [
    {
      id: 1,
      title: "Lote Mirador A-12",
      price: "$28,500",
      area: "120m²",
      location: "Zona Norte",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBE1VhvIphHu1kV0QoziPpcdhyI9wx6_67XK7cLQoNQdKYsoFhNW2o9-wiJXtcKu4f_4DTc7dgQ58RrxK2ZR1KNnOAjXhEyd1pRckGnldbiXSLTgLisAtZkYr1oZ0HxoWHv0FAmvaJd-L3iwANz9QD6U4YRfFIGQ-hzdljt8Jfq5fGELN1UDm9G7o-pCRLP_1Zn_V1SVsq2IzYse8aziiORuWRCA22JhUgsIOTu_leGYw1T6vHCMg0n3l9LfQXHzbV6bXP74_Ap___a"
    },
    {
      id: 2,
      title: "Lote Valle B-08",
      price: "$32,000",
      area: "150m²",
      location: "Sector Valle",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCi1bt-UR-Pbg3R70MPK0wDIw1ScwW1cMab7We2he29bT-0_sT34fO8oggKV2_Ap4w8r2Pu77GFZWRXeOiRWRreDFnH6AWcdMQbLaJfQ68zavE2WDE5va0wn6e44QxFDRwJ2uecFOKfifoaAz4AjFuYcX6zuqOmhXTRj8XxMVRcSUKnLvgEahy-MaIwhtuWpl-vzKKUBowFv3nGG-yTCcGMlN8spsUsCQ4uXKNTBkwTz0zp-o9BOGRwPcD1uxraajJt2FcxnSw-1Zxg"
    },
    {
      id: 3,
      title: "Lote Bosque C-21",
      price: "$25,900",
      area: "120m²",
      location: "Reserva Sur",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChR3COIB1hi1mIlY9RvbJiJE3SCkbiTXIK5F3vvJjgZtpXpkoN9EDCHGotZjb8eXEHNn8xQyaXWXdTwAqF3ly2fBhsptxtEa47MC34BR_CCqHIxj_6NRoR76Vypy7D2GbD03Kp7NTL-Hydabnz4vIPe0a3VKtHty_nnyJsc0IGW1OCZ20gVnXZtqY3vz1nPh5ZIHLr7U6PFg-3l4sPqGnWCaDNSVaFIKWpF4n45_gUUVF-UVvc5aLqmGvYNvF8EFxs6e0VQR9DVHWB"
    },
    {
      id: 4,
      title: "Premium Lote D-01",
      price: "$44,500",
      area: "200m²",
      location: "Entrada Principal",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxCECHCCFVaUuYluMLykWIKd-zltJH2EP6R10TQeSraAqVamGX8tsXxHlfKgI4XXXyfp6XUNIWN-NozK9mvn1k-7yY4TQYJBV6o3uynke4YAvcX1P9Wt3jXbT5xJcqIZA_URsifeJJ_es3YAFX2pmIpD2-iCd5xAg6aXSoqFPgm96iE58i4jjgTHHug6INB1Pa5TGQ_vKFIUDEHFJnKVGveyMRLlTlgQiJc2_SvEqK6UZXNQSTC4ncpVmnjtSovsgXS7jeGvrq9xHk"
    }
  ];

  return (
    <div className="bg-[#f8f8f7] text-[#0f1a19] min-h-screen pb-20 font-sans">
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Page Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl md:text-5xl font-black text-[#0f1a19] leading-tight mb-4"
          >
            Encuentra tu Lote en <span className="text-[#0e534e]">Vista Bella</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-[#53938f] text-lg max-w-2xl leading-relaxed"
          >
            Explora terrenos exclusivos con título de propiedad en la mejor ubicación de Tingo María. Naturaleza y plusvalía en un solo lugar.
          </motion.p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar Filters */}
          <motion.aside 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="w-full lg:w-72 flex-shrink-0"
          >
            <div className="sticky top-32 space-y-8 bg-[#f0f0ee] p-6 rounded-xl border border-[#e8f2f1]">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#0e534e] mb-6 flex items-center gap-2">
                  <SlidersHorizontal size={20} />
                  Filtros
                </h3>
                
                {/* Price Slider (Visual Only) */}
                <div className="space-y-4 mb-8">
                  <p className="text-sm font-semibold">Rango de Precio (USD)</p>
                  <div className="relative pt-6">
                    <div className="h-1 bg-[#d1e5e4] rounded-full relative">
                      <div className="absolute inset-y-0 left-[20%] right-[30%] bg-[#0e534e] rounded-full"></div>
                      <div className="absolute -top-1.5 left-[20%] w-4 h-4 rounded-full bg-[#0e534e] border-2 border-white cursor-pointer hover:scale-110 transition-transform"></div>
                      <div className="absolute -top-1.5 right-[30%] w-4 h-4 rounded-full bg-[#0e534e] border-2 border-white cursor-pointer hover:scale-110 transition-transform"></div>
                    </div>
                    <div className="flex justify-between mt-6">
                      <span className="text-xs font-medium bg-white px-2 py-1 rounded shadow-sm text-gray-600">$15,000</span>
                      <span className="text-xs font-medium bg-white px-2 py-1 rounded shadow-sm text-gray-600">$45,000</span>
                    </div>
                  </div>
                </div>

                {/* Area Slider (Visual Only) */}
                <div className="space-y-4 mb-8">
                  <p className="text-sm font-semibold">Superficie (m²)</p>
                  <div className="relative pt-6">
                    <div className="h-1 bg-[#d1e5e4] rounded-full relative">
                      <div className="absolute inset-y-0 left-[40%] right-[10%] bg-[#0e534e] rounded-full"></div>
                      <div className="absolute -top-1.5 left-[40%] w-4 h-4 rounded-full bg-[#0e534e] border-2 border-white cursor-pointer hover:scale-110 transition-transform"></div>
                      <div className="absolute -top-1.5 right-[10%] w-4 h-4 rounded-full bg-[#0e534e] border-2 border-white cursor-pointer hover:scale-110 transition-transform"></div>
                    </div>
                    <div className="flex justify-between mt-6">
                      <span className="text-xs font-medium bg-white px-2 py-1 rounded shadow-sm text-gray-600">120 m²</span>
                      <span className="text-xs font-medium bg-white px-2 py-1 rounded shadow-sm text-gray-600">250 m²</span>
                    </div>
                  </div>
                </div>

                {/* Services Toggles */}
                <div className="space-y-3">
                  <p className="text-sm font-semibold mb-4">Servicios Básicos</p>
                  <label className="flex items-center gap-3 group cursor-pointer select-none">
                    <div className="w-5 h-5 rounded border border-gray-300 bg-white flex items-center justify-center text-[#0e534e] group-hover:border-[#0e534e] transition-colors">
                        <Check size={14} />
                    </div>
                    <span className="text-sm font-medium group-hover:text-[#0e534e] transition-colors">Agua Potable</span>
                    <Droplets size={16} className="text-blue-500 ml-auto" />
                  </label>
                  <label className="flex items-center gap-3 group cursor-pointer select-none">
                    <div className="w-5 h-5 rounded border border-gray-300 bg-white flex items-center justify-center text-[#0e534e] group-hover:border-[#0e534e] transition-colors">
                        <Check size={14} />
                    </div>
                    <span className="text-sm font-medium group-hover:text-[#0e534e] transition-colors">Electricidad</span>
                    <Zap size={16} className="text-yellow-500 ml-auto" />
                  </label>
                  <label className="flex items-center gap-3 group cursor-pointer select-none">
                    <div className="w-5 h-5 rounded border border-gray-300 bg-white flex items-center justify-center text-transparent group-hover:border-[#0e534e] transition-colors">
                        <Check size={14} />
                    </div>
                    <span className="text-sm font-medium group-hover:text-[#0e534e] transition-colors">Alumbrado Público</span>
                  </label>
                </div>
              </div>
              
              <button className="w-full py-3 bg-white text-[#0e534e] border border-[#0e534e]/20 rounded-lg text-sm font-bold hover:bg-[#0e534e]/5 transition-colors">
                  Limpiar Filtros
              </button>
            </div>
          </motion.aside>

          {/* Plot Grid */}
          <section className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {lots.map((lot, idx) => (
                <motion.article 
                  key={lot.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + idx * 0.1, duration: 0.5, type: "spring", stiffness: 100 }}
                  whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.2 } }}
                  onClick={onCardClick}
                  className="bg-white rounded-xl overflow-hidden shadow-[0px_4px_12px_rgba(0,0,0,0.06)] hover:shadow-[0px_12px_24px_rgba(0,0,0,0.1)] transition-all duration-300 cursor-pointer group"
                >
                  <div className="relative h-56 w-full overflow-hidden">
                    <img 
                      src={lot.image} 
                      alt={lot.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <span className="absolute top-4 left-4 bg-[#E69133] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
                      Título de Propiedad
                    </span>
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      <div className="bg-white/90 backdrop-blur-sm p-1.5 rounded-lg flex items-center justify-center" title="Agua Potable">
                        <Droplets size={18} className="text-blue-500" />
                      </div>
                      <div className="bg-white/90 backdrop-blur-sm p-1.5 rounded-lg flex items-center justify-center" title="Luz Eléctrica">
                        <Zap size={18} className="text-yellow-500" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-[#0f1a19]">{lot.title}</h3>
                      <p className="text-2xl font-extrabold text-[#0e534e]">{lot.price}</p>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-[#53938f] mb-6">
                      <span className="flex items-center gap-1">
                        <Ruler size={18} /> {lot.area}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={18} /> {lot.location}
                      </span>
                    </div>
                    <button className="w-full bg-[#0e534e] text-white py-3 rounded-lg font-bold hover:bg-[#0e534e]/90 transition-colors flex items-center justify-center gap-2">
                        Detalles del Lote <ArrowRight size={18} />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-16 flex flex-col items-center gap-6">
              <p className="text-sm text-[#53938f] font-medium tracking-wide uppercase">Mostrando 4 de 24 lotes disponibles</p>
              <div className="flex items-center gap-2">
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-[#e8f2f1] hover:bg-white transition-colors text-gray-500">
                  <ChevronLeft size={20} />
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#0e534e] text-white font-bold">1</button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-[#e8f2f1] hover:bg-white transition-colors text-gray-600">2</button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-[#e8f2f1] hover:bg-white transition-colors text-gray-600">3</button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-[#e8f2f1] hover:bg-white transition-colors text-gray-500">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Map View CTA */}
      <section className="max-w-7xl mx-auto px-6 mb-20 animate-fade-in-up delay-300">
        <div className="relative rounded-2xl overflow-hidden bg-[#0e534e] p-8 md:p-16 text-center shadow-2xl">
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none" 
            style={{ 
              backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', 
              backgroundSize: '24px 24px' 
            }}
          ></div>
          <h2 className="text-3xl font-black text-white mb-6 relative z-10">¿Prefieres ver el plano interactivo?</h2>
          <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto relative z-10">
            Usa nuestro mapa dinámico para ver la ubicación exacta de cada lote respecto a las áreas verdes y el ingreso principal.
          </p>
          <button className="bg-white text-[#0e534e] px-8 py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:shadow-black/10 transition-all relative z-10 transform hover:-translate-y-1">
              Ver Mapa de Proyecto
          </button>
        </div>
      </section>
    </div>
  );
};

export default FeaturedLots;