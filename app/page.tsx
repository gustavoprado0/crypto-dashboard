// app/page.tsx
'use client'

import { CurrencyDisplay } from "@/src/components/CurrencyDisplay"
import { useCoins } from "@/src/hooks/useCoins"
import { useCurrencyStore } from "@/src/store/useCurrencyStore"



export default function Home() {
  const { currency, setCurrency } = useCurrencyStore()
  const { data, isLoading, error } = useCoins(currency)

  if (isLoading) return <p>Carregando...</p>
  if (error) return <p>Erro: {error.message}</p>

  return (
    <main>
      <h1>Crypto Dashboard</h1>

      <CurrencyDisplay />


      <div>
        {(['usd', 'brl', 'eur'] as const).map((c) => (
          <button
            key={c}
            onClick={() => setCurrency(c)}
            style={{ marginRight: 8, fontWeight: currency === c ? 'bold' : 'normal' }}
          >
            {c.toUpperCase()}
          </button>
        ))}
      </div>

      <ul>
        {data.map((coin: any) => (
          <li key={coin.id}>
            {coin.name}: {coin.current_price}
          </li>
        ))}
      </ul>
    </main>
  )
}