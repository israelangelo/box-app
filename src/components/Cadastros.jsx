import React, { useState, useEffect } from 'react';
import { db } from '../config';
import { collection, addDoc, getDocs } from 'firebase/firestore';

export default function Cadastros() {
  const [loja, setLoja] = useState({
    nomeFantasia: '', razaoSocial: '', cnpj: '', inscricaoEstadual: '',
    tipoLoja: '', rede: '', cep: '', logradouro: '', numero: '',
    complemento: '', bairro: '', cidade: '', estado: ''
  });
  const [lojas, setLojas] = useState([]);

  const carregarLojas = async () => {
    const querySnapshot = await getDocs(collection(db, "lojas"));
    setLojas(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => { carregarLojas(); }, []);

  const salvarLoja = async () => {
    if (!loja.nomeFantasia || !loja.cnpj) { alert("Nome e CNPJ são obrigatórios!"); return; }
    await addDoc(collection(db, "lojas"), { ...loja, dataCadastro: new Date().toISOString() });
    setLoja({ nomeFantasia: '', razaoSocial: '', cnpj: '', inscricaoEstadual: '', tipoLoja: '', rede: '', cep: '', logradouro: '', numero: '', complemento: '', bairro: '', cidade: '', estado: '' });
    carregarLojas();
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-box-blue mb-6">Cadastro Completo de Loja</h2>
      
      <div className="bg-white p-6 rounded shadow space-y-4">
        <h3 className="font-bold border-b pb-2 mb-4">1. Identificação</h3>
        <input className="w-full border p-2 rounded" placeholder="Nome Fantasia" value={loja.nomeFantasia} onChange={(e) => setLoja({...loja, nomeFantasia: e.target.value})} />
        <input className="w-full border p-2 rounded" placeholder="Razão Social" value={loja.razaoSocial} onChange={(e) => setLoja({...loja, razaoSocial: e.target.value})} />
        <div className="grid grid-cols-2 gap-4">
          <input className="border p-2 rounded" placeholder="CNPJ" value={loja.cnpj} onChange={(e) => setLoja({...loja, cnpj: e.target.value})} />
          <input className="border p-2 rounded" placeholder="Inscrição Estadual" value={loja.inscricaoEstadual} onChange={(e) => setLoja({...loja, inscricaoEstadual: e.target.value})} />
        </div>
        <input className="w-full border p-2 rounded" placeholder="Tipo (Ex: Supermercado)" value={loja.tipoLoja} onChange={(e) => setLoja({...loja, tipoLoja: e.target.value})} />
        <input className="w-full border p-2 rounded" placeholder="Rede/Bandeira" value={loja.rede} onChange={(e) => setLoja({...loja, rede: e.target.value})} />

        <h3 className="font-bold border-b pb-2 mt-6 mb-4">2. Endereço</h3>
        <input className="w-full border p-2 rounded" placeholder="CEP" value={loja.cep} onChange={(e) => setLoja({...loja, cep: e.target.value})} />
        <div className="grid grid-cols-3 gap-4">
          <input className="col-span-2 border p-2 rounded" placeholder="Logradouro" value={loja.logradouro} onChange={(e) => setLoja({...loja, logradouro: e.target.value})} />
          <input className="border p-2 rounded" placeholder="Nº" value={loja.numero} onChange={(e) => setLoja({...loja, numero: e.target.value})} />
        </div>
        <input className="w-full border p-2 rounded" placeholder="Complemento" value={loja.complemento} onChange={(e) => setLoja({...loja, complemento: e.target.value})} />
        <div className="grid grid-cols-3 gap-4">
          <input className="col-span-2 border p-2 rounded" placeholder="Bairro" value={loja.bairro} onChange={(e) => setLoja({...loja, bairro: e.target.value})} />
          <input className="border p-2 rounded" placeholder="Cidade" value={loja.cidade} onChange={(e) => setLoja({...loja, cidade: e.target.value})} />
        </div>
        <input className="w-full border p-2 rounded" placeholder="Estado (UF)" value={loja.estado} onChange={(e) => setLoja({...loja, estado: e.target.value})} />
        
        <button onClick={salvarLoja} className="bg-box-orange text-white w-full py-3 rounded font-bold mt-4">
          SALVAR LOJA NO SISTEMA
        </button>
      </div>
    </div>
  );
}