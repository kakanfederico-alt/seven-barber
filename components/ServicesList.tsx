import React, { useEffect, useState } from 'react';
import { Service } from '../types';
import { fetchServices } from '../services/mockApi';

const ServicesList: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    fetchServices().then(setServices);
  }, []);

  return (
    <section id="services" className="py-24 px-4 bg-zinc-950 relative">
        {/* Noise texture overlay */}
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-white font-bold mb-4">NUESTRO ARTE</h2>
          <div className="w-24 h-1 bg-white mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((service) => (
            <div key={service.id} className="group relative h-64 overflow-hidden bg-zinc-900 cursor-pointer border border-zinc-800">
              <div className="absolute inset-0">
                <img 
                  src={service.image} 
                  alt={service.name} 
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-30 group-hover:scale-105 transition-all duration-500"
                />
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-zinc-950 to-transparent">
                <div className="flex justify-between items-end mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-2xl font-bold text-white uppercase">{service.name}</h3>
                    <span className="text-2xl font-bold text-white">${service.price}</span>
                </div>
                <div className="flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                    <p className="text-zinc-400 text-sm max-w-[70%]">{service.description}</p>
                    <span className="text-zinc-500 text-xs font-mono">{service.durationMinutes} MIN</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesList;