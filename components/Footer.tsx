import React from 'react';
import { Mountain, Facebook, Instagram } from 'lucide-react';
import { PageView } from '../types';

interface FooterProps {
  onNavigate: (view: PageView) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-primary-900 text-white pt-20 pb-10 border-t border-primary-800">
      <div className="container mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 font-bold text-2xl tracking-tight mb-6 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="p-1.5 rounded-lg bg-white text-primary-900">
                <Mountain size={20} fill="currentColor" />
              </div>
              <span>Vista Bella</span>
            </div>
            <p className="text-primary-200 text-sm leading-relaxed mb-6">
              Desarrollando sueños en armonía con la selva peruana. Calidad, legalidad y compromiso ambiental.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center hover:bg-primary-700 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center hover:bg-primary-700 transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-sm tracking-widest uppercase mb-6 text-primary-300">Enlaces</h4>
            <ul className="space-y-4 text-gray-300 text-sm">
              <li><button onClick={() => onNavigate('home')} className="hover:text-white transition-colors text-left">Inicio</button></li>
              <li><button onClick={() => onNavigate('projects')} className="hover:text-white transition-colors text-left">Proyectos</button></li>
              <li><button onClick={() => onNavigate('location')} className="hover:text-white transition-colors text-left">Ubicación</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors text-left">Nosotros</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm tracking-widest uppercase mb-6 text-primary-300">Contacto</h4>
            <ul className="space-y-4 text-gray-300 text-sm">
              <li className="flex items-center gap-3">
                 <span className="w-2 h-2 bg-green-400 rounded-full"></span> +51 987 654 321
              </li>
              <li className="flex items-center gap-3">
                 <span className="w-2 h-2 bg-green-400 rounded-full"></span> ventas@vistabella.pe
              </li>
              <li className="flex items-center gap-3">
                 <span className="w-2 h-2 bg-green-400 rounded-full"></span> Tingo María, Huánuco, Perú
              </li>
            </ul>
          </div>

           {/* Newsletter */}
           <div>
            <h4 className="font-bold text-sm tracking-widest uppercase mb-6 text-primary-300">Boletín</h4>
            <p className="text-gray-400 text-xs mb-4">Recibe ofertas exclusivas y novedades sobre nuevos lanzamientos.</p>
            <div className="flex bg-primary-800 rounded-lg p-1">
              <input type="email" placeholder="Email" className="bg-transparent px-4 py-2 text-sm outline-none w-full text-white placeholder-primary-500" />
              <button className="bg-orange-300 hover:bg-orange-400 text-primary-900 px-3 rounded-md transition-colors">
                <SendIcon />
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-primary-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-primary-400 gap-4">
          <p>© 2024 Vista Bella Real Estate. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Políticas de Privacidad</a>
            <a href="#" className="hover:text-white">Términos y Condiciones</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SendIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

export default Footer;