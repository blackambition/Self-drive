/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Globe, RefreshCw } from "lucide-react";
import { useCurrency } from "./CurrencyContext";

interface CurrencySelectorProps {
  className?: string;
  showIcon?: boolean;
}

export default function CurrencySelector({ className = "", showIcon = true }: CurrencySelectorProps) {
  const { currency, setCurrency, ratesLoading } = useCurrency();

  const currencies = [
    { code: "NAD", name: "Namibian Dollar (N$)" },
    { code: "ZAR:1.0", codeReal: "ZAR", name: "South African Rand (R)" },
    { code: "USD", name: "US Dollar ($)" },
    { code: "EUR", name: "Euro (€)" },
  ];

  return (
    <div className={`relative inline-flex items-center space-x-1.5 ${className}`}>
      {showIcon && (
        <Globe className="w-3.5 h-3.5 text-brand-charcoal/50" />
      )}
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        className="bg-brand-cream/40 hover:bg-brand-cream/80 border border-brand-charcoal/10 focus:border-brand-terracotta focus:ring-1 focus:ring-brand-terracotta py-1 pl-2 pr-7 text-[10px] font-bold uppercase tracking-wider text-brand-charcoal focus:outline-hidden cursor-pointer rounded-none appearance-none font-sans"
        title="Select Display Currency"
      >
        <option value="NAD">NAD (N$)</option>
        <option value="ZAR">ZAR (R)</option>
        <option value="USD">USD ($)</option>
        <option value="EUR">EUR (€)</option>
      </select>
      <div className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center pr-1 text-brand-charcoal/50">
        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      {ratesLoading && (
        <RefreshCw className="w-3 h-3 text-brand-terracotta animate-spin" />
      )}
    </div>
  );
}
