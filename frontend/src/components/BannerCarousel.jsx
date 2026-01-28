import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Importação dos estilos do Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function BannerCarousel() {
  const [newProducts, setNewProducts] = useState([]);

  useEffect(() => {
    // Busca produtos marcados para o carrossel na porta 8001
    fetch('http://localhost:8001/products/carousel')
      .then(res => res.json())
      .then(data => setNewProducts(data))
      .catch(err => console.error("Erro no carrossel:", err));
  }, []);

  if (newProducts.length === 0) return null;

  return (
    <div className="w-full h-[400px] md:h-[500px] bg-cpt-marrom">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        className="h-full"
      >
        {newProducts.map((product) => (
          <SwiperSlide key={product.id}>
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Imagem de Fundo com Overlay */}
              <img 
                src={product.image_url} 
                className="absolute inset-0 w-full h-full object-cover opacity-40"
                alt={product.name}
              />
              {/* Conteúdo do Banner */}
              <div className="relative z-10 text-center px-4">
                <span className="text-cpt-laranja font-bold tracking-widest uppercase text-sm mb-2 block">
                  Novidade
                </span>
                <h2 className="text-4xl md:text-6xl font-black text-white mb-4 font-manrope">
                  {product.name}
                </h2>
                <p className="text-cpt-amarelo text-lg mb-6">Sabor que conta histórias</p> [cite: 76, 132]
                <button className="bg-cpt-laranja text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition">
                  Experimentar Agora
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}