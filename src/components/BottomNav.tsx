"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Home, ShoppingBag, Phone, Store } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { MILL } from "@/lib/mill-config";
import { scrollToHome } from "@/hooks/useActiveSection";
import { useLanguage } from "@/context/LanguageContext";
import { UI } from "@/lib/ui-copy";

/** Mobile: 4 clear actions only */
export function BottomNav() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  const { itemCount, openDrawer, isHydrated } = useCart();
  const { pair } = useLanguage();

  useEffect(() => {
    const readHash = () => setHash(window.location.hash);
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);

  const items = [
    { href: "/", icon: Home, ...UI.nav.home },
    { href: "/products", icon: Store, ...UI.nav.shop },
    { action: "cart" as const, icon: ShoppingBag, ...UI.nav.cart },
    { href: `tel:${MILL.phone}`, icon: Phone, ...UI.nav.call },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-stone-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_12px_rgba(0,0,0,0.08)] md:hidden">
      {items.map((item) => {
        const Icon = item.icon;

        if ("action" in item && item.action === "cart") {
          return (
            <button
              key="cart"
              onClick={openDrawer}
              className="relative flex flex-1 flex-col items-center gap-0.5 py-2 text-[#D4A017]"
            >
              <Icon className="h-5 w-5" />
              {isHydrated && itemCount > 0 && (
                <span className="absolute right-[calc(50%-18px)] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-700 text-[9px] font-bold text-white">
                  {itemCount}
                </span>
              )}
              {(() => {
                const c = pair(UI.nav.cart);
                return (
                  <span className="text-[10px] font-semibold leading-tight">
                    <span style={c.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}>
                      {c.primary}
                    </span>
                    <span
                      className="mt-0.5 block text-[9px] font-medium opacity-70"
                      style={!c.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                    >
                      {c.secondary}
                    </span>
                  </span>
                );
              })()}
            </button>
          );
        }

        if (!("href" in item) || !item.href) return null;

        const isHome = item.href === "/";
        const active = isHome
          ? pathname === "/" && !hash
          : pathname === item.href || pathname.startsWith(`${item.href}/`);
        const label = pair({ en: item.en, ta: item.ta });

        return (
          <Link
            key={item.en}
            href={item.href}
            onClick={(e) => {
              if (isHome && pathname === "/") {
                e.preventDefault();
                scrollToHome();
              }
            }}
            className={`flex flex-1 flex-col items-center gap-0.5 py-2 ${
              active ? "text-[#2F6B3A]" : "text-stone-500"
            }`}
          >
            <Icon className="h-5 w-5" />
            <span className="text-[10px] font-semibold leading-tight">
              <span style={label.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}>
                {label.primary}
              </span>
              <span
                className="mt-0.5 block text-[9px] font-medium opacity-70"
                style={!label.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}
              >
                {label.secondary}
              </span>
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
