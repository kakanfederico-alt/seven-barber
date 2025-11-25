import React from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';

const InfoStrip: React.FC = () => {
  return (
    <section className="bg-zinc-900 border-y border-zinc-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-800">
        
        <div className="p-8 md:p-12 flex flex-col items-center text-center hover:bg-zinc-800/50 transition-colors duration-300">
          <Clock className="w-8 h-8 text-amber-600 mb-4" />
          <h3 className="text-xl text-white font-bold mb-2">HORARIOS</h3>
          <div className="w-8 h-0.5 bg-zinc-700 mb-4"></div>
          <p className="text-zinc-400">Lun - Vie: 09:00 - 20:00</p>
          <p className="text-zinc-400">Sábado: 10:00 - 16:00</p>
          <p className="text-zinc-500 text-sm mt-1">Domingo: Cerrado</p>
        </div>

        <div className="p-8 md:p-12 flex flex-col items-center text-center hover:bg-zinc-800/50 transition-colors duration-300">
          <MapPin className="w-8 h-8 text-amber-600 mb-4" />
          <h3 className="text-xl text-white font-bold mb-2">UBICACIÓN</h3>
          <div className="w-8 h-0.5 bg-zinc-700 mb-4"></div>
          <p className="text-zinc-400">123 Distrito Urbano</p>
          <p className="text-zinc-400">Centro Sector 4</p>
          <a href="#" className="text-xs text-zinc-500 mt-2 hover:text-white underline">CÓMO LLEGAR</a>
        </div>

        <div className="p-8 md:p-12 flex flex-col items-center text-center hover:bg-zinc-800/50 transition-colors duration-300">
          <Phone className="w-8 h-8 text-amber-600 mb-4" />
          <h3 className="text-xl text-white font-bold mb-2">CONTACTO</h3>
          <div className="w-8 h-0.5 bg-zinc-700 mb-4"></div>
          <p className="text-zinc-400">+1 (555) 012-3456</p>
          <p className="text-zinc-400">info@sevenstudios.com</p>
          <p className="text-zinc-500 text-sm mt-1">Sin cita previa bienvenidos</p>
        </div>

      </div>
    </section>
  );
};

export default InfoStrip;