'use client'

import { useCurrencyStore } from "../store/useCurrencyStore"

export function CurrencyDisplay() {
    const currency = useCurrencyStore((state) => state.currency)
    return <p>Moeda ativa: <strong>{currency.toUpperCase()}</strong></p>
}