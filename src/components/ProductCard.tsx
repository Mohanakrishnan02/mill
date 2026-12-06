"use client";

import Link from "next/link";
import { Product } from "@/types";
import { formatINR, calcDiscountPercent } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { ProductImage } from "./ProductImage";
import { PRODUCT_DESC_TA, UI } from "@/lib/ui-copy";
import { useLanguage } from "@/context/LanguageContext";

const badgeColors: Record<string, string> = {
  popular: "bg-[#D4A017]",
  organic: "bg-[#4A8B57]",
  raw: "bg-[#6B8F3C]",
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { pair, isTa } = useLanguage();
  const defaultVariant = product.variants.find((v) => v.inStock) ?? product.variants[0];
  const discount = calcDiscountPercent(defaultVariant.mrp, defaultVariant.price);
  const addBtn = pair(UI.product.addCart);
  const buyBtn = pair(UI.product.buyNow);
  const taDesc = PRODUCT_DESC_TA[product.slug];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!defaultVariant.inStock) return;
    addItem({
      productId: product.id,
      productSlug: product.slug,
      variantId: defaultVariant.id,
      name: product.name,
      tamil: product.tamil,
      variantLabel: defaultVariant.label,
      weightKg: defaultVariant.weightKg ?? parseInt(defaultVariant.weight, 10),
      image: product.image,
      price: defaultVariant.price,
      mrp: defaultVariant.mrp,
    });
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg card-hover-lift">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#FAF6EB] to-[#F5EDD8]">
          <ProductImage
            src={product.image}
            alt={product.name}
            className="object-cover transition duration-500 group-hover:scale-110"
          />
          {product.badge && product.badgeLabel && (
            <span className={`absolute left-2 top-2 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase text-white ${badgeColors[product.badge]}`}>
              {product.badgeLabel}
            </span>
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-3">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-sm font-bold text-stone-900 hover:text-[#2F6B3A]">{product.name}</h3>
        </Link>
        {product.tamil && (
          <p className="text-xs text-stone-600" style={{ fontFamily: "var(--font-tamil)" }}>{product.tamil}</p>
        )}
        <p
          className="mt-1 line-clamp-2 text-[11px] leading-snug text-stone-500"
          style={isTa && taDesc ? { fontFamily: "var(--font-tamil)" } : undefined}
        >
          {isTa && taDesc ? taDesc : product.description}
        </p>
        {taDesc && (
          <p
            className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-stone-400"
            style={!isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {isTa ? product.description : taDesc}
          </p>
        )}
        <div className="mt-2 flex items-baseline gap-1.5">
          <span className="text-lg font-extrabold text-stone-900">{formatINR(defaultVariant.price)}</span>
          {discount > 0 && (
            <span className="text-[10px] font-bold text-[#2F6B3A]">
              {discount}% {pair(UI.product.off).primary}
            </span>
          )}
        </div>
        <p className="text-[10px] text-stone-400">
          {pair(UI.product.from).primary} {defaultVariant.label}
        </p>
        <div className="mt-auto flex gap-1.5 pt-2">
          <button
            onClick={handleAddToCart}
            disabled={!defaultVariant.inStock}
            className="flex-1 rounded border border-[#D4A017] bg-[#F5E9C0] px-1 py-1.5 text-[10px] font-bold leading-tight text-[#1E4D2B] hover:bg-[#D4A017] hover:text-[#14261C] disabled:opacity-40"
          >
            <span className="block" style={addBtn.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}>
              {addBtn.primary}
            </span>
            <span
              className="block font-semibold opacity-80"
              style={!addBtn.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}
            >
              {addBtn.secondary}
            </span>
          </button>
          <Link
            href={`/products/${product.slug}`}
            className="flex flex-1 flex-col items-center justify-center rounded bg-[#D4A017] px-1 py-1.5 text-[10px] font-bold leading-tight text-[#14261C] hover:bg-[#E8C547]"
          >
            <span style={buyBtn.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}>
              {buyBtn.primary}
            </span>
            <span
              className="font-semibold opacity-80"
              style={!buyBtn.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}
            >
              {buyBtn.secondary}
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
