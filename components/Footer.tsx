import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-display font-bold text-white mb-4">SEVEN STUDIO'S</h2>
            <p className="text-zinc-500 max-w-md">
              Un espacio moderno para el individuo moderno. Fusionando técnicas tradicionales de barbería con estilo contemporáneo en un entorno urbano.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider">Explorar</h3>
            <ul className="space-y-2 text-zinc-500">
              <li><a href="#" className="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Servicios</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Galería</a></li>
              <li><a href="#booking" className="hover:text-white transition-colors">Reservar</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider">Legal</h3>
            <ul className="space-y-2 text-zinc-500">
              <li><a href="#" className="hover:text-white transition-colors">Política de Privacidad</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Términos de Servicio</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Política de Cookies</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-zinc-900 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-zinc-600 text-sm">
          <p>&copy; {new Date().getFullYear()} Seven Studio's. Todos los derechos reservados.</p>
          <p className="mt-2 md:mt-0">Diseñado por IA</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;