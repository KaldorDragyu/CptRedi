import React, { useState, useEffect } from 'react';

export default function BannerCarousel({ items = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Lógica para passar as fotos automaticamente a cada 5 segundos
  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [items]);

  if (items.length === 0) return null;

  return (
    <div className="relative w-full h-[600px] overflow-hidden bg-stone-200">
      {items.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Imagem de Fundo com Overlay para dar contraste às letras */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-10" />
          <img
            src={item.image_url}
            alt={item.name}
            className="w-full h-full object-cover"
          />

          {/* Conteúdo do Banner */}
          <div className="absolute inset-0 z-20 flex flex-col justify-center px-10 md:px-24 max-w-4xl">
            <span className="text-cpt-laranja font-black uppercase tracking-[0.4em] text-xs mb-4 drop-shadow-md">
              Novidade Exclusiva
            </span>
            <h2 className="text-6xl md:text-8xl font-black text-white mb-4 uppercase tracking-tighter leading-none drop-shadow-2xl">
              {item.name}
            </h2>
            <p className="text-white/90 text-lg md:text-2xl font-manrope italic mb-8 max-w-xl drop-shadow-md">
              Sabor que conta histórias.
            </p>
            <button className="bg-cpt-laranja text-white w-fit px-10 py-4 rounded-full font-black hover:bg-orange-600 transition-all shadow-xl hover:scale-105 active:scale-95">
              EXPERIMENTAR AGORA
            </button>
          </div>
        </div>
      ))}

      {/* Indicadores (Bolinhas) */}
      {items.length > 1 && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === currentIndex ? 'w-10 bg-cpt-laranja' : 'w-2 bg-white/50'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}