import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Admin() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('estoque'); 
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]); 
  const [history, setHistory] = useState([]); // NOVO: Histórico
  const [searchTerm, setSearchTerm] = useState(''); // NOVO: Busca
  const [editingId, setEditingId] = useState(null);
  const [uploading, setUploading] = useState(false);
  
  const initialState = {
    name: '', description: '', price: 0, stock: 0,
    image_url: '', category: 'Ao Leite',
    is_featured: false, in_carousel: false, is_digital_menu: false
  };

  const [product, setProduct] = useState(initialState);

  // Busca todos os dados sincronizados
  const fetchData = async () => {
    try {
      const resP = await fetch('http://localhost:8001/products/');
      if (resP.ok) setProducts(await resP.json());

      const resO = await fetch('http://localhost:8001/orders/');
      if (resO.ok) setOrders(await resO.json());

      const resH = await fetch('http://localhost:8001/orders/history');
      if (resH.ok) setHistory(await resH.json());
    } catch (err) { console.error("Erro ao buscar dados:", err); }
  };

  useEffect(() => { fetchData(); }, []);

  // Lógica de Filtro para a tabela de estoque
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('http://localhost:8001/upload/', { method: 'POST', body: formData });
      const data = await res.json();
      setProduct({ ...product, image_url: data.url });
    } catch (err) { alert("Erro ao subir imagem"); }
    finally { setUploading(false); }
  };

  const adjustStock = async (p, amount) => {
    const newStock = Math.max(0, p.stock + amount);
    const response = await fetch(`http://localhost:8001/products/${p.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...p, stock: newStock }),
    });
    if (response.ok) fetchData();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingId ? `http://localhost:8001/products/${editingId}` : 'http://localhost:8001/products/';
    const response = await fetch(url, {
      method: editingId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    if (response.ok) {
      alert("✅ Chocolate gravado com sucesso!");
      setEditingId(null);
      setProduct(initialState);
      fetchData();
      setActiveTab('estoque'); 
    }
  };

  const concluirPedido = async (id) => {
    try {
      const res = await fetch(`http://localhost:8001/orders/${id}/deliver`, { method: 'PUT' });
      if (res.ok) fetchData();
    } catch (err) { console.error("Erro ao entregar pedido:", err); }
  };

  const deleteProduct = async (id) => {
    if (window.confirm("Deseja mesmo excluir este chocolate do catálogo?")) {
      await fetch(`http://localhost:8001/products/${id}`, { method: 'DELETE' });
      fetchData();
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F5F2] font-manrope flex text-stone-800">
      {/* SIDEBAR ORIGINAL RESTAURADA */}
      <aside className="w-64 bg-cpt-marrom text-white flex flex-col sticky h-screen top-0 shadow-2xl">
        <div className="p-8 border-b border-white/5 text-center">
          <h2 className="text-2xl font-black italic tracking-tighter">Cpt<span className="text-cpt-laranja">Redi</span></h2>
          <p className="text-[8px] uppercase tracking-[0.3em] text-stone-400 mt-2">Gestão de Fábrica</p>
        </div>
        <nav className="flex-grow p-4 space-y-2 mt-6">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-xs font-bold transition ${activeTab === 'dashboard' ? 'bg-cpt-laranja text-white shadow-lg' : 'hover:bg-white/5 text-stone-400'}`}>📊 Dashboard</button>
          <button onClick={() => setActiveTab('estoque')} className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-xs font-bold transition ${activeTab === 'estoque' ? 'bg-cpt-laranja text-white shadow-lg' : 'hover:bg-white/5 text-stone-400'}`}>🍫 Estoque Geral</button>
          <button onClick={() => {setActiveTab('produtos'); setEditingId(null); setProduct(initialState);}} className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-xs font-bold transition ${activeTab === 'produtos' ? 'bg-cpt-laranja text-white shadow-lg' : 'hover:bg-white/5 text-stone-400'}`}>➕ Novo Produto</button>
          <button onClick={() => setActiveTab('pedidos')} className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-xs font-bold transition ${activeTab === 'pedidos' ? 'bg-cpt-laranja text-white shadow-lg' : 'hover:bg-white/5 text-stone-400'}`}>🛍️ Pedidos ({orders.length})</button>
          {/* NOVA ABA NA SIDEBAR */}
          <button onClick={() => setActiveTab('historico')} className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-xs font-bold transition ${activeTab === 'historico' ? 'bg-cpt-laranja text-white shadow-lg' : 'hover:bg-white/5 text-stone-400'}`}>📜 Histórico de Vendas</button>
        </nav>
        <div className="p-4 border-t border-white/5 space-y-2">
          {/* LINK VER SITE RESTAURADO */}
          <Link to="/" className="block w-full text-center py-3 text-[10px] font-bold uppercase tracking-widest hover:text-cpt-laranja transition">Ver Site</Link>
          <button onClick={handleLogout} className="w-full bg-red-500/10 text-red-400 py-3 rounded-xl text-[10px] font-black uppercase hover:bg-red-500 hover:text-white transition">Sair</button>
        </div>
      </aside>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="flex-grow p-12 overflow-y-auto">
        
        {/* DASHBOARD AMPLIADO */}
        {activeTab === 'dashboard' && (
          <div className="space-y-10 animate-fadeIn">
            <h3 className="text-3xl font-black text-cpt-marrom uppercase italic tracking-tighter">Dashboard <span className="text-cpt-laranja">Geral</span></h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="bg-white p-8 rounded-[40px] shadow-sm border border-stone-100">
                <p className="text-stone-400 text-[10px] font-black uppercase tracking-widest mb-2">Total de Itens</p>
                <p className="text-5xl font-black text-cpt-marrom">{products.length}</p>
              </div>
              <div className="bg-white p-8 rounded-[40px] shadow-sm border border-stone-100">
                <p className="text-stone-400 text-[10px] font-black uppercase tracking-widest mb-2">Produtos em Baixa</p>
                <p className="text-5xl font-black text-red-500">{products.filter(p => p.stock < 5).length}</p>
              </div>
              <div className="bg-white p-8 rounded-[40px] shadow-sm border border-stone-100">
                <p className="text-stone-400 text-[10px] font-black uppercase tracking-widest mb-2">Pedidos na Fila</p>
                <p className="text-5xl font-black text-cpt-laranja">{orders.length}</p>
              </div>
              {/* MÉTRICA DE FATURAMENTO */}
              <div className="bg-white p-8 rounded-[40px] shadow-sm border-l-8 border-l-cpt-laranja">
                <p className="text-stone-400 text-[10px] font-black uppercase tracking-widest mb-2">Vendas Totais</p>
                <p className="text-4xl font-black text-cpt-marrom">R$ {history.reduce((acc, h) => acc + h.price, 0).toFixed(2)}</p>
              </div>
            </div>
          </div>
        )}

        {/* ESTOQUE GERAL COM BUSCA */}
        {activeTab === 'estoque' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex justify-between items-center">
              <h3 className="text-3xl font-black text-cpt-marrom uppercase italic tracking-tighter">Controle de <span className="text-cpt-laranja">Estoque</span></h3>
              <input 
                type="text" 
                placeholder="🔍 Pesquisar chocolate ou categoria..." 
                className="bg-white border border-stone-200 px-6 py-3 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-cpt-laranja w-80 shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="bg-white rounded-[40px] shadow-sm border border-stone-100 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-stone-50 text-[10px] font-black text-stone-400 uppercase tracking-[0.2em]">
                  <tr>
                    <th className="px-8 py-6">Chocolate</th>
                    <th className="px-8 py-6 text-center">Qtd. Atual</th>
                    <th className="px-8 py-6 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-50">
                  {filteredProducts.map(p => (
                    <tr key={p.id} className="hover:bg-stone-50 transition">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <img src={p.image_url} className="w-12 h-12 rounded-xl object-cover shadow-md" alt="" />
                          <div>
                            <p className="font-black text-cpt-marrom uppercase text-sm">{p.name}</p>
                            <p className="text-[10px] text-stone-400 uppercase font-bold">{p.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center justify-center gap-4">
                          <button onClick={() => adjustStock(p, -1)} className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center hover:bg-red-500 hover:text-white transition">-</button>
                          <span className={`text-xl font-black min-w-[40px] text-center ${p.stock < 5 ? 'text-red-500' : 'text-cpt-marrom'}`}>{p.stock}</span>
                          <button onClick={() => adjustStock(p, 1)} className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center hover:bg-cpt-laranja hover:text-white transition">+</button>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right space-x-3">
                        <button onClick={() => { setEditingId(p.id); setProduct(p); setActiveTab('produtos'); }} className="text-[10px] font-black text-cpt-laranja hover:underline uppercase">Editar</button>
                        <button onClick={() => deleteProduct(p.id)} className="text-[10px] font-black text-red-400 hover:text-red-600 uppercase">Excluir</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* HISTÓRICO DE VENDAS */}
        {activeTab === 'historico' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-3xl font-black text-cpt-marrom uppercase italic tracking-tighter">Histórico de <span className="text-cpt-laranja">Vendas</span></h3>
            <div className="bg-white rounded-[40px] shadow-sm border border-stone-100 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-stone-50 text-[10px] font-black uppercase text-stone-400 border-b">
                  <tr><th className="px-8 py-6">Data/Hora</th><th className="px-8 py-6">Chocolate</th><th className="px-8 py-6 text-right">Valor Final</th></tr>
                </thead>
                <tbody className="divide-y divide-stone-50">
                  {history.map(order => (
                    <tr key={order.id} className="hover:bg-stone-50">
                      <td className="px-8 py-6">
                        <p className="font-black text-stone-400 text-xs">{new Date(order.created_at).toLocaleDateString()} - {new Date(order.created_at).toLocaleTimeString()}</p>
                      </td>
                      <td className="px-8 py-6 font-black text-cpt-marrom uppercase italic">{order.product_name}</td>
                      <td className="px-8 py-6 text-right font-black text-cpt-laranja text-lg">R$ {parseFloat(order.price).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* FORMULÁRIO DE PRODUTOS RESTAURADO INTEGRALMENTE */}
        {activeTab === 'produtos' && (
          <div className="animate-fadeIn max-w-4xl">
            <h3 className="text-3xl font-black text-cpt-marrom uppercase italic tracking-tighter mb-10">
              {editingId ? 'Editar' : 'Cadastrar'} <span className="text-cpt-laranja">Chocolate</span>
            </h3>
            
            <div className="bg-white p-12 rounded-[50px] shadow-sm border border-stone-100">
              <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-12">
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-4">Nome do Chocolate</label>
                    <input type="text" className="w-full bg-stone-50 p-4 rounded-3xl outline-none focus:ring-2 focus:ring-cpt-laranja transition" value={product.name} onChange={e => setProduct({...product, name: e.target.value})} required />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-4">Categoria</label>
                      <select className="w-full bg-stone-50 p-4 rounded-3xl outline-none focus:ring-2 focus:ring-cpt-laranja font-bold text-stone-600 appearance-none" value={product.category} onChange={e => setProduct({...product, category: e.target.value})}>
                        <option value="Ao Leite">Ao Leite</option>
                        <option value="Amargo">Amargo</option>
                        <option value="Branco">Branco</option>
                        <option value="Trufas">Trufas</option>
                        <option value="Cafés">Cafés</option>
                        <option value="Sucos">Sucos</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-4">Preço R$</label>
                      <input type="number" step="0.01" className="w-full bg-stone-50 p-4 rounded-3xl outline-none focus:ring-2 focus:ring-cpt-laranja" value={product.price} onChange={e => setProduct({...product, price: parseFloat(e.target.value)})} required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-4">Estoque Inicial</label>
                    <input type="number" className="w-full bg-stone-50 p-4 rounded-3xl outline-none focus:ring-2 focus:ring-cpt-laranja font-black" value={product.stock} onChange={e => setProduct({...product, stock: parseInt(e.target.value)})} required />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-4">Descrição Gourmet</label>
                    <textarea className="w-full bg-stone-50 p-4 rounded-3xl outline-none focus:ring-2 focus:ring-cpt-laranja h-32 text-sm" value={product.description} onChange={e => setProduct({...product, description: e.target.value})} />
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="bg-stone-50 p-8 rounded-[40px] border-2 border-dashed border-stone-200 text-center">
                    {product.image_url ? (
                      <img src={product.image_url} className="h-48 mx-auto rounded-3xl mb-6 shadow-2xl object-cover w-full" alt="Preview" />
                    ) : (
                      <div className="py-12 text-stone-400 font-bold uppercase text-[10px] tracking-widest italic">Nenhuma foto selecionada</div>
                    )}
                    <label className="bg-cpt-marrom text-white px-10 py-4 rounded-2xl cursor-pointer hover:bg-cpt-laranja transition-all font-black text-xs shadow-lg inline-block">
                      {uploading ? 'ENVIANDO...' : 'CARREGAR FOTO'}
                      <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*" />
                    </label>
                  </div>

                  {/* OS 3 CHECKBOXES ORIGINAIS (DESTALHE, CARROSSEL E CARDÁPIO) */}
                  <div className="bg-stone-50 p-6 rounded-[35px] space-y-4">
                    <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 ml-2">Exibição do Produto</p>
                    <div className="grid grid-cols-1 gap-3">
                      <label className="flex items-center gap-3 bg-white p-3 rounded-2xl cursor-pointer hover:bg-orange-50 transition border border-stone-100">
                        <input type="checkbox" className="accent-cpt-laranja w-5 h-5" checked={product.is_featured} onChange={e => setProduct({...product, is_featured: e.target.checked})} />
                        <span className="text-xs font-black text-stone-800 uppercase">Destaque na Home</span>
                      </label>
                      <label className="flex items-center gap-3 bg-white p-3 rounded-2xl cursor-pointer hover:bg-orange-50 transition border border-stone-100">
                        <input type="checkbox" className="accent-cpt-laranja w-5 h-5" checked={product.in_carousel} onChange={e => setProduct({...product, in_carousel: e.target.checked})} />
                        <span className="text-xs font-black text-stone-800 uppercase">Carrossel Novidades</span>
                      </label>
                      <label className="flex items-center gap-3 bg-white p-3 rounded-2xl cursor-pointer hover:bg-orange-50 transition border border-stone-100">
                        <input type="checkbox" className="accent-cpt-laranja w-5 h-5" checked={product.is_digital_menu} onChange={e => setProduct({...product, is_digital_menu: e.target.checked})} />
                        <span className="text-xs font-black text-stone-800 uppercase">Cardápio Digital</span>
                      </label>
                    </div>
                  </div>

                  <button type="submit" className="w-full bg-cpt-marrom text-white font-black py-6 rounded-[30px] hover:bg-cpt-laranja transition-all shadow-2xl shadow-orange-100 text-lg uppercase tracking-tighter italic">
                    {editingId ? 'Atualizar Chocolate' : 'Gravar no Catálogo'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* PEDIDOS ATIVOS RESTAURADOS */}
        {activeTab === 'pedidos' && (
          <div className="space-y-8 animate-fadeIn">
             <h3 className="text-3xl font-black text-cpt-marrom uppercase italic tracking-tighter">Pedidos <span className="text-cpt-laranja">Ativos</span></h3>
             <div className="grid grid-cols-1 gap-6">
                {orders.length > 0 ? orders.map(order => (
                  <div key={order.id} className="bg-white p-8 rounded-[40px] shadow-sm border border-stone-100 flex justify-between items-center border-l-[12px] border-l-cpt-laranja animate-fadeIn">
                    <div className="space-y-1">
                      <p className="text-stone-400 text-[10px] font-black uppercase tracking-widest">Pedido #{order.id} • {new Date(order.created_at).toLocaleTimeString()}</p>
                      <h4 className="text-xl font-black text-cpt-marrom uppercase italic tracking-tighter">{order.product_name}</h4>
                      <p className="text-cpt-laranja font-black">R$ {parseFloat(order.price).toFixed(2)}</p>
                    </div>
                    <button 
                      onClick={() => concluirPedido(order.id)}
                      className="bg-cpt-marrom text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase hover:bg-cpt-laranja transition-all shadow-md"
                    >
                      Concluir & Entregar
                    </button>
                  </div>
                )) : (
                  <div className="text-center py-40 bg-white rounded-[50px] border border-stone-50">
                    <span className="text-4xl block mb-4">🛍️</span>
                    <h3 className="text-stone-300 text-xl font-black uppercase italic tracking-tighter">Nenhum pedido na fila.</h3>
                  </div>
                )}
             </div>
          </div>
        )}

      </main>
    </div>
  );
}