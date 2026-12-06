"use client";

import { CartProvider } from "@/context/CartContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { OfferPopup } from "@/components/OfferPopup";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <CartProvider>
        {children}
        <OfferPopup />
      </CartProvider>
    </LanguageProvider>
  );
}
