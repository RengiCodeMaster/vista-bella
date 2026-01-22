import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ValueProps from './components/ValueProps';
import FeaturedLots from './components/FeaturedLots';
import PropertyDetail from './components/PropertyDetail';
import LocationMap from './components/LocationMap';
import LeadForm from './components/LeadForm';
import Footer from './components/Footer';
import HomeCTA from './components/HomeCTA';
import About from './components/About';
import ProjectStatus from './components/ProjectStatus';
import Financing from './components/Financing';
import WhatsAppFab from './components/WhatsAppFab';
import { PageView } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<PageView>('home');

  // Función para cambiar de página y asegurar que el scroll suba al inicio
  const navigateTo = (view: PageView) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentView(view);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navbar currentView={currentView} onNavigate={navigateTo} />
      
      {/* Eliminado pt-24 para permitir que el Hero llegue al top */}
      <main className="flex-grow">
        {/* VISTA: INICIO (Estructura completa de Home Page) */}
        {currentView === 'home' && (
          <div className="animate-fade-in flex flex-col gap-8 md:gap-16">
            <Hero onCtaClick={() => navigateTo('projects')} />
            <ValueProps />
            <HomeCTA onCtaClick={() => navigateTo('contact')} />
          </div>
        )}

        {/* VISTA: NOSOTROS (Historia, Misión, Visión) */}
        {currentView === 'about' && (
          <div className="animate-fade-in">
             <About />
          </div>
        )}

        {/* VISTA: EL PROYECTO (Infraestructura y Servicios) */}
        {currentView === 'project' && (
          <div className="animate-fade-in">
             <ProjectStatus />
          </div>
        )}

        {/* VISTA: PROYECTOS (Catálogo de Terrenos) */}
        {currentView === 'projects' && (
          <div className="animate-fade-in min-h-screen bg-white pt-12
          ">
             <FeaturedLots onCardClick={() => navigateTo('detail')} />
          </div>
        )}

        {/* VISTA: DETALLE DE PROPIEDAD */}
        {currentView === 'detail' && (
          <div className="animate-fade-in pt-24">
             <PropertyDetail onBack={() => navigateTo('projects')} />
          </div>
        )}

        {/* VISTA: FINANCIAMIENTO */}
        {currentView === 'financing' && (
          <div className="animate-fade-in">
            <Financing />
          </div>
        )}

        {/* VISTA: UBICACIÓN */}
        {currentView === 'location' && (
          <div className="animate-fade-in">
            <LocationMap />
          </div>
        )}

        {/* VISTA: CONTACTO */}
        {currentView === 'contact' && (
          <div className="animate-fade-in pt-12
          ">
            <LeadForm />
          </div>
        )}
      </main>

      {/* El Footer siempre visible, maneja navegación */}
      <Footer onNavigate={(view) => navigateTo(view)} />

      {/* Botón flotante de WhatsApp - Visible en todas las páginas */}
      <WhatsAppFab />
    </div>
  );
}