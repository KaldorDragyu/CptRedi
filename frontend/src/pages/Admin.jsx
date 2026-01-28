import React, { useState, useEffect } from 'react';

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  
  // Estado inicial limpo para facilitar o "Reset"
  const initialState = {
    name: '', description: '', price: 0, 
    image_url: '', category: 'Geral', 
    is_featured: false, in_carousel: false, is_digital_menu: false
  };

  const [product, setProduct] = useState(initialState);

  const fetchProducts = async () => {
    try {
      const res = await fetch('http://localhost:8001/products/');
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (err) { console.error("Erro ao buscar:", err); }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingId 
      ? `http://localhost:8001/products/${editingId}` 
      : 'http://localhost:8001/products/';
    
    const method = editingId ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });

    if (response.ok) {
      alert(editingId ? "✅ Alterado com sucesso!" : "✅ Adicionado com sucesso!");
      resetForm();
      fetchProducts();
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setProduct(initialState);
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setProduct(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F9F5F2] p-4 md:p-8 font-manrope">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* HEADER DO PAINEL */}
        <div className="flex justify-between items-center bg-cpt-marrom p-8 rounded-[30px] shadow-2xl text-white">
          <div>
            <h2 className="text-3xl font-black italic">PAINEL <span className="text-cpt-laranja">ADMIN</span></h2>
            <p className="text-stone-400 text-xs uppercase tracking-widest mt-1">Gestão Capitão Redighieri</p>
          </div>
          {editingId && (
            <button onClick={resetForm} className="bg-white/10 hover:bg-white/20 px-6 py-2 rounded-full text-xs font-bold transition">
              + NOVO PRODUTO
            </button>
          )}
        </div>

        {/* FORMULÁRIO DINÂMICO */}
        <div className="bg-white rounded-[40px] shadow-sm border border-stone-100 overflow-hidden">
          <div className="p-8 md:p-12">
            <h3 className="text-xl font-bold text-cpt-marrom mb-8 border-l-4 border-cpt-laranja pl-4">
              {editingId ? `Editando: ${product.name}` : 'Cadastrar Novo Chocolate'}
            </h3>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <input type="text" placeholder="Nome do Produto" className="w-full bg-stone-50 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-cpt-laranja transition"
                  value={product.name} onChange={e => setProduct({...product, name: e.target.value})} required />
                
                <textarea placeholder="Descrição Gourmet" className="w-full bg-stone-50 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-cpt-laranja h-32"
                  value={product.description} onChange={e => setProduct({...product, description: e.target.value})} />
                
                <input type="number" step="0.01" placeholder="Preço R$" className="w-full bg-stone-50 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-cpt-laranja"
                  value={product.price} onChange={e => setProduct({...product, price: parseFloat(e.target.value)})} required />
              </div>

              <div className="space-y-6">
                <input type="text" placeholder="URL da Imagem (Amanhã faremos upload)" className="w-full bg-stone-50 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-cpt-laranja"
                  value={product.image_url} onChange={e => setProduct({...product, image_url: e.target.value})} />

                {/* SELEÇÃO DE EXIBIÇÃO (O que você pediu) */}
                <div className="bg-stone-50 p-6 rounded-3xl space-y-4">
                  <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2">Onde exibir este produto?</p>
                  
                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <input type="checkbox" className="w-5 h-5 accent-cpt-laranja" 
                      checked={product.is_featured} onChange={e => setProduct({...product, is_featured: e.target.checked})} />
                    <span className="text-sm font-bold text-cpt-marrom group-hover:text-cpt-laranja transition">Seção Destaques</span>
                  </label>

                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <input type="checkbox" className="w-5 h-5 accent-cpt-laranja" 
                      checked={product.in_carousel} onChange={e => setProduct({...product, in_carousel: e.target.checked})} />
                    <span className="text-sm font-bold text-cpt-marrom group-hover:text-cpt-laranja transition">Carrossel de Novidades</span>
                  </label>

                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <input type="checkbox" className="w-5 h-5 accent-cpt-laranja" 
                      checked={product.is_digital_menu} onChange={e => setProduct({...product, is_digital_menu: e.target.checked})} />
                    <span className="text-sm font-bold text-cpt-marrom group-hover:text-cpt-laranja transition">Cardápio Digital</span>
                  </label>
                </div>

                <div className="flex gap-4">
                  <button type="submit" className="flex-grow bg-cpt-marrom text-white font-black py-5 rounded-2xl hover:bg-cpt-laranja transition-all shadow-lg">
                    {editingId ? 'SALVAR ALTERAÇÕES' : 'ADICIONAR PRODUTO'}
                  </button>
                  {editingId && (
                    <button type="button" onClick={resetForm} className="bg-stone-200 text-stone-600 px-6 rounded-2xl font-bold">
                      X
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* LISTA DE PRODUTOS PARA ALTERAR */}
        <div className="bg-white rounded-[40px] shadow-sm p-8">
          <h3 className="text-lg font-black text-cpt-marrom mb-6 uppercase">Seu Catálogo Atual</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(p => (
              <div key={p.id} className="border border-stone-100 p-4 rounded-3xl hover:border-cpt-laranja transition group">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-cpt-marrom">{p.name}</h4>
                    <p className="text-xs text-stone-400">R$ {p.price.toFixed(2)}</p>
                  </div>
                  <button onClick={() => startEdit(p)} className="text-[10px] bg-cpt-marrom text-white px-3 py-1 rounded-full hover:bg-cpt-laranja transition">
                    ALTERAR
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}