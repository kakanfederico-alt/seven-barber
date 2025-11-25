import React from 'react';
import { CalendarCheck } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" 
          alt="Barbershop Interior" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <h2 className="text-amber-500 font-bold tracking-widest text-sm mb-4 uppercase">Establecido 2024</h2>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 tracking-tighter leading-none">
          LA PRECISIÓN ES <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-500">TODO</span>
        </h1>
        <p className="text-zinc-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
          Experimenta el arte del cuidado moderno en un santuario urbano.
          Estilo minimalista, máxima atención al detalle.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#booking"
            className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-black bg-white hover:bg-zinc-200 transition-all duration-200 rounded-sm"
          >
            <CalendarCheck className="w-5 h-5 mr-2" />
            RESERVAR CITA
          </a>
          <a 
            href="#services"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white border border-zinc-700 hover:bg-zinc-900 transition-all duration-200 rounded-sm"
          >
            VER SERVICIOS
          </a>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent to-zinc-500"></div>
      </div>
    </div>
  );
};

export default Hero;