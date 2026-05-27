import React from 'react';
import { Outlet, Link } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="flex h-screen bg-gray-100">
      <nav className="w-64 bg-box-blue text-white p-6">
        <h1 className="text-2xl font-bold mb-10">BOX AGÊNCIA</h1>
        <ul className="space-y-4">
          <li><Link to="/dashboard" className="block p-2 hover:bg-box-orange rounded">📊 Dashboard</Link></li>
          <li><Link to="/cadastros" className="block p-2 hover:bg-box-orange rounded">🏪 Cadastros</Link></li>
          <li><Link to="/promotor" className="block p-2 hover:bg-box-orange rounded">📱 Visão Promotor</Link></li>
        </ul>
      </nav>
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}