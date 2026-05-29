import { useQuery } from "@tanstack/react-query";

async function fetchCoins(currency: string) {
    const res = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=10`
    )
    if (!res.ok) throw new Error('Falha ao buscar coins')
    return res.json()
}

export function useCoins(currency: string = 'usd') {
    return useQuery({
        queryKey: ['coins', currency],
        queryFn: () => fetchCoins(currency),
        staleTime: 0,
        retry: 2,
    })
}