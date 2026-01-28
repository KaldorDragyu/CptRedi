import React, { useEffect, useState } from 'react';
import BannerCarousel from './components/BannerCarousel';

function App() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8001/products/featured')
      .then(res => res.json())
      .then(data => {
        setFeaturedProducts(data);
        setLoading(false);
      })
      .catch(err => console.error("Erro ao carregar destaques:", err));
  }, []);

  return (
    <div className="min-h-screen font-manrope bg-[#F9F5F2]">
      {/* NAVBAR RESPONSIVA */}
      <nav className="bg-cpt-marrom text-white p-4 md:p-6 sticky top-0 z-50 shadow-2xl border-b border-cpt-laranja/20">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl md:text-3xl font-black tracking-tighter">
            Cpt<span className="text-cpt-laranja">Redi</span>
          </h1>
          
          {/* Menu Desktop */}
          <div className="hidden lg:flex space-x-8 items-center text-[10px] font-bold uppercase tracking-widest">
            <a href="#historia" className="hover:text-cpt-ouro transition">Nossa História</a>
            <a href="#produtos" className="hover:text-cpt-ouro transition">Produtos</a>
            <a href="#" className="hover:text-cpt-ouro transition">Cardápio Digital</a>
            <a href="#" className="text-cpt-amarelo border border-cpt-amarelo px-4 py-2 rounded-full hover:bg-cpt-amarelo hover:text-cpt-marrom transition">Seja um Revendedor</a>
            <a href="/admin" className="bg-cpt-laranja px-6 py-2 rounded-full text-white font-black hover:bg-orange-600 transition">Login Admin</a>
          </div>

          {/* Menu Mobile (Botão simples) */}
          <button className="lg:hidden text-cpt-laranja">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </nav>

      {/* CARROSSEL DE NOVIDADES */}
      <BannerCarousel />

      {/* SEÇÃO: NOSSA HISTÓRIA */}
      <section id="historia" className="container mx-auto py-20 px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1">
          <span className="text-cpt-laranja font-bold uppercase tracking-[0.3em] text-xs">Uma Doce História</span>
          <h2 className="text-4xl md:text-5xl font-black text-cpt-marrom mt-4 mb-8 leading-tight">
            TRADIÇÃO <br/><span className="text-cpt-laranja">FAMILIAR</span>
          </h2>
          <p className="text-stone-600 leading-relaxed text-lg mb-8 font-manrope">
            O Capitão Redighieri traz a essência do chocolate <b>Tree to Bar</b>. 
            Cuidamos de cada etapa, desde o plantio do cacau até a moldagem final da barra, 
            garantindo que cada pedaço entregue um sabor que conta histórias de dedicação e artesania.
          </p>
          <button className="bg-cpt-marrom text-white px-10 py-4 rounded-full font-bold hover:bg-cpt-laranja transition-all shadow-lg">
            Conheça Nosso Processo
          </button>
        </div>
        <div className="order-1 md:order-2 relative">
          <div className="absolute -top-4 -left-4 w-full h-full border-2 border-cpt-laranja rounded-3xl z-0"></div>
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000" 
            alt="Colheita de Cacau" 
            className="rounded-3xl shadow-2xl relative z-10 w-full object-cover h-[500px]"
          />
        </div>
      </section>

      {/* SEÇÃO: INFRAESTRUTURA (3 FOTOS) */}
      <section className="bg-cpt-marrom py-24 text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter italic">Nossa <span className="text-cpt-laranja">Estrutura</span></h3>
            <div className="w-24 h-1 bg-cpt-laranja mx-auto mt-4"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Foto 01: Loja */}
            <div className="group relative rounded-2xl overflow-hidden h-[450px] shadow-2xl">
              <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de" className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt="Loja 01" />
              <div className="absolute inset-0 bg-gradient-to-t from-cpt-marrom via-transparent flex items-end p-8">
                <p className="text-xl font-bold border-l-4 border-cpt-laranja pl-4 uppercase tracking-widest">Loja Conceito I</p>
              </div>
            </div>
            {/* Foto 02: Fábrica */}
            <div className="group relative rounded-2xl overflow-hidden h-[450px] shadow-2xl md:-translate-y-8">
              <img src="https://images.unsplash.com/photo-1553618511-042399120610" className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt="Nossa Fábrica" />
              <div className="absolute inset-0 bg-gradient-to-t from-cpt-marrom via-transparent flex items-end p-8">
                <p className="text-xl font-bold border-l-4 border-cpt-laranja pl-4 uppercase tracking-widest">Nossa Fábrica</p>
              </div>
            </div>
            {/* Foto 03: Loja */}
            <div className="group relative rounded-2xl overflow-hidden h-[450px] shadow-2xl">
              <img src="https://images.unsplash.com/photo-1511381939415-e44015466834" className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt="Loja 02" />
              <div className="absolute inset-0 bg-gradient-to-t from-cpt-marrom via-transparent flex items-end p-8">
                <p className="text-xl font-bold border-l-4 border-cpt-laranja pl-4 uppercase tracking-widest">Loja Conceito II</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO PRODUTOS (DESTAQUES) */}
      <section id="produtos" className="container mx-auto py-24 px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h3 className="text-4xl font-black text-cpt-marrom uppercase">Produtos em <span className="text-cpt-laranja">Destaque</span></h3>
            <p className="text-stone-500 font-manrope mt-2 italic">Sabor que conta histórias em cada mordida</p>
          </div>
          <span className="text-cpt-verde font-bold uppercase tracking-[0.3em] text-[10px] bg-green-50 px-4 py-2 rounded-full border border-cpt-verde/20">Qualidade Bean to Bar</span>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-t-4 border-cpt-laranja"></div></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {featuredProducts.map(product => (
              <div key={product.id} className="group bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-stone-100 p-4">
                <div className="relative h-64 overflow-hidden rounded-[30px]">
                  <img src={product.image_url} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-[10px] font-black text-cpt-marrom uppercase tracking-tighter">
                    {product.category || "Artesanal"}
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-2xl font-black text-cpt-marrom mb-2">{product.name}</h4>
                  <p className="text-stone-400 text-sm mb-6 line-clamp-2">{product.description}</p>
                  <div className="flex justify-between items-center border-t border-stone-100 pt-6">
                    <span className="text-3xl font-black text-cpt-marrom">R$ {product.price.toFixed(2)}</span>
                    <button className="bg-cpt-marrom text-white p-4 rounded-2xl hover:bg-cpt-laranja transition-all shadow-lg hover:shadow-orange-200">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" /></svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* RODAPÉ */}
      <footer className="bg-[#1A0A05] text-stone-400 py-20 px-6 border-t border-cpt-laranja/10">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 text-sm">
          <div className="space-y-6">
            <h4 className="text-white font-black text-3xl">Cpt<span className="text-cpt-laranja">Redi</span></h4>
            <p className="font-manrope">Chocolates produzidos com técnica artesanal, respeitando o tempo e o sabor do cacau puro.</p>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Menu Principal</h5>
            <ul className="space-y-4">
              <li><a href="#historia" className="hover:text-cpt-laranja transition">Nossa História</a></li>
              <li><a href="#produtos" className="hover:text-cpt-laranja transition">Produtos</a></li>
              <li><a href="#" className="hover:text-cpt-laranja transition">Cardápio Digital</a></li>
              <li><a href="#" className="hover:text-cpt-laranja transition">Seja um Revendedor</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Fale Conosco</h5>
            <p className="mb-2">Email: gyus2.crtti@gmail.com</p>
            <p>Atendimento: Seg - Sex, 09h às 18h</p>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Newsletter</h5>
            <p className="mb-4">Receba novidades e lançamentos sazonais.</p>
            <div className="flex">
              <input type="email" placeholder="Seu email" className="bg-stone-900 border-none rounded-l-xl px-4 w-full focus:ring-1 focus:ring-cpt-laranja outline-none" />
              <button className="bg-cpt-laranja text-white px-4 py-2 rounded-r-xl font-bold">OK</button>
            </div>
          </div>
        </div>
        <div className="container mx-auto mt-20 pt-8 border-t border-white/5 text-center text-[9px] uppercase tracking-[0.4em]">
          © 2026 Capitão Redighieri Chocolates — Crafted by Debian User.
        </div>
      </footer>
    </div>
  );
}

export default App;