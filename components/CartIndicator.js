"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export default function CartIndicator() {
  const { itemCount } = useCart();

  return (
    <Link
      href="/cart"
      className="inline-flex items-center rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
    >
      Cart
      <span className="ml-2 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-emerald-500 px-2 text-xs font-bold text-white">
        {itemCount}
      </span>
    </Link>
  );
}
