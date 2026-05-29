import { useQuery } from '@tanstack/react-query'

async function fetchCoins(currency: string) {
    const res = await fetch(`/api/coins?currency=${currency}`)
    if (!res.ok) throw new Error('Falha ao buscar coins')
    return res.json()
}

export function useCoins(currency: string = 'usd') {
    return useQuery({
        queryKey: ['coins', currency],
        queryFn: () => fetchCoins(currency),
        staleTime: 1000 * 60,
        retry: 2,
    })
}