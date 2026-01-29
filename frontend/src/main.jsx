import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import Admin from './pages/Admin'
import Login from './pages/Login'
import ProtectedRoute from './components/ProtectedRoute' // Importação crucial
import './index.css'
import ProductDetail from './pages/ProductDetail';
import Products from './pages/Products'; // Verifique se o arquivo em /pages chama-se Products.jsx
import Cardapio from './pages/Cardapio'; // Verifique se o arquivo em /pages chama-se Cardapio.jsx

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* O segredo está em envolver tudo com <Routes> */}
      <Routes>
        {/* Rota Pública (Home) */}
        <Route path="/" element={<App />} />
        <Route path="/produtos" element={<Products />} />
        <Route path="/cardapio" element={<Cardapio />} />

        <Route path="/product/:id" element={<ProductDetail />} />
        
        {/* Rota de Login */}
        <Route path="/login" element={<Login />} />
        
        {/* Rota Protegida (Admin) */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)