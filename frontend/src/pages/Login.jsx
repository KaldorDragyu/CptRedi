import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('username', email);
    formData.append('password', password);

    const response = await fetch('http://localhost:8001/token', {
      method: 'POST',
      body: formData,
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem('adminToken', data.access_token);
      navigate('/admin'); // Redireciona para o painel que já criamos
    } else {
      alert("Acesso negado. Verifique suas credenciais.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1A0A05] p-6 font-manrope">
      <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden">
        <div className="bg-cpt-marrom p-10 text-center">
          <h2 className="text-4xl font-black text-white">Cpt<span className="text-cpt-laranja">Redi</span></h2>
          <p className="text-cpt-amarelo text-xs mt-2 uppercase tracking-widest">Acesso Administrativo</p>
        </div>
        
        <form onSubmit={handleLogin} className="p-10 space-y-6">
          <div>
            <label className="block text-[10px] font-bold text-stone-400 uppercase mb-2">E-mail Profissional</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              className="w-full bg-stone-50 border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-cpt-laranja transition" 
              placeholder="seu@email.com" required />
          </div>
          
          <div>
            <label className="block text-[10px] font-bold text-stone-400 uppercase mb-2">Senha de Acesso</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              className="w-full bg-stone-50 border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-cpt-laranja transition" 
              placeholder="••••••••" required />
          </div>

          <button type="submit" className="w-full bg-cpt-marrom text-white font-bold py-4 rounded-2xl hover:bg-cpt-laranja transition-all shadow-lg">
            ENTRAR NO SISTEMA
          </button>
        </form>
      </div>
    </div>
  );
}