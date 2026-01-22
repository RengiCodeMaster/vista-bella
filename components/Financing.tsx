import React, { useState } from 'react';
import { 
  Calculator, Banknote, ClipboardCheck, ShieldCheck, Check, 
  CircleHelp, ArrowRight, Download 
} from 'lucide-react';

const Financing: React.FC = () => {
  const [price, setPrice] = useState(45000);
  const [initialPayment, setInitialPayment] = useState(9000);
  const [months, setMonths] = useState(48);

  // Dynamic Calculation
  const financedAmount = price - initialPayment;
  const monthlyPayment = financedAmount > 0 && months > 0 ? financedAmount / months : 0;

  return (
    <div className="bg-[#f9fafa] text-[#0f1a19] font-sans min-h-screen pt-24 pb-12">
      <main className="max-w-[1280px] mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="mb-16 animate-fade-in-up">
          <div className="relative overflow-hidden rounded-3xl bg-[#0e534e] text-white p-12 flex flex-col items-center text-center gap-6 min-h-[400px] justify-center shadow-2xl">
            <div 
              className="absolute inset-0 opacity-20 pointer-events-none bg-cover bg-center" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCVcvMrkWf1VLRtKNEnUV9qVXnRmkZQAXFmp5hnutx6lVX3AEZ-bJb1WOcdQqs6TcvLrFbD2MtUYamUQJia_8XTfla785BWh4c0GhHB_yZblPSyX-Zbv7V4L0R0Zi2E9uzwKWz1TmGak5vzump88qYpuygzdpC3oHL9pNm10GjKfCrvnEtbxUvD4CuCC3S-9v-ujmpmtFHh6ENfvj2UGrTKrF2NDXsKnH-2uani_6rpXlO-m4J8yTdLv0c5YlZAf07GRtRCqZDno9O_')" }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e534e] via-[#0e534e]/60 to-transparent"></div>
            <div className="relative z-10 space-y-4 max-w-3xl">
              <h1 className="text-5xl font-extrabold tracking-tight leading-[1.1]">Financiamiento a Tu Medida</h1>
              <p className="text-lg text-white/80 font-medium">Hacemos realidad tu sueño de la casa propia en Tingo María con el sistema de crédito directo más ágil del mercado.</p>
              <div className="pt-4">
                <button className="bg-white text-[#0e534e] px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg flex items-center gap-2 mx-auto">
                   <Download size={20} /> Descargar Catálogo de Cuotas
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start animate-fade-in-up delay-100">
          
          {/* Payment Calculator */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-[#e8f2f1] p-8 rounded-3xl shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <Calculator className="text-[#0e534e]" size={32} />
                <h2 className="text-2xl font-bold">Simulador de Crédito Vista Bella</h2>
              </div>
              
              <div className="space-y-10">
                {/* Slider 1: Price */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-base font-semibold text-gray-700">Precio del Lote (S/)</label>
                    <span className="text-xl font-bold text-[#0e534e]">S/ {price.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="25000" 
                    max="120000" 
                    step="1000"
                    value={price}
                    onChange={(e) => {
                      const newPrice = parseInt(e.target.value);
                      setPrice(newPrice);
                      // Update initial payment proportionally if needed, or keep minimum 20%
                      if (initialPayment < newPrice * 0.2) {
                        setInitialPayment(newPrice * 0.2);
                      }
                    }}
                    className="w-full h-1.5 bg-[#d1e5e4] rounded-lg appearance-none cursor-pointer accent-[#0e534e]"
                  />
                  <div className="flex justify-between text-xs text-gray-500 font-medium">
                    <span>S/ 25,000</span>
                    <span>S/ 120,000</span>
                  </div>
                </div>

                {/* Slider 2: Initial Payment */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-base font-semibold text-gray-700">Cuota Inicial (min. 20%)</label>
                    <span className="text-xl font-bold text-[#0e534e]">S/ {Math.round(initialPayment).toLocaleString()}</span>
                  </div>
                   <input 
                    type="range" 
                    min={price * 0.2} 
                    max={price * 0.5} 
                    step="500"
                    value={initialPayment}
                    onChange={(e) => setInitialPayment(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-[#d1e5e4] rounded-lg appearance-none cursor-pointer accent-[#0e534e]"
                  />
                  <div className="flex justify-between text-xs text-gray-500 font-medium">
                    <span>20% (S/ {(price * 0.2).toLocaleString()})</span>
                    <span>50% (S/ {(price * 0.5).toLocaleString()})</span>
                  </div>
                </div>

                {/* Slider 3: Months */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-base font-semibold text-gray-700">Plazo de Pago</label>
                    <span className="text-xl font-bold text-[#0e534e]">{months} Meses</span>
                  </div>
                   <input 
                    type="range" 
                    min="12" 
                    max="60" 
                    step="12"
                    value={months}
                    onChange={(e) => setMonths(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-[#d1e5e4] rounded-lg appearance-none cursor-pointer accent-[#0e534e]"
                  />
                  <div className="flex justify-between text-xs text-gray-500 font-medium">
                    <span>12 Meses</span>
                    <span>60 Meses</span>
                  </div>
                </div>
              </div>

              {/* Result Panel */}
              <div className="mt-12 p-8 rounded-2xl bg-[#0e534e]/5 border border-[#0e534e]/10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#0e534e]/70 mb-1">Tu Cuota Mensual Estimada</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black text-[#0e534e]">S/ {Math.round(monthlyPayment).toLocaleString()}</span>
                    <span className="text-gray-500 font-medium">/ mes</span>
                  </div>
                </div>
                <button className="w-full md:w-auto bg-[#0e534e] text-white px-8 py-4 rounded-xl font-bold hover:scale-[1.02] transition-transform shadow-md">
                    Iniciar Evaluación
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-[#e8f2f1] flex gap-4 shadow-sm group hover:border-[#0e534e]/30 transition-colors">
                <div className="size-12 rounded-xl bg-[#0e534e]/10 flex items-center justify-center text-[#0e534e] shrink-0 group-hover:bg-[#0e534e] group-hover:text-white transition-all">
                  <Banknote size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Pago al Contado</h4>
                  <p className="text-sm text-gray-600">Obtén un descuento exclusivo del 10% sobre el precio de lista.</p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-[#e8f2f1] flex gap-4 shadow-sm group hover:border-[#0e534e]/30 transition-colors">
                <div className="size-12 rounded-xl bg-[#0e534e]/10 flex items-center justify-center text-[#0e534e] shrink-0 group-hover:bg-[#0e534e] group-hover:text-white transition-all">
                  <ClipboardCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Crédito Directo</h4>
                  <p className="text-sm text-gray-600">Sin trámites bancarios. Evaluación en menos de 24 horas con DNI.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Requirements and Sidebar */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-[#e8f2f1] p-8 rounded-3xl shadow-sm h-full">
              <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                <ShieldCheck className="text-[#0e534e]" size={28} />
                Requisitos para el Crédito
              </h3>
              
              <div className="space-y-6">
                {[
                  { title: "Copia de DNI Vigente", desc: "Titular y cónyuge (si aplica)." },
                  { title: "Recibo de Servicios", desc: "Luz o agua con antigüedad no mayor a 2 meses." },
                  { title: "Sustento de Ingresos", desc: "Boletas de pago, PDTs o estados de cuenta bancarios." },
                  { title: "Cuota Inicial Mínima", desc: "Equivalente al 20% del valor total del terreno." }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="size-6 rounded-full bg-[#0e534e]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="text-[#0e534e]" size={14} />
                    </div>
                    <div>
                      <p className="font-bold text-base">{item.title}</p>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-10 border-t border-[#e8f2f1]">
                <div className="bg-[#f2f8f7] p-6 rounded-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <CircleHelp className="text-[#0e534e]" size={24} />
                    <p className="font-bold">¿Dudas sobre tu crédito?</p>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">Agenda una asesoría gratuita con nuestros especialistas financieros hoy mismo.</p>
                  <button className="inline-flex items-center text-[#0e534e] font-bold hover:underline gap-1">
                    Conversar por WhatsApp <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Trusted Badge */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#E7E1D8] to-[#D9D2C6] flex items-center gap-5 shadow-sm">
              <div className="size-16 rounded-full bg-white/50 flex items-center justify-center text-[#0e534e]/80">
                <ShieldCheck size={36} />
              </div>
              <div>
                <p className="font-bold text-[#0e534e]">Financiamiento Directo Seguro</p>
                <p className="text-xs text-[#0e534e]/70">Garantizado por el respaldo inmobiliario de Vista Bella, Tingo María.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Note */}
        <div className="mt-20 text-center max-w-2xl mx-auto">
          <p className="text-xs text-gray-400 leading-relaxed uppercase tracking-[0.1em] font-medium">
             * El presente simulador es solo referencial y no constituye una oferta contractual. Las cuotas finales y la tasa de interés están sujetas a evaluación crediticia por parte del departamento comercial de Vista Bella.
          </p>
        </div>

      </main>
    </div>
  );
};

export default Financing;