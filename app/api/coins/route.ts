import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const currency = request.nextUrl.searchParams.get('currency') || 'usd'

  const res = await fetch(
    `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=10`,
    { next: { revalidate: 60 } } 
  )

  if (!res.ok) {
    return NextResponse.json({ error: 'Falha ao buscar dados' }, { status: 500 })
  }

  const data = await res.json()
  return NextResponse.json(data)
}