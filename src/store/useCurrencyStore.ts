import { create } from "zustand";

type Currency = 'usd' | 'brl' | 'eur';

interface CurrencyStore {
    currency: Currency
    setCurrency: (currency: Currency) => void
}

export const useCurrencyStore = create<CurrencyStore>((set) => ({
    currency: 'usd',
    setCurrency: (currency) => set({ currency })
}))