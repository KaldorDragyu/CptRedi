import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Products() {
  const [allProducts, setAllProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeCat, setActiveCat] = useState('Todos');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Busca todos os produtos ativos do backend
    fetch('http://localhost:8001/products/all-active')
      .then(res => res.json())
      .then(data => {
        setAllProducts(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erro ao carregar catálogo:", err);
        setLoading(false);
      });
  }, []);

  const filter = (cat) => {
    setActiveCat(cat);
    if (cat === 'Todos') {
      setFiltered(allProducts);
    } else {
      setFiltered(allProducts.filter(p => p.category === cat));
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F5F2] font-manrope pb-20">
      {/* HEADER DA PÁGINA */}
      <div className="bg-cpt-marrom py-20 px-6 text-center shadow-xl">
        <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter italic">
          Nosso <span className="text-cpt-laranja text-shadow-lg">Catálogo</span>
        </h2>
        <p className="text-stone-400 mt-4 uppercase tracking-[0.4em] text-xs">Puro sabor artesanal</p>
      </div>

      <div className="container mx-auto px-6 -mt-10">
        {/* FILTROS DE CATEGORIA GOURMET */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 bg-white p-4 rounded-[30px] shadow-lg border border-stone-100">
          {['Todos', 'Ao Leite', 'Amargo', 'Meio Amargo', 'Branco', 'Trufas'].map(cat => (
            <button
              key={cat}
              onClick={() => filter(cat)}
              className={`px-8 py-3 rounded-full text-xs font-black transition-all uppercase tracking-widest ${
                activeCat === cat 
                ? 'bg-cpt-laranja text-white shadow-lg shadow-orange-200' 
                : 'bg-stone-50 text-stone-400 hover:bg-stone-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* GRID DE PRODUTOS */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-cpt-laranja"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {filtered && filtered.length > 0 ? (
              filtered.map(product => (
                <div 
                  key={product.id} 
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="group bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer border border-stone-100 p-4 flex flex-col h-full"
                >
                  {/* IMAGEM COM BADGE DE CATEGORIA */}
                  <div className="relative h-60 overflow-hidden rounded-[30px] mb-6">
                    <img 
                      src={product.image_url} 
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                      alt={product.name} 
                    />
                    <div className="absolute top-4 left-4 bg-cpt-marrom/90 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-black text-white uppercase tracking-tighter">
                      {product.category || "Artesanal"}
                    </div>
                  </div>

                  {/* INFORMAÇÕES QUE RECHEIAM O CARD */}
                  <div className="flex-grow px-2">
                    <h4 className="font-black text-xl text-cpt-marrom uppercase leading-tight mb-2 group-hover:text-cpt-laranja transition-colors">
                      {product.name}
                    </h4>
                    <p className="text-stone-400 text-[10px] mb-4 line-clamp-2 italic leading-relaxed">
                      {product.description || "O sabor autêntico do chocolate Tree to Bar produzido com cacau selecionado."}
                    </p>
                  </div>

                  {/* RODAPÉ DO CARD COM PREÇO E BOTÃO */}
                  <div className="mt-auto flex justify-between items-center border-t border-stone-50 pt-6 px-2">
                    <div>
                      <span className="text-[8px] font-black text-stone-300 uppercase tracking-widest">Preço</span>
                      <p className="text-2xl font-black text-cpt-marrom tracking-tighter">
                        R$ {product.price.toFixed(2)}
                      </p>
                    </div>
                    <div className="bg-cpt-laranja text-white p-3 rounded-2xl shadow-lg shadow-orange-100 group-hover:rotate-12 transition-transform">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                <p className="text-stone-400 font-bold uppercase tracking-widest italic">Nenhum chocolate encontrado nesta categoria.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}