import React from 'react';
import { motion } from 'framer-motion';
import { 
  Search, Plus, Minus, Crosshair, Home, Car, Plane, 
  MapPin, Calendar, Trees, Download, ArrowRight
} from 'lucide-react';

const LocationMap: React.FC = () => {
  return (
    <div className="bg-[#fafaf9] text-[#101914] font-sans pt-24 pb-20 min-h-screen">
      <main className="max-w-7xl mx-auto px-6 space-y-12">
        
        {/* PageHeading Component */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-3"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl md:text-5xl font-black leading-tight tracking-tight text-[#101914]"
          >
            Ubicación Estratégica:<br/><span className="text-[#1f7a4d]">Cerca de Todo</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-lg text-[#578e73] max-w-2xl font-medium"
          >
            Conoce la conectividad y los servicios que rodean a Vista Bella en Tingo María. El balance perfecto entre naturaleza y ciudad.
          </motion.p>
        </motion.div>

        {/* Hero Section: Map and Key Stats */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          
          {/* Map Component (Hero) */}
          <div className="lg:col-span-8 h-[600px] relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full h-full rounded-xl overflow-hidden shadow-sm border border-gray-200 bg-gray-100 relative"
            >
              {/* Embedded Google Maps */}
              <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31545.0!2d-76.0105!3d-9.2905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMTcnMjUuOCJTIDc2wrAwMCczNy44Ilc!5e0!3m2!1ses!2spe!4v1708456201344!5m2!1ses!2spe"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              
              {/* Map Controls */}
              <div className="absolute bottom-6 right-6 flex flex-col gap-3 z-10">
                <div className="bg-white rounded-xl shadow-xl flex flex-col border border-gray-100 overflow-hidden">
                  <button className="p-3 hover:bg-gray-50 border-b border-gray-100 transition-colors text-gray-600">
                    <Plus size={20} />
                  </button>
                  <button className="p-3 hover:bg-gray-50 transition-colors text-gray-600">
                    <Minus size={20} />
                  </button>
                </div>
                <button className="bg-white p-3 rounded-xl shadow-xl border border-gray-100 text-[#1f7a4d] hover:bg-gray-50 transition-colors">
                  <Crosshair size={20} />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Stats & Quick Actions Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Stats Components */}
            <div className="bg-white p-6 rounded-xl border border-[#d3e4db] flex flex-col gap-4 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-[#1f7a4d]/10 rounded-lg flex items-center justify-center text-[#1f7a4d]">
                  <Car size={24} />
                </div>
                <span className="text-xs font-bold text-[#578e73] uppercase tracking-widest">Tiempo Estimado</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Al Centro (Plaza)</p>
                <p className="text-3xl font-black text-[#101914]">15 min</p>
              </div>
              <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-[#1f7a4d]"></div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#d3e4db] flex flex-col gap-4 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-[#1f7a4d]/10 rounded-lg flex items-center justify-center text-[#1f7a4d]">
                  <Plane size={24} />
                </div>
                <span className="text-xs font-bold text-[#578e73] uppercase tracking-widest">Conectividad</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Al Aeropuerto</p>
                <p className="text-3xl font-black text-[#101914]">20 min</p>
              </div>
              <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                <div className="w-1/2 h-full bg-[#1f7a4d]"></div>
              </div>
            </div>

            {/* CTA Card */}
            <div className="bg-[#1f7a4d] p-6 rounded-xl text-white flex flex-col gap-4 shadow-lg">
              <h3 className="text-xl font-bold">¿Cómo llegar ahora?</h3>
              <p className="text-white/80 text-sm">Abre la ubicación exacta en tu aplicación de navegación preferida.</p>
              <div className="grid grid-cols-2 gap-3">
                <button className="bg-white/10 hover:bg-white/20 p-3 rounded-lg flex items-center justify-center gap-2 text-sm font-bold transition-colors">
                    Google Maps
                </button>
                <button className="bg-white/10 hover:bg-white/20 p-3 rounded-lg flex items-center justify-center gap-2 text-sm font-bold transition-colors">
                    Waze
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* SectionHeader Component */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="pt-8 border-t border-gray-200"
        >
          <h2 className="text-3xl font-bold tracking-tight text-[#101914]">Puntos de Interés y Accesos</h2>
          <p className="text-[#578e73] font-medium mt-2">Explora los servicios y lugares emblemáticos a pocos minutos de tu futuro hogar.</p>
        </motion.div>

        {/* Landmark Bento Grid */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          
          {/* Landmark 1: Schools */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.1, duration: 0.5 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="lg:col-span-2 bg-white rounded-xl border border-gray-200 overflow-hidden group shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div className="h-48 relative overflow-hidden">
              <img 
                alt="Colegios" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjrGlSNka_hdQLyG6SJrpDaz0c_bTu2i6ojYY1QWo1k6f9anzppYW-HG4pnZp0khzCpjZCHeMyQWgX5zynCSgYsqv4r5NcoD8CarCBlo3aeSudi9fC0EmGAjhxDjlQBk9B_xnOzsVgeVZgtU8IGr2o8DZyGekKeirmX1arGwkIKbjtqzZUo4SwCANLjTLr-HRw-J-EDsJH__yD32w5AnReNxEdmS7uQqiX1CEjY0qCBDPaumc6wXBSSvkJF6vKu7y1Jx-sWFKNHxcO"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-[#1f7a4d] shadow-sm">
                Educación
              </div>
            </div>
            <div className="p-6">
              <h4 className="text-lg font-bold text-[#101914]">Colegios de Prestigio</h4>
              <p className="text-sm text-gray-500 mt-1">Instituciones educativas a menos de 10 min, garantizando el futuro de tus hijos.</p>
            </div>
          </motion.div>

          {/* Landmark 2: Markets */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.2, duration: 0.5 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="bg-white rounded-xl border border-gray-200 overflow-hidden group shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div className="h-48 relative overflow-hidden">
              <img 
                alt="Mercados" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDE_3c-kRlBJOuwayXBtqP5-9z3cmkPEKstKsN14cEcoZYyjKWPgKHPQg7gJKHv6a8JEco0XnEmVuctBsm1A46XDXnzWAyBLbpX_9Ykt2mGyILuCB6PjOXdO4327J2EXmKvOqqGxttPjpixP6cJdWkw6ZeahbOTX3vJyrZ_Z4Og195VnWSy_owmN6jI8L8ccUAkaWIA_Q4B0SCYJXM0qkCjBuchyHuBmbDpchnmXn6pGmMZ7PreN3QY3Hzvf3DBlWrtpS0lrK3FIuoV"
              />
            </div>
            <div className="p-6">
              <h4 className="text-lg font-bold text-[#101914]">Mercados Locales</h4>
              <p className="text-sm text-gray-500 mt-1">Productos frescos y orgánicos del Huallaga a tu alcance diario.</p>
            </div>
          </motion.div>

          {/* Landmark 3: Roads */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.3, duration: 0.5 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="bg-white rounded-xl border border-gray-200 overflow-hidden group shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div className="h-48 relative overflow-hidden">
              <img 
                alt="Vías de Acceso" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyX1GzKX56mc1N05hmhrYvn5u7GLYFkz1lfcE9xea7fHOtgW80fcqQ5RzYZh3Z8_Qhu9wQiHqKtmUBuKlKyT9tCquxohxrtJO1DlrxKh0oLsILw2Xc5SlTdigFIrvrjW-TjBfeiNaRUbk_7xKggiQAZjued_NcG3I7fjygzzSJa_Uq7nxiLcXVMz06noH-bte19EHjFtRP6P4pn7JqP9RmCYFyjHNnt_-SOEWhE3C9OTTJXDjO8IUVZamSPVAeVeRapS83nTPn-PGM"
              />
              <div className="absolute bottom-4 left-4 bg-[#1f7a4d] text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-tighter">
                Acceso asfaltado
              </div>
            </div>
            <div className="p-6">
              <h4 className="text-lg font-bold text-[#101914]">Vías de Acceso</h4>
              <p className="text-sm text-gray-500 mt-1">Carreteras modernas que facilitan un viaje cómodo y rápido.</p>
            </div>
          </motion.div>

          {/* Landmark 4: National Park */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.4, duration: 0.5 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="lg:col-span-2 bg-[#e9f1ed] rounded-xl p-8 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div>
              <Trees className="text-4xl text-[#1f7a4d]" size={40} />
              <h4 className="text-2xl font-black mt-4 text-[#101914]">Parque Nacional Tingo María</h4>
              <p className="text-gray-600 mt-2 font-medium">Vive a las puertas de uno de los paraísos naturales más importantes del Perú. Aire puro y vistas a la 'Bella Durmiente' garantizadas.</p>
            </div>
            <div className="flex items-center gap-4 mt-6">
              <div className="flex -space-x-2">
                <img alt="avatar" className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2EoeZ4Ao7EaGpHimkidzjJSZArcP44U95TVMD8h9m0D2h95dUdcnSpxbsmp6gk5AIjATjUkmuymwmCt1P5_gdG-_JoYkpudKo9HLRoaq_36X919auxX5rDWl9so85SYhwA_dadxUnKVL-A0S7e6nyE21jSHcBTvODrQnKwfby7TF5a-S7JtxREq9i1ptrn1rWL2niOjPZhbn6xY3XL8_dXQTqx4-gmeu6sYf2WmP4ocCUCNz1PUcY6jBtihXqSIjog-9X3FEPLZrf"/>
                <img alt="avatar" className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6NYavL0jEXavZe15uRE7GvUVZU_EGV1KLLwmDXFvZvP90I0Vk8uyEO2nFq0kWmw2EhWOSfaqi87NIjk5HsFs6D9MiC8nAUx7bp-SEJqLNPwzgcuLACiGNoUgrrjMVZnRpJpaI76GplZvaZNxE26tWdybB4c8DK_qkN15tkkzGcNUCBtX_ePXeqzdnDl0aPH_p4PLq4NHnztGb1VJ7EpxuhLtWyDkM49K6a13MJkzZBrfuqiHqM2eaCHNW8TDJ4RGbcGvtIoJCBl6R"/>
                <div className="w-8 h-8 rounded-full border-2 border-white bg-[#1f7a4d] text-[10px] flex items-center justify-center text-white font-bold">+500</div>
              </div>
              <span className="text-xs font-bold text-[#1f7a4d] uppercase">Familias ya interesadas</span>
            </div>
          </motion.div>

          {/* Landmark 5: Banks/Services */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.5, duration: 0.5 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="lg:col-span-2 bg-white rounded-xl border border-gray-200 flex items-center p-6 gap-6 shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0">
              <img 
                alt="Servicios" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6NC8phqydxbLWVwM3YNWh_AW60rYW_2FLFmPr3MUCXWius6bVNgMs9YVw2U5Az16XEXP6rv3ITfkmyzu0ARhi_25hQw0IlpfnGI4DuxuJGZF7G3dZ0PdVtNNZ8KjDFylG8DOj-SZjTLIuCV0q42rdmAnHwOlvFPjTR-QN0LbY-CriWRjvFRlqFnTuz65c6GrfiWRYB9yB7mS_HsbyHZLodTVpX7b7KoWSSHlJmD-ppe1xoKmLhZEEKMOPmxD8nYLLvwFBhm5ZqoHl"
              />
            </div>
            <div>
              <h4 className="text-lg font-bold text-[#101914]">Bancos y Servicios</h4>
              <p className="text-sm text-gray-500">Cajeros, bancos y oficinas administrativas a 12 minutos del proyecto.</p>
              <div className="flex gap-2 mt-3">
                <span className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center text-[10px] font-bold text-gray-600">BCP</span>
                <span className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center text-[10px] font-bold text-gray-600">BN</span>
                <span className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center text-[10px] font-bold text-gray-600">IB</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Footer Contact Link */}
        <div className="flex flex-col items-center justify-center py-12 text-center gap-6 animate-fade-in-up delay-300">
          <h3 className="text-2xl font-bold text-[#101914]">¿Listo para visitarnos?</h3>
          <p className="text-gray-500 max-w-md">Agenda una visita guiada personalizada y conoce el terreno donde construirás tu futuro.</p>
          <div className="flex gap-4">
            <button className="bg-[#1f7a4d] text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity">
                <Calendar size={20} />
                Agendar Visita
            </button>
            <button className="border border-[#1f7a4d] text-[#1f7a4d] px-8 py-3 rounded-xl font-bold hover:bg-[#1f7a4d]/5 transition-colors">
                Descargar Brochure
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LocationMap;