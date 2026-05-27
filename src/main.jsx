import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import LoginCliente from './components/LoginCliente';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Cadastros from './components/Cadastros';
import CampoPromotor from './components/CampoPromotor';
import PortalCliente from './components/PortalCliente';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login-cliente" element={<LoginCliente />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/cadastros" element={<Cadastros />} />
          <Route path="/promotor" element={<CampoPromotor />} />
          <Route path="/portal-cliente" element={<PortalCliente />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);