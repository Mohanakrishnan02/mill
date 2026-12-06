"use client";

import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";
import { UI } from "@/lib/ui-copy";
import { useLanguage } from "@/context/LanguageContext";

export default function ProductsPage() {
  const { t, isTa } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1
        className="text-2xl font-bold text-[#3D3428]"
        style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
      >
        {t(UI.productsPage.title)}
      </h1>
      <p
        className="mt-2 text-sm text-stone-500"
        style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
      >
        {products.length} {t(UI.productsPage.body)}
      </p>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
