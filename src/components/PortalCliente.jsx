import React, { useState, useEffect } from 'react';
import { db } from '../config';
import { collection, getDocs, query, where } from 'firebase/firestore';

export default function PortalCliente() {
  const [visitas, setVisitas] = useState([]);

  useEffect(() => {
    const buscarDados = async () => {
      // Aqui filtraremos por nome de cliente ou rede
      const q = query(collection(db, "visitas")); 
      const querySnapshot = await getDocs(q);
      setVisitas(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    buscarDados();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-box-blue mb-6">Seus Relatórios</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visitas.map(v => (
          <div key={v.id} className="border p-4 rounded shadow">
            <h3 className="font-bold">{v.loja}</h3>
            <div className="flex gap-2 mt-2">
              <img src={v.fotoAntes} className="w-24 h-24 object-cover" />
              <img src={v.fotoDepois} className="w-24 h-24 object-cover" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}