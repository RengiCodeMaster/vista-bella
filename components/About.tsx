import React from 'react';
import { 
  Leaf, Eye, Target, Gavel, Sprout, Compass, MessageCircle, 
  ArrowRight, ShieldCheck, Users, Globe 
} from 'lucide-react';

const About: React.FC = () => {
  const [scrollY, setScrollY] = React.useState(0);

  React.useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Colores extraídos del HTML proporcionado
  const colors = {
    primary: '#1b983a',
    forestDark: '#0f1a12',
    forestMuted: '#539363',
    bgLight: '#fbfaf9'
  };

  return (
    <div className="w-full bg-[#fbfaf9] text-[#0f1a12] font-sans">
      
      {/* Hero Section - Full Screen Background */}
      <section className="w-full relative bg-white z-0">
        <div className="relative w-full h-screen min-h-[700px] rounded-b-[3rem] overflow-hidden shadow-2xl">
          
          {/* Background Image */}
          <div 
            className="absolute inset-0 z-0 will-change-transform"
            style={{
              transform: `translateY(${scrollY * 0.3}px)`,
              opacity: Math.max(0.7, 1 - scrollY / 1000)
            }}
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpgmSRoKf12iveu2kiGWQS6qDIjeB_QKrP-YlQ4zxbrAxjYk43YF3v1DbvHo5I2zzOrkGXy_racBp7ClxdEyAyaZrfQ9pD5T9Hm9UbtcxWVgvaam8weB6wZNqQB0dOm_P5z6E7vZSS0aU624clpns6rvMWTlSgmM2qcIy5Hj898krb8WWukJ3iA_vtV9bo8NwiiLPHRhQpAd8WPepMo8Wybb1kUd3t9fUpKBaSXrWIJTR5ov9kfL-Ze4imykRSJwgPsDhUKjj6Y69K"
              alt="Selva de Tingo María" 
              className="w-full h-full object-cover scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black/50 to-transparent opacity-80"></div>
          </div>

          {/* Content */}
          <div className="container mx-auto px-6 h-full flex flex-col justify-center pt-20 relative z-10">
            <div 
              className="w-full text-white flex flex-col items-center text-center"
              style={{
                transform: `translateY(${-scrollY * 0.15}px)`,
                opacity: Math.max(0, 1 - scrollY / 600)
              }}
            >
              
              {/* Tag */}
              <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-[#1b983a]/20 backdrop-blur-sm text-[#4ade80] font-bold text-xs uppercase tracking-widest border border-[#1b983a]/30 animate-[fadeInDown_0.8s_ease-out]">
                  Nuestra Identidad
              </span>
              
              {/* Headline */}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight drop-shadow-2xl max-w-4xl animate-[fadeInUp_1s_ease-out_0.2s_both]">
                  Comprometidos con tu sueño en la selva
              </h1>
              
              {/* Subheadline */}
              <p className="text-lg md:text-xl text-gray-100 mb-10 leading-relaxed font-normal max-w-2xl drop-shadow-lg animate-[fadeInUp_1s_ease-out_0.4s_both]">
                  Construyendo el futuro de Tingo María con respeto absoluto a la naturaleza, transparencia y seguridad jurídica.
              </p>
              
              {/* Buttons */}
              <div className="flex flex-col sm:flex-row justify-center gap-4 animate-[fadeInUp_1s_ease-out_0.6s_both]">
                <button className="px-8 py-4 bg-[#1b983a] hover:bg-[#15803d] text-white rounded-full font-bold text-base transition-all duration-300 shadow-xl hover:shadow-[#1b983a]/40 transform hover:scale-105 hover:-translate-y-1 active:scale-95">
                    Nuestra Historia
                </button>
                <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full font-bold text-base hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105 hover:-translate-y-1 active:scale-95 group">
                    <MessageCircle size={20} className="group-hover:rotate-12 transition-transform" /> Contactar Asesor
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="px-6 py-16 max-w-[1200px] mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Misión */}
          <div className="bg-white p-10 rounded-3xl border border-[#1b983a]/10 shadow-sm relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
               <Leaf size={120} color={colors.primary} />
            </div>
            <div className="size-14 bg-[#1b983a]/10 rounded-2xl flex items-center justify-center mb-6">
               <Target className="text-[#1b983a]" size={32} />
            </div>
            <h2 className="text-2xl font-black mb-4 text-[#0f1a12]">Nuestra Misión</h2>
            <p className="text-[#539363] leading-relaxed text-lg">
                Promover el desarrollo inmobiliario eco-sostenible en la Amazonía peruana, garantizando seguridad jurídica absoluta a nuestros clientes mediante procesos transparentes y un respeto profundo por el equilibrio ecológico.
            </p>
          </div>

          {/* Visión */}
          <div className="bg-white p-10 rounded-3xl border border-[#1b983a]/10 shadow-sm relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
               <Eye size={120} color={colors.primary} />
            </div>
            <div className="size-14 bg-[#1b983a]/10 rounded-2xl flex items-center justify-center mb-6">
               <Eye className="text-[#1b983a]" size={32} />
            </div>
            <h2 className="text-2xl font-black mb-4 text-[#0f1a12]">Nuestra Visión</h2>
            <p className="text-[#539363] leading-relaxed text-lg">
                Ser el referente principal de confianza y calidad de vida en armonía con la naturaleza de Tingo María, liderando proyectos que transformen el paisaje urbano sin comprometer la herencia natural de nuestra región.
            </p>
          </div>
        </div>
      </section>

      {/* Our History */}
      <section className="px-6 py-20 bg-[#1b983a]/5">
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <span className="text-[#1b983a] font-bold text-sm uppercase tracking-widest mb-4 block">Desde las Raíces</span>
            <h2 className="text-4xl font-black mb-6 text-[#0f1a12] leading-tight">Nuestra Historia en el Corazón de la Selva</h2>
            <div className="space-y-4 text-[#539363] text-lg leading-relaxed">
              <p>Vista Bella nació de una visión compartida entre profesionales locales apasionados por Tingo María. Entendimos que el crecimiento de nuestra ciudad necesitaba un aliado que combinara la modernidad con la preservación.</p>
              <p>A lo largo de los años, hemos pasado de ser una pequeña consultora a una de las inmobiliarias más respetadas de la región, siempre manteniendo los mismos valores de honestidad que nos vieron nacer.</p>
              <p>Hoy, celebramos cientos de familias que han encontrado su lugar ideal bajo nuestro acompañamiento, asegurando que cada título de propiedad sea una base sólida para sus sueños.</p>
            </div>
          </div>
          <div className="order-1 md:order-2 relative group">
            <div className="aspect-square rounded-full border-2 border-dashed border-[#1b983a]/30 p-4">
              <img 
                className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-700 shadow-2xl" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4urQL66JvtHd7af8SMDaVNRzbT1_rjoFZgMqKXqk0svWGQE8ZIJBI4zKXwtN7GQHHjJ_XTP83C0__NnqDY8NVgT_OKAcDprJw9ZCYkF08rl8J6m7QU9S_-gMz4cqqFd_xGD57B3RL8fT87bnsrY9NlmolM4kjyyrbh7pH8TbZ3Et5B6TbGDxvx_YvdkaSCcHiOn3nO9LtoG_0CtTrO81bd36LdupFfVZHVTrkAnWZyfgDFwYXX8LtJMkA_BQ6EeEWCD46GZmZeg1T"
                alt="Historia Vista Bella" 
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl max-w-[200px] border border-[#1b983a]/10 animate-bounce-slow">
              <p className="text-[#1b983a] text-3xl font-black">+10</p>
              <p className="text-xs font-bold text-[#539363] uppercase tracking-tighter">Años de experiencia local</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars / Bento Grid */}
      <section className="px-6 py-24 max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black mb-4 text-[#0f1a12]">Por qué confiar en nosotros</h2>
          <p className="text-[#539363] max-w-xl mx-auto">Nuestros pilares fundamentales definen cada proyecto que emprendemos.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[180px]">
          {/* Legal Certainty - Big Card */}
          <div className="md:col-span-2 md:row-span-2 bg-[#1b983a] text-white p-10 rounded-3xl flex flex-col justify-end group cursor-default shadow-lg hover:shadow-xl transition-shadow">
            <div className="mb-auto">
                <Gavel size={48} className="mb-6 group-hover:scale-110 transition-transform origin-left" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Seguridad Jurídica</h3>
            <p className="text-white/80 leading-relaxed">Documentación en regla, procesos ante SUNARP y asesoría legal constante. Tu inversión está protegida por la ley en cada etapa del camino.</p>
          </div>

          {/* Sustainability */}
          <div className="md:col-span-2 bg-white border border-[#1b983a]/10 p-8 rounded-3xl flex items-start gap-6 hover:shadow-lg transition-all group">
            <div className="size-14 shrink-0 bg-[#1b983a]/10 rounded-2xl flex items-center justify-center group-hover:bg-[#1b983a] transition-colors">
               <Sprout className="text-[#1b983a] group-hover:text-white transition-colors" size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2 text-[#0f1a12]">Sostenibilidad</h3>
              <p className="text-sm text-[#539363]">Proyectos que respetan y cuidan el ecosistema local, integrando áreas verdes protegidas.</p>
            </div>
          </div>

          {/* Experience */}
          <div className="bg-white border border-[#1b983a]/10 p-8 rounded-3xl flex flex-col justify-between hover:shadow-lg transition-all group">
            <Compass className="text-[#1b983a] group-hover:scale-110 transition-transform origin-left" size={40} />
            <div>
              <h3 className="text-lg font-bold mb-1 text-[#0f1a12]">Experiencia Local</h3>
              <p className="text-xs text-[#539363] uppercase font-bold tracking-widest">Conocimiento Tingo María</p>
            </div>
          </div>

          {/* Transparency */}
          <div className="bg-white border border-[#1b983a]/10 p-8 rounded-3xl flex flex-col justify-between hover:shadow-lg transition-all group">
            <ShieldCheck className="text-[#1b983a] group-hover:scale-110 transition-transform origin-left" size={40} />
            <div>
              <h3 className="text-lg font-bold mb-1 text-[#0f1a12]">Transparencia</h3>
              <p className="text-xs text-[#539363] uppercase font-bold tracking-widest">Comunicación Directa</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-[#1b983a] font-bold text-sm uppercase tracking-widest mb-4 block">Nuestro Capital Humano</span>
              <h2 className="text-4xl font-black text-[#0f1a12]">Expertos a tu servicio</h2>
              <p className="text-[#539363] mt-4">Un equipo multidisciplinario comprometido con la excelencia y la ética profesional.</p>
            </div>
            <button className="flex items-center gap-2 text-[#1b983a] font-bold hover:gap-3 transition-all group">
                Únete al equipo <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { 
                  name: "Ricardo Santillán", 
                  role: "Director General", 
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuChM7dGF3KFjtWUG7L1apfU7ekicKOg4SUZvNRkZkhIQQZP2BIIjA4TeBcU_ZU-zZqdGDLzgk0ApSj98iPvzONrm3DRliklrbeMOLbEXV6E8e2mFDCxDJuFFsfjx9PFtC5wDv1wc75BPg-DM_1NDrlSZLdcwFwBZtDw8sYBc61SUmn7HDvWsKMsWWoJWyHeW3u3tPMIKZPgox_Mfv7uhTzesW489TeZFFiN0b_4YhDNXxJ2NAhzvAVuvOhho9VsdIDL4NgOYvEPclJj" 
              },
              { 
                  name: "Elena Vasquez", 
                  role: "Asesora Legal Senior", 
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnnNBWObEb7B7tv2a8c-Uog6EldWpon71y2yXz2P49n7KWA5K-5v0Msvc-qg1vYPfPQY0dSsTqqv8nc16xcLQi6sbmHZuLijPGx9_3xw6N3xZfZL41m6hV7kKVZG0kWZVHQn-qjMVd6EzDnOzs8M7vjhBN9oTR5YaiowvndXTMQc0EBtAgXD88pJrmM_oMzX4tJc8H45RDILmGXgJNPiq_hj6jO6lcssvb_c6UhaHLJSi7rYP2tdbf4flYoj6YqBTB1MWPjD2TElas" 
              },
              { 
                  name: "Marcos Ruiz", 
                  role: "Especialista Ambiental", 
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOeHr3XFOkxh1ld_A5rT95016eIFyOowS_pxr3rC-DURqlx-oM33FAzRnPiazCZnlWFmY5nUB15-Oc20Z87hac0td87JIsI9CSwrcirm3UfEoWAxVmme_caEYVzLT2ofN5I61GHI1_ddFokpSJwqWXRVPXjGhY7vPAcHdMLc0VlBWyj02G0-0Hrg52Dx9yqxx-bd8NwyCNroGA0zS3EDQDQnO9hVU7HSZC8vw3vGUGeqeuGVTond9ybKc7LynvxIKla-1ec1cQSjvg" 
              },
              { 
                  name: "Carla Mendez", 
                  role: "Arquitecta de Proyectos", 
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuByNNvJ8XR_R08N7ERjZabr7FISXxFWonaLSR6YWd9qaxLL5lwDyjgE2ieYpfcE1-NoUIuW2pXgTf7_vN0L5R_uFzCxZIEP1Ab6xg5U0jDxjOgKOa3xs8ljHv4gqoex6ifGhGMkl3OJYMp6SA1ZnadmIPH-YyOM_8ZH9tt6RDWb57AyYuEsC0Fhrb5--SQR0gT17GXYjKNMhHGI1_amdIC2aPpCW85lth1emQRPXaWxIJBaUT5xpLfsij0TcjgiO6nIEYmoXhSlE4sa" 
              }
            ].map((member, idx) => (
              <div key={idx} className="group text-center cursor-pointer">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-4 grayscale group-hover:grayscale-0 transition-all duration-500 shadow-sm group-hover:shadow-xl">
                  <img 
                    className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-500" 
                    src={member.img}
                    alt={member.name} 
                  />
                </div>
                <h4 className="font-bold text-lg text-[#0f1a12]">{member.name}</h4>
                <p className="text-[#1b983a] text-sm font-semibold mb-2">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;