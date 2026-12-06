import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";
import { UI } from "@/lib/ui-copy";

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold text-[#3D3428]" style={{ fontFamily: "var(--font-yeseva)" }}>
        {UI.productsPage.title.en}
      </h1>
      <p
        lang="ta"
        className="mt-1 text-lg text-[#2F6B3A]"
        style={{ fontFamily: "var(--font-tamil)" }}
      >
        {UI.productsPage.title.ta}
      </p>
      <p className="mt-2 text-sm text-stone-500">
        {products.length} {UI.productsPage.body.en}
      </p>
      <p
        lang="ta"
        className="mt-1 text-sm text-stone-400"
        style={{ fontFamily: "var(--font-tamil)" }}
      >
        {products.length} {UI.productsPage.body.ta}
      </p>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
