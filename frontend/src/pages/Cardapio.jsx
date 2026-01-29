import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Cardapio() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const secoes = [
    { titulo: "☕ Bebidas", categorias: ["Cafés", "Cappuccinos", "Chocolate Quente", "Sucos", "Bebidas"] },
    { titulo: "🍫 Nossos Chocolates", categorias: ["Ao Leite", "Amargo", "Meio Amargo", "Branco", "Trufas"] },
    { titulo: "🍰 Sobremesas", categorias: ["Tortas", "Bolos", "Doces"] }
  ];

  useEffect(() => {
    fetch('http://localhost:8001/products/digital-menu')
      .then(res => res.json())
      .then(data => {
        setItems(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erro ao carregar:", err);
        setLoading(false);
      });
  }, []);

  const enviarPedido = async (produto) => {
    setEnviando(true);
    try {
      const novoPedido = {
        product_id: produto.id,
        product_name: produto.name,
        price: parseFloat(produto.price),
        table_number: 0,
        status: "Pendente"
      };

      const response = await fetch('http://localhost:8001/orders/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novoPedido),
      });

      if (response.ok) {
        alert(`✅ Pedido de "${produto.name}" enviado com sucesso!`);
        setSelectedProduct(null);
      } else {
        const erro = await response.json();
        console.error("Erro 422/500:", erro);
        alert("Erro no servidor. Verifique o models.py.");
      }
    } catch (err) {
      alert("Erro na conexão.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F5F2] font-manrope pb-20 relative">
      <button 
        onClick={() => navigate('/')}
        className="fixed top-6 left-6 z-50 bg-white/80 backdrop-blur-md p-3 rounded-2xl shadow-lg border border-stone-100 text-cpt-marrom hover:bg-cpt-laranja transition-all active:scale-90"
      >
        <span className="text-xs font-black uppercase tracking-widest">← Início</span>
      </button>

      <header className="bg-cpt-marrom p-10 text-center rounded-b-[60px] shadow-2xl border-b-4 border-cpt-laranja/30">
        <h1 className="text-4xl font-black text-white italic tracking-tighter">
          Cardápio <span className="text-cpt-laranja">Digital</span>
        </h1>
        <p className="text-stone-400 text-[10px] uppercase tracking-[0.4em] mt-3 font-bold">Capitão Redighieri</p>
      </header>

      <div className="max-w-md mx-auto px-6 mt-12 space-y-16">
        {loading ? (
          <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-4 border-cpt-laranja"></div></div>
        ) : (
          secoes.map(secao => {
            const itensDaSecao = items.filter(i => secao.categorias.includes(i.category));
            if (itensDaSecao.length === 0) return null;
            return (
              <div key={secao.titulo} className="space-y-8 animate-fadeIn">
                <h2 className="text-2xl font-black text-cpt-laranja italic uppercase tracking-tighter border-b border-stone-200 pb-2">{secao.titulo}</h2>
                {secao.categorias.map(cat => {
                  const itensDaCategoria = itensDaSecao.filter(i => i.category === cat);
                  if (itensDaCategoria.length === 0) return null;
                  return (
                    <div key={cat} className="pl-2">
                      <h3 className="text-cpt-marrom font-black uppercase text-[10px] tracking-[0.2em] mb-6 opacity-60">{cat}</h3>
                      <div className="space-y-8">
                        {itensDaCategoria.map(item => (
                          <div key={item.id} onClick={() => setSelectedProduct(item)} className="flex justify-between items-start group cursor-pointer active:scale-95 transition-transform">
                            <div className="flex-grow pr-6">
                              <h4 className="font-black text-cpt-marrom text-lg uppercase tracking-tighter group-hover:text-cpt-laranja transition-colors">{item.name}</h4>
                              <p className="text-stone-500 text-[10px] mt-1 leading-relaxed italic line-clamp-2">{item.description}</p>
                            </div>
                            <div className="text-right min-w-[90px]">
                              <p className="font-black text-xl text-cpt-marrom tracking-tighter">R$ {item.price.toFixed(2)}</p>
                              <span className="text-[8px] text-stone-300 font-bold uppercase tracking-widest">Ver Detalhes</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })
        )}
      </div>

      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white w-full max-w-md rounded-t-[40px] p-8 shadow-2xl relative animate-slideUp">
            <button onClick={() => setSelectedProduct(null)} className="absolute top-6 right-8 text-stone-300 font-black text-xl">✕</button>
            <div className="mb-6">
              {selectedProduct.image_url && <img src={selectedProduct.image_url} alt="" className="w-full h-48 object-cover rounded-[30px] mb-6 shadow-lg" />}
              <span className="text-cpt-laranja text-[10px] font-black uppercase tracking-widest">{selectedProduct.category}</span>
              <h2 className="text-3xl font-black text-cpt-marrom uppercase italic tracking-tighter mt-1">{selectedProduct.name}</h2>
              <p className="text-stone-500 text-sm mt-4 leading-relaxed">{selectedProduct.description}</p>
            </div>
            <div className="flex items-center justify-between border-t border-stone-100 pt-6">
              <div><p className="text-stone-400 text-[10px] font-bold uppercase">Valor</p><p className="text-3xl font-black text-cpt-marrom">R$ {selectedProduct.price.toFixed(2)}</p></div>
              <button onClick={() => enviarPedido(selectedProduct)} disabled={enviando} className="bg-cpt-marrom text-white px-8 py-4 rounded-2xl font-black text-xs uppercase hover:bg-cpt-laranja transition-all shadow-lg disabled:opacity-50">
                {enviando ? 'Enviando...' : 'Pedir Agora'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}