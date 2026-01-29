import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8001/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <div className="p-20 text-center">Carregando...</div>;

  return (
    <div className="min-h-screen bg-[#F9F5F2] font-manrope">
      <nav className="p-6">
        <button onClick={() => navigate(-1)} className="text-cpt-marrom font-bold flex items-center gap-2">
          ← Voltar para a Loja
        </button>
      </nav>

      <div className="container mx-auto px-6 py-12 grid md:grid-cols-2 gap-16">
        {/* GALERIA DE FOTOS */}
        <div className="rounded-[40px] overflow-hidden shadow-2xl bg-white p-4">
          <img src={product.image_url} alt={product.name} className="w-full h-[500px] object-cover rounded-[30px]" />
        </div>

        {/* INFO DO PRODUTO */}
        <div className="flex flex-col justify-center">
          <span className="text-cpt-laranja font-bold uppercase tracking-widest text-sm mb-4">
            {product.category || "Artesanal"}
          </span>
          <h1 className="text-5xl font-black text-cpt-marrom mb-6 uppercase tracking-tighter">
            {product.name}
          </h1>
          <p className="text-stone-600 text-lg leading-relaxed mb-10 border-l-4 border-stone-200 pl-6 italic">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between bg-white p-8 rounded-[30px] shadow-sm">
            <span className="text-4xl font-black text-cpt-marrom">R$ {product.price.toFixed(2)}</span>
            <button className="bg-cpt-laranja text-white px-10 py-4 rounded-full font-black hover:scale-105 transition shadow-lg shadow-orange-200">
              ADICIONAR AO CARRINHO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}