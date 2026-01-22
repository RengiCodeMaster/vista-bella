import React from 'react';
import { Route, Zap, Droplets, Lightbulb, ArrowRight, Download, Info } from 'lucide-react';

const ProjectStatus: React.FC = () => {
  return (
    <div className="bg-[#fafaf9] text-[#0f1a19] min-h-screen pt-24 pb-20 font-sans">
      <main className="max-w-[1200px] mx-auto px-6 md:px-10 space-y-16">
        
        {/* Page Heading */}
        <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-l-4 border-[#0e534e] pl-6 animate-fade-in-up">
          <div className="max-w-2xl space-y-4">
            <span className="text-[#0e534e] font-bold tracking-widest uppercase text-xs">Infraestructura de Vanguardia</span>
            <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight text-[#0e534e]">
              05. Servicios y Avance de Obra
            </h1>
            <p className="text-[#53938f] text-lg leading-relaxed">
              Comprometidos con la excelencia. En Vista Bella Tingo María, garantizamos servicios básicos de primer nivel bajo estándares arquitectónicos modernos y total transparencia.
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="text-xs font-semibold text-[#0e534e]/60 uppercase">Última actualización</span>
            <span className="text-sm font-bold bg-[#0e534e]/10 text-[#0e534e] px-3 py-1 rounded-full">Octubre 2023</span>
          </div>
        </section>

        {/* Services Grid Section */}
        <section className="space-y-8 animate-fade-in-up delay-100">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-[#0e534e]">Estado de Infraestructura</h2>
            <div className="h-px grow bg-[#0e534e]/10"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Service Card 1 - Vías */}
            <div className="bg-white p-6 rounded-xl border border-[#0e534e]/5 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 rounded-lg bg-[#0e534e]/5 flex items-center justify-center text-[#0e534e] mb-6 group-hover:scale-110 transition-transform">
                <Route size={30} />
              </div>
              <h3 className="text-lg font-bold mb-4">Vías de Acceso</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-bold uppercase text-[#0e534e]/60">
                  <span>Nivelación</span>
                  <span>60%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#EBB437]" style={{ width: '60%' }}></div>
                </div>
                <p className="text-sm text-slate-500 italic">Estado: En progreso</p>
              </div>
            </div>

            {/* Service Card 2 - Luz */}
            <div className="bg-white p-6 rounded-xl border border-[#0e534e]/5 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 rounded-lg bg-[#0e534e]/5 flex items-center justify-center text-[#0e534e] mb-6 group-hover:scale-110 transition-transform">
                <Zap size={30} />
              </div>
              <h3 className="text-lg font-bold mb-4">Luz Eléctrica</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-bold uppercase text-[#0e534e]/60">
                  <span>Instalación</span>
                  <span>100%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#0e534e]" style={{ width: '100%' }}></div>
                </div>
                <p className="text-sm text-[#0e534e] font-bold">Completado</p>
              </div>
            </div>

            {/* Service Card 3 - Agua */}
            <div className="bg-white p-6 rounded-xl border border-[#0e534e]/5 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 rounded-lg bg-[#0e534e]/5 flex items-center justify-center text-[#0e534e] mb-6 group-hover:scale-110 transition-transform">
                <Droplets size={30} />
              </div>
              <h3 className="text-lg font-bold mb-4">Agua Potable</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-bold uppercase text-[#0e534e]/60">
                  <span>Tuberías</span>
                  <span>40%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#EBB437]" style={{ width: '40%' }}></div>
                </div>
                <p className="text-sm text-slate-500 italic">Estado: Excavación</p>
              </div>
            </div>

            {/* Service Card 4 - Alumbrado */}
            <div className="bg-white p-6 rounded-xl border border-[#0e534e]/5 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 rounded-lg bg-[#0e534e]/5 flex items-center justify-center text-[#0e534e] mb-6 group-hover:scale-110 transition-transform">
                <Lightbulb size={30} />
              </div>
              <h3 className="text-lg font-bold mb-4">Alumbrado Público</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-bold uppercase text-[#0e534e]/60">
                  <span>Instalación</span>
                  <span>100%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#0e534e]" style={{ width: '100%' }}></div>
                </div>
                <p className="text-sm text-[#0e534e] font-bold">Completado</p>
              </div>
            </div>
          </div>
        </section>

        {/* Progress Gallery */}
        <section className="space-y-8 animate-fade-in-up delay-200">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-[#0e534e]">Registro Visual de Obra</h2>
            <button className="text-sm font-bold text-[#0e534e] hover:underline flex items-center gap-1">
              Ver galería completa <ArrowRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Photo 1 */}
            <div className="flex flex-col gap-4 group cursor-pointer">
              <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg border-2 border-white">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDODbYu8jpkTOePYuxeFCgi9YsOdD1IZeKf67YQ6Nnn3c8I1fBHcJ2q5EGDcJ9n5Zl6vXjPTF9IxsPGOGaROVsaQmAxH_VzF_GIwlQMulsk50y7B_sm-cLdnVEaofpymXQcHzocKIFFMyH1gJ2G-ihKo-XQ05GbrElXXcb1l2wda4a7ITp4u2Tam9QPHtIC3Fa3I7KI04iZyRqnUJsdpyATaikTmriVhm_ECdZG-9Soo_v-fd2swDmuQx6JWJWZ2Vy6Pir9bLxupQpd" 
                  alt="Nivelación de Terreno" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="px-2">
                <h4 className="font-bold text-sm text-[#0f1a19]">Nivelación de Terreno</h4>
                <p className="text-xs text-slate-500">Sector Norte - Fase A</p>
              </div>
            </div>

            {/* Photo 2 */}
            <div className="flex flex-col gap-4 group cursor-pointer">
              <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg border-2 border-white">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBS4zEcMUiLZ9fKd1uQvzwW594L3yUDkMdOop6iPfv8KueylkzFuWcTo5CpdX05kRKo__7LP-X9wV77PDdPv0zRUWHilnTH9SreTKfw4CeNuc-6c7KDB6d-zvda969hnZBRXD6_vVavc9lXVM6JlYh6LjGDJ1I7buAQgP_xFRyvA9f1fnJ0NdsfQWLiVMnhgnwjvk0sWRdPkRDuOZXGNlhtiQupKXDbU8i6jUxNoXvvQgWGtsHt18fLwe3p-mDc-gQtnDv8PJJ6WnQ" 
                  alt="Alumbrado Operativo" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="px-2">
                <h4 className="font-bold text-sm text-[#0f1a19]">Alumbrado Operativo</h4>
                <p className="text-xs text-slate-500">Avenida Principal</p>
              </div>
            </div>

            {/* Photo 3 */}
            <div className="flex flex-col gap-4 group cursor-pointer">
              <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg border-2 border-white">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe5RwhO03w-7JBjBmkcjqQR6H6eq7jI7k1200DSlNsSNPaP6bFgzovlwJPfBKgafAHsg3hiANGYqc5jQdJmPwSIv9p2AguegXvvGXb_A5N4a3G0s66mSh7VHc4iG6lP8gTFvx5NouAZGN2QJ8tyoslFxSar5CQgMqTBx9c7H5FArzsUIpVP23E6_3lQ2llhEwGzdVJorBjrH9Au6ZdQoSXg7Lo3ZX8J9UnXJvjV8I7MP5Hk5n1sEzLkrn5sWtNa4XZXFCKlzdVAnQ2" 
                  alt="Red de Saneamiento" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="px-2">
                <h4 className="font-bold text-sm text-[#0f1a19]">Red de Saneamiento</h4>
                <p className="text-xs text-slate-500">Sector Sur - Conexión Principal</p>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Footer / CTA */}
        <section className="bg-[#0e534e]/5 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-[#0e534e]/10 animate-fade-in-up delay-300">
          <div className="max-w-xl space-y-4 text-center md:text-left">
            <h3 className="text-2xl font-bold text-[#0f1a19]">¿Deseas conocer los detalles técnicos?</h3>
            <p className="text-slate-600">
              Descarga nuestro dossier completo de infraestructura para revisar los planos, materiales y cronogramas aprobados por la municipalidad de Tingo María.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="flex items-center gap-2 bg-[#0e534e] text-white px-8 py-4 rounded-xl font-bold hover:shadow-xl hover:-translate-y-[2px] transition-all">
              <Download size={20} /> Dossier Técnico
            </button>
            <button className="flex items-center gap-2 bg-white text-[#0e534e] border border-[#0e534e]/20 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all">
              <Info size={20} /> Más Detalles
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ProjectStatus;