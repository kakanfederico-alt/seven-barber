import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1976&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1634480585580-43d891d874d5?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1532710093739-9470acff878f?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=2070&auto=format&fit=crop'
  ];

  return (
    <section id="gallery" className="py-24 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
                <h2 className="text-4xl text-white font-bold mb-2">EL ESTUDIO</h2>
                <p className="text-zinc-500">Un vistazo a la atmósfera.</p>
            </div>
            <button className="hidden md:block text-sm text-white border-b border-white pb-1 hover:text-zinc-300 hover:border-zinc-300 transition-colors uppercase tracking-widest">
                Seguir en Instagram
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
           {/* Bento Grid Layout Mockup */}
           <div className="md:col-span-2 row-span-2 relative overflow-hidden rounded-sm group">
             <img src={images[0]} alt="Gallery 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0" />
           </div>
           <div className="md:col-span-1 relative overflow-hidden rounded-sm group">
             <img src={images[1]} alt="Gallery 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0" />
           </div>
           <div className="md:col-span-1 relative overflow-hidden rounded-sm group">
             <img src={images[2]} alt="Gallery 3" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0" />
           </div>
           <div className="md:col-span-1 relative overflow-hidden rounded-sm group">
             <img src={images[3]} alt="Gallery 4" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0" />
           </div>
           <div className="md:col-span-2 relative overflow-hidden rounded-sm group">
             <img src={images[4]} alt="Gallery 5" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0" />
           </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;