import React from 'react';
import { 
  ArrowLeft, Share2, Heart, MessageCircle, Video, 
  Ruler, ArrowUp, Droplets, Mountain, FileCheck, Leaf,
  MapPin, Hospital, ShoppingCart, GraduationCap, ChevronRight
} from 'lucide-react';

interface PropertyDetailProps {
  onBack: () => void;
}

const PropertyDetail: React.FC<PropertyDetailProps> = ({ onBack }) => {
  return (
    <div className="bg-[#fbfaf9] min-h-screen text-[#101914] font-sans">
      {/* Breadcrumb & Navigation */}
      <div className="container mx-auto px-6 pt-6 pb-2">
        <div className="flex items-center text-sm text-gray-500 gap-2 mb-6">
           <button onClick={onBack} className="hover:text-[#0f3933]">Inicio</button>
           <ChevronRight size={14} />
           <span className="hover:text-[#0f3933] cursor-pointer">Tingo María</span>
           <ChevronRight size={14} />
           <span className="text-[#0f3933] font-semibold">Lote Esmeralda</span>
        </div>
      </div>

      <div className="container mx-auto px-6 pb-20">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-start mb-8 gap-4">
          <div className="space-y-3">
             <div className="flex gap-2">
                <span className="bg-gray-200 text-gray-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">Sector A</span>
                <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div> Disponible
                </span>
             </div>
             <h1 className="text-4xl md:text-5xl font-black text-[#0f3933] tracking-tight">
               Lote Esmeralda <span className="font-light text-gray-400">#24</span>
             </h1>
             <p className="text-[#53938f] text-lg max-w-2xl leading-relaxed">
               Un refugio exclusivo rodeado de orquídeas y vegetación tropical, con vistas panorámicas al valle de Tingo María.
             </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 bg-white rounded-full text-sm font-bold text-gray-700 hover:bg-gray-50 shadow-sm transition-all">
              <Share2 size={16} /> Compartir
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 bg-white rounded-full text-sm font-bold text-gray-700 hover:bg-gray-50 shadow-sm transition-all">
              <Heart size={16} /> Favorito
            </button>
          </div>
        </div>

        {/* Main Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Content (8 cols) */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Gallery */}
            <div className="grid grid-cols-2 gap-4 h-[500px]">
              <div className="col-span-1 h-full relative rounded-3xl overflow-hidden group">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpgmSRoKf12iveu2kiGWQS6qDIjeB_QKrP-YlQ4zxbrAxjYk43YF3v1DbvHo5I2zzOrkGXy_racBp7ClxdEyAyaZrfQ9pD5T9Hm9UbtcxWVgvaam8weB6wZNqQB0dOm_P5z6E7vZSS0aU624clpns6rvMWTlSgmM2qcIy5Hj898krb8WWukJ3iA_vtV9bo8NwiiLPHRhQpAd8WPepMo8Wybb1kUd3t9fUpKBaSXrWIJTR5ov9kfL-Ze4imykRSJwgPsDhUKjj6Y69K" 
                  alt="Vista Principal" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-md text-white px-4 py-2 rounded-lg text-sm font-medium">
                  Vista Principal del Terreno
                </div>
              </div>
              <div className="col-span-1 grid grid-rows-2 gap-4 h-full">
                <div className="rounded-3xl overflow-hidden group">
                   <img src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Detalle" />
                </div>
                <div className="rounded-3xl overflow-hidden group relative cursor-pointer">
                   <img src="https://images.unsplash.com/photo-1534531173927-aeb928d54385?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Detalle" />
                   <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <span className="text-white font-bold text-lg">+12 fotos</span>
                   </div>
                </div>
              </div>
            </div>

            {/* About Section */}
            <div>
              <h3 className="text-2xl font-bold text-[#0f3933] mb-4 flex items-center gap-2">
                 <FileCheck size={24} className="text-[#0f3933]"/> Sobre esta propiedad
              </h3>
              <div className="text-gray-600 space-y-4 leading-relaxed text-lg">
                <p>
                  Ubicado estratégicamente en la zona alta del Sector A, el Lote Esmeralda ofrece una elevación que garantiza brisa constante y una temperatura agradable durante todo el año. Este terreno de 1,200m² destaca por su topografía suave, ideal para una construcción ecológica en varios niveles.
                </p>
                <p>
                  El terreno cuenta con árboles frutales nativos y una delimitación natural de palmeras reales. A solo 15 minutos de la Plaza de Armas de Tingo María, combina la privacidad total con la cercanía a servicios esenciales.
                </p>
              </div>
            </div>

            {/* Technical Specs */}
            <div className="bg-[#f0f0ee] rounded-3xl p-8 border border-[#e8f2f1]">
              <h3 className="text-xl font-bold text-[#0f3933] mb-8">Especificaciones Técnicas</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-4">
                 {[
                    { icon: Ruler, label: "ÁREA TOTAL", val: "1,250.00 m²" },
                    { icon: ArrowUp, label: "ALTITUD", val: "640 m.s.n.m." },
                    { icon: Droplets, label: "SUMINISTRO", val: "Agua & Luz" },
                    { icon: Mountain, label: "TOPOGRAFÍA", val: "Pendiente Suave" },
                    { icon: FileCheck, label: "DOCUMENTACIÓN", val: "Título RRPP" },
                    { icon: Leaf, label: "CATEGORÍA", val: "Sostenible" },
                 ].map((spec, idx) => (
                    <div key={idx} className="flex gap-4 items-start">
                       <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#0f3933] shadow-sm shrink-0">
                          <spec.icon size={20} />
                       </div>
                       <div>
                          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">{spec.label}</p>
                          <p className="font-bold text-[#0f3933] text-lg leading-none">{spec.val}</p>
                       </div>
                    </div>
                 ))}
              </div>
            </div>

            {/* Location Map Section */}
            <div>
               <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-[#0f3933] flex items-center gap-2">
                     <MapPin size={24} className="text-[#0f3933]"/> Ubicación y Conectividad
                  </h3>
                  <span className="bg-[#dcfce7] text-[#166534] px-3 py-1 rounded-full text-xs font-bold">
                    15 min de Tingo María
                  </span>
               </div>
               
               <div className="relative rounded-3xl overflow-hidden h-80 w-full shadow-md group">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC297MxdD3eKbNhojP8Cjy7ev7osIbbrKcAhjTRpa5M5K65XtmwQqFCx_kGUYdtyzpk6JQjUZpGzmST1LhC0MLgW4SGcsaGw7YVK6sRqanwCdn0HxLAi3__gjx_dwbKa5BihEWgCsJTrR7jwecFhTyxxqcVDbVkX2WGVIv1pMAt8m-w0Ooec7JkfZnttuk58_WGrq5a_k3oVFpvc_FbgQ1Ch7Km4-nAvC6gdBvyYI4NCF1V1DUU10INSOtZIwVVDYi5c4P_-oRNLWKs" 
                    alt="Mapa de Ubicación" 
                    className="w-full h-full object-cover"
                  />
                  {/* Map Overlay Cards */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row gap-3">
                     <div className="bg-white/95 backdrop-blur-sm px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 flex-1 border border-gray-100">
                        <div className="bg-[#0f3933] p-1.5 rounded text-white"><Hospital size={16}/></div>
                        <div>
                           <p className="text-[10px] text-gray-500 font-bold uppercase">Hospital Regional</p>
                           <p className="text-sm font-bold text-[#0f3933]">12 min en auto</p>
                        </div>
                     </div>
                     <div className="bg-white/95 backdrop-blur-sm px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 flex-1 border border-gray-100">
                        <div className="bg-[#0f3933] p-1.5 rounded text-white"><ShoppingCart size={16}/></div>
                        <div>
                           <p className="text-[10px] text-gray-500 font-bold uppercase">Mercado Central</p>
                           <p className="text-sm font-bold text-[#0f3933]">15 min en auto</p>
                        </div>
                     </div>
                     <div className="bg-white/95 backdrop-blur-sm px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 flex-1 border border-gray-100">
                        <div className="bg-[#0f3933] p-1.5 rounded text-white"><GraduationCap size={16}/></div>
                        <div>
                           <p className="text-[10px] text-gray-500 font-bold uppercase">Colegios</p>
                           <p className="text-sm font-bold text-[#0f3933]">10 min en auto</p>
                        </div>
                     </div>
                  </div>
                  {/* Central Marker */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                     <div className="bg-[#0f3933] text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg mb-1">
                        Lote Esmeralda
                     </div>
                     <MapPin size={32} className="text-[#0f3933] fill-[#0f3933] drop-shadow-xl" />
                  </div>
               </div>
            </div>

          </div>

          {/* Right Sidebar (Sticky) - 4 cols */}
          <div className="lg:col-span-4">
             <div className="sticky top-28 space-y-6">
                
                {/* Price Card */}
                <div className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
                   <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">PRECIO TOTAL</p>
                   <div className="flex items-baseline gap-1 mb-8">
                      <span className="text-4xl font-black text-[#0f3933]">$45,000</span>
                      <span className="text-lg text-gray-500 font-medium">USD</span>
                   </div>

                   <div className="space-y-4 mb-8 text-sm text-gray-600">
                      <div className="flex justify-between">
                         <span>Cuota inicial (20%)</span>
                         <span className="font-bold text-[#0f3933]">$9,000 USD</span>
                      </div>
                      <div className="flex justify-between">
                         <span>Financiamiento (36 meses)</span>
                         <span className="font-bold text-[#0f3933]">$1,085/mes</span>
                      </div>
                      <div className="flex justify-between">
                         <span>Tasa preferencial</span>
                         <span className="font-bold text-[#0f3933]">8.5% anual</span>
                      </div>
                   </div>

                   <div className="space-y-3">
                      <button className="w-full py-4 bg-[#0f3933] text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#164e46] transition-colors shadow-lg shadow-[#0f3933]/20">
                         <MessageCircle size={20} /> Contactar vía WhatsApp
                      </button>
                      <button className="w-full py-4 bg-white border border-[#0f3933] text-[#0f3933] rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
                         Solicitar Videollamada
                      </button>
                      <p className="text-[10px] text-center text-gray-400 font-bold uppercase mt-2 tracking-wide">
                        Asesoría gratuita por tiempo limitado
                      </p>
                   </div>
                </div>

                {/* Sustainability Bonus */}
                <div className="bg-[#e8ecea] p-6 rounded-3xl border border-gray-200">
                   <div className="flex items-center gap-2 mb-3">
                      <Leaf size={18} className="text-[#0f3933]" />
                      <h4 className="font-bold text-[#0f3933] text-sm">Sostenibilidad Vista Bella</h4>
                   </div>
                   <p className="text-xs text-gray-600 leading-relaxed mb-4">
                      Este lote incluye un bono de diseño para **recolección de aguas pluviales** y asesoría para paneles solares.
                   </p>
                   <button className="text-xs font-bold text-[#0f3933] uppercase underline tracking-wider hover:text-green-700">
                      Ver Política Ambiental
                   </button>
                </div>

                {/* Social Proof */}
                <div className="flex items-center gap-3 px-2">
                   <div className="flex -space-x-3">
                      <img className="w-8 h-8 rounded-full border-2 border-white" src="https://i.pravatar.cc/100?img=1" alt="User" />
                      <img className="w-8 h-8 rounded-full border-2 border-white" src="https://i.pravatar.cc/100?img=5" alt="User" />
                      <img className="w-8 h-8 rounded-full border-2 border-white" src="https://i.pravatar.cc/100?img=8" alt="User" />
                   </div>
                   <p className="text-xs text-gray-500 italic">
                      <span className="font-bold text-gray-800">3 personas</span> han solicitado información hoy.
                   </p>
                </div>

             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;