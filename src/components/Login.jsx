import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-box-blue p-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border-t-8 border-box-orange">
        <div className="text-center mb-8">
          <h1 className="text-5xl text-box-blue mb-1">BOX</h1>
          <div className="h-1 bg-box-orange w-16 mx-auto mb-1"></div>
          <p className="text-box-blue tracking-widest font-bold text-sm">AGÊNCIA</p>
        </div>
        
        <p className="text-center text-gray-500 mb-6 font-barlow">Acesso ao Sistema de Gestão</p>
        
        <div className="space-y-4 font-barlow">
          <input 
            type="email" 
            placeholder="Seu e-mail" 
            className="w-full p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-box-orange bg-gray-50" 
          />
          <input 
            type="password" 
            placeholder="Senha" 
            className="w-full p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-box-orange bg-gray-50" 
          />
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full bg-box-orange text-white font-bold py-4 rounded-lg hover:bg-orange-600 transition-colors shadow-lg mt-4"
          >
            ENTRAR
          </button>
        </div>
      </div>
    </div>
  );
}