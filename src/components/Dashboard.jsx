import React, { useState, useEffect } from 'react';
import { db } from '../config';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

export default function Dashboard() {
  const [visitas, setVisitas] = useState([]);

  useEffect(() => {
    const buscarVisitas = async () => {
      const q = query(collection(db, "visitas"), orderBy("horario", "desc"));
      const querySnapshot = await getDocs(q);
      setVisitas(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    buscarVisitas();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-box-blue mb-6">Painel de Gestão - Visitas Recentes</h2>
      
      <div className="space-y-4">
        {visitas.map(visita => (
          <div key={visita.id} className="bg-white p-4 rounded-lg shadow border-l-4 border-box-orange">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-bold text-lg text-box-blue">{visita.loja}</p>
                <p className="text-sm text-gray-500">{new Date(visita.horario).toLocaleString()}</p>
              </div>
              <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded">Concluído</span>
            </div>
            
            <div className="flex gap-4 mt-4">
              {visita.fotoAntes !== 'sem foto' && <img src={visita.fotoAntes} alt="Antes" className="w-20 h-20 object-cover rounded" />}
              {visita.fotoDepois !== 'sem foto' && <img src={visita.fotoDepois} alt="Depois" className="w-20 h-20 object-cover rounded" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}