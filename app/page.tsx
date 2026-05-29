'use client'

import { useCoins } from "@/src/hooks/useCoins";

export default function Home() {
  const { data, isLoading, error } = useCoins('usd')

  if (isLoading) return <p>Carregando...</p>
  if (error) return <p>Erro: {error.message}</p>

  console.log(data);

  return (
    <main>
      <div className="flex items-center justify-center h-screen">
        <h1>Crypto Dashboard</h1>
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
