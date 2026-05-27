import React, { useState, useEffect } from 'react';
import { db, storage } from '../config';
import { collection, addDoc, getDocs } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export default function CampoPromotor() {
  const [lojaSelecionada, setLojaSelecionada] = useState('');
  const [lojasCadastradas, setLojasCadastradas] = useState([]);
  const [fotoAntes, setFotoAntes] = useState(null);
  const [fotoDepois, setFotoDepois] = useState(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    const buscarLojas = async () => {
      const querySnapshot = await getDocs(collection(db, "lojas"));
      setLojasCadastradas(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    buscarLojas();
  }, []);

  const uploadFoto = async (file, nome) => {
    if (!file) return null;
    const storageRef = ref(storage, `visitas/${Date.now()}_${nome}`);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
  };

  const fazerCheckIn = async () => {
    if (!lojaSelecionada) { alert('⚠️ Selecione a loja!'); return; }
    setStatus('Enviando fotos e salvando check-in...');

    try {
      const urlAntes = await uploadFoto(fotoAntes, 'antes');
      const urlDepois = await uploadFoto(fotoDepois, 'depois');

      await addDoc(collection(db, 'visitas'), {
        loja: lojaSelecionada,
        horario: new Date().toISOString(),
        fotoAntes: urlAntes || 'sem foto',
        fotoDepois: urlDepois || 'sem foto',
        status: 'Concluído'
      });

      setStatus('✅ Check-in e fotos salvos com sucesso!');
    } catch (error) {
      console.error(error);
      setStatus('❌ Erro ao salvar. Verifique o Storage.');
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md space-y-4">
      <h2 className="text-2xl font-bold text-box-blue">Check-in PDV</h2>
      
      <select className="w-full border p-3 rounded" onChange={(e) => setLojaSelecionada(e.target.value)}>
        <option value="">Selecione a loja...</option>
        {lojasCadastradas.map(loja => <option key={loja.id} value={loja.nomeFantasia}>{loja.nomeFantasia}</option>)}
      </select>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold mb-1">FOTO ANTES</label>
          <input type="file" onChange={(e) => setFotoAntes(e.target.files[0])} />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">FOTO DEPOIS</label>
          <input type="file" onChange={(e) => setFotoDepois(e.target.files[0])} />
        </div>
      </div>

      <button onClick={fazerCheckIn} className="w-full bg-box-blue text-white py-3 rounded font-bold">
        📍 FINALIZAR CHECK-IN
      </button>
      
      {status && <p className="text-center font-bold text-box-orange">{status}</p>}
    </div>
  );
}