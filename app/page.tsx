'use client'

import { useCoins } from "@/src/hooks/useCoins";
import { useState } from "react";

export default function Home() {
  const [currency, setCurrency] = useState('usd');
  const { data, isLoading, error } = useCoins(currency);

  if (isLoading) return <p>Carregando...</p>
  if (error) return <p>Erro: {error.message}</p>

  console.log(data);

  return (
    <main>
      <div className="flex items-center justify-center h-screen">
        <h1>Crypto Dashboard</h1>

        <div>
          {['usd', 'brl', 'eur'].map((c) => (
            <button
              key={c}
              onClick={() => setCurrency(c)}
              style={{marginRight: 8, fontWeight: currency === c ? 'bold' : 'normal', cursor: 'pointer'}}
              >
                {c.toUpperCase()}
            </button>
          ))}
        </div>

        <ul>
          {data.map((coin: any) => (
            <li key={coin.id}>
              {coin.name}: ${coin.current_price}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
