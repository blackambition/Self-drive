/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from "react";

interface CurrencyContextType {
  currency: string;
  setCurrency: (currency: string) => void;
  rates: Record<string, number>;
  formatPrice: (priceInNad: number) => string;
  ratesLoading: boolean;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
};

// Fallback rates if the live API is down
const FALLBACK_RATES: Record<string, number> = {
  NAD: 1.0,
  ZAR: 1.0,     // Pegged 1:1 with NAD
  USD: 0.054,   // Approx 1 USD = 18.5 NAD
  EUR: 0.050,   // Approx 1 EUR = 20.0 NAD
};

const SYMBOLS: Record<string, string> = {
  NAD: "N$",
  ZAR: "R",
  USD: "$",
  EUR: "€",
};

interface CurrencyProviderProps {
  children: React.ReactNode;
}

export function CurrencyProvider({ children }: CurrencyProviderProps) {
  const [currency, setCurrencyState] = useState<string>(() => {
    return localStorage.getItem("kunene_trails_currency") || "NAD";
  });

  const [rates, setRates] = useState<Record<string, number>>(FALLBACK_RATES);
  const [ratesLoading, setRatesLoading] = useState<boolean>(false);

  const setCurrency = (curr: string) => {
    setCurrencyState(curr);
    localStorage.setItem("kunene_trails_currency", curr);
  };

  // Fetch live exchange rates from exchangerate-api
  useEffect(() => {
    const fetchRates = async () => {
      setRatesLoading(true);
      try {
        const response = await fetch("https://open.er-api.com/v6/latest/NAD");
        if (response.ok) {
          const data = await response.json();
          if (data && data.rates) {
            setRates({
              NAD: 1.0,
              ZAR: data.rates.ZAR || 1.0,
              USD: data.rates.USD || 0.054,
              EUR: data.rates.EUR || 0.050,
            });
          }
        }
      } catch (err) {
        console.warn("Failed to fetch live exchange rates, falling back to static rates.", err);
      } finally {
        setRatesLoading(false);
      }
    };

    fetchRates();
  }, []);

  const formatPrice = (priceInNad: number): string => {
    const rate = rates[currency] || FALLBACK_RATES[currency] || 1.0;
    const converted = priceInNad * rate;
    const symbol = SYMBOLS[currency] || "N$";

    // Format beautifully: if USD or EUR, we can show cents/decimals for smaller prices,
    // but for larger tour prices let's keep it clean as whole numbers
    if ((currency === "USD" || currency === "EUR") && converted < 100) {
      return `${symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }

    return `${symbol} ${Math.round(converted).toLocaleString()}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, rates, formatPrice, ratesLoading }}>
      {children}
    </CurrencyContext.Provider>
  );
}
