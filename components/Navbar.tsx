import React, { useState, useEffect } from 'react';
import { Menu, X, Mountain } from 'lucide-react';
import { PageView } from '../types';

interface NavbarProps {
  currentView: PageView;
  onNavigate: (view: PageView) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Cambiamos el estado si bajamos más de 50px
      const scrolled = window.scrollY > 50;
      setIsScrolled(scrolled);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determinar estilos basados en si es la página de inicio y si se ha hecho scroll
  const isHome = currentView === 'home';
  
  // Si NO es home, siempre es blanca (scrolled state forzado)
  // Si es home, depende del scroll
  const showWhiteBackground = !isHome || isScrolled;

  // Clases dinámicas para transición suave
  const navClasses = `fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
    showWhiteBackground 
      ? 'bg-white/95 backdrop-blur-md py-4 shadow-sm border-b border-gray-100' 
      : 'bg-transparent py-6 border-b border-transparent'
  }`;

  const textColor = showWhiteBackground ? 'text-gray-600' : 'text-white';
  const logoText = showWhiteBackground ? 'text-primary-900' : 'text-white';
  const logoBox = showWhiteBackground ? 'bg-primary-900 text-white' : 'bg-white text-primary-900';
  const buttonStyle = showWhiteBackground 
    ? 'bg-[#10b981] text-white hover:bg-[#059669]' 
    : 'bg-white text-primary-900 hover:bg-gray-100';

  // Orden actualizado: Inicio -> Nosotros -> Terrenos -> El Proyecto -> Financiamiento -> Ubicación
  const navLinks: { name: string; view: PageView }[] = [
    { name: 'Inicio', view: 'home' },
    { name: 'Nosotros', view: 'about' },
    { name: 'Terrenos', view: 'projects' },
    { name: 'El Proyecto', view: 'project' },
    { name: 'Financiamiento', view: 'financing' },
    { name: 'Ubicación', view: 'location' },
  ];

  const handleLinkClick = (view: PageView) => {
    setIsOpen(false);
    onNavigate(view);
  };

  return (
    <nav className={navClasses}>
      <div className="container mx-auto px-6 flex justify-between items-center h-full">
        {/* Logo */}
        <div 
          onClick={() => handleLinkClick('home')}
          className={`flex items-center gap-2 font-bold text-2xl tracking-tight cursor-pointer transition-colors duration-500 ${logoText} hover:opacity-80`}
        >
          <div className={`p-1.5 rounded-lg transition-colors duration-500 ${logoBox} shadow-sm`}>
            <Mountain size={20} fill="currentColor" />
          </div>
          <span className="text-xl md:text-2xl drop-shadow-sm">Vista Bella</span>
        </div>

        {/* Desktop Menu */}
        <div className={`hidden md:flex items-center gap-8 font-medium text-sm transition-colors duration-500 ${textColor}`}>
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => handleLinkClick(link.view)}
              className={`transition-all hover:opacity-70 ${currentView === link.view && link.view !== 'home' ? 'font-bold text-primary-900' : ''}`}
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => handleLinkClick('contact')}
            className={`px-6 py-2.5 rounded-full font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 text-sm ${buttonStyle}`}
          >
            Agendar Visita
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden p-2 transition-colors duration-500 ${textColor}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} className="text-primary-900" /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-0 left-0 w-full bg-white shadow-2xl py-6 px-6 flex flex-col gap-6 text-gray-800 h-screen z-50 animate-fade-in">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-bold text-primary-900 flex items-center gap-2">
               <Mountain size={24} className="text-primary-900" /> Vista Bella
            </span>
            <button onClick={() => setIsOpen(false)} className="p-2 bg-gray-100 rounded-full">
              <X size={24} />
            </button>
          </div>
          
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => handleLinkClick(link.view)}
                className="text-xl font-medium py-4 text-left border-b border-gray-50 active:bg-gray-50"
              >
                {link.name}
              </button>
            ))}
          </div>
          
          <button 
            onClick={() => handleLinkClick('contact')}
            className="bg-[#10b981] text-white w-full py-4 rounded-xl font-bold mt-4 shadow-lg"
          >
            Agendar Visita
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;