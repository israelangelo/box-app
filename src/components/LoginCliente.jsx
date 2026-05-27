import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginCliente() {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    // Simulação de autenticação por cliente
    if (email.includes('@')) {
      localStorage.setItem('clienteLogado', email);
      navigate('/portal-cliente');
    } else {
      alert('Email inválido');
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-box-blue">
      <div className="bg-white p-8 rounded shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Acesso Cliente</h2>
        <input type="email" placeholder="Seu e-mail" className="w-full border p-2 mb-4 rounded" onChange={(e) => setEmail(e.target.value)} />
        <button onClick={handleLogin} className="w-full bg-box-orange text-white py-2 rounded font-bold">ENTRAR NO PORTAL</button>
      </div>
    </div>
  );
}