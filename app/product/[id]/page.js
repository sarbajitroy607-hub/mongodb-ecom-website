"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";

export default function ProductPage({ params }) {
  const { id } = params;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addItem } = useCart();
  const router = useRouter();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch("/api/seed/products");
        if (!response.ok) throw new Error("Failed to fetch product");
        const data = await response.json();
        const found = data.find((item) => item._id === id);
        if (!found) throw new Error("Product not found");
        setProduct(found);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-100 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/80 bg-white p-8 shadow-sm">
          <p className="text-lg font-semibold text-slate-900">Loading product...</p>
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="min-h-screen bg-slate-100 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/80 bg-white p-8 shadow-sm">
          <p className="text-lg font-semibold text-rose-600">{error || "Product not found."}</p>
          <button
            type="button"
            onClick={() => router.push('/')}
            className="mt-6 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Back to marketplace
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-emerald-50 to-cyan-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 rounded-[2rem] bg-white p-8 shadow-[0_35px_120px_rgba(15,23,42,0.08)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Product details</p>
              <h1 className="mt-3 text-4xl font-extrabold text-slate-950">{product.title}</h1>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="click-press rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-emerald-500"
              >
                Back to shop
              </Link>
              <Link
                href="/cart"
                className="click-press rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
              >
                View cart
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] bg-white p-8 shadow-sm">
            <div className="h-[420px] overflow-hidden rounded-[1.75rem] bg-slate-100">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.title}
                  width={1200}
                  height={700}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-lg font-semibold text-white">
                  No image available
                </div>
              )}
            </div>

            <div className="mt-8 space-y-5">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Category</p>
                <p className="mt-2 text-lg font-semibold text-slate-950">{product.category}</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Description</p>
                <p className="mt-2 text-base leading-7 text-slate-600">{product.description}</p>
              </div>
            </div>
          </div>

          <aside className="rounded-[2rem] bg-white p-8 shadow-sm">
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Price</p>
                <p className="mt-3 text-4xl font-semibold text-slate-950">₹{Number(product.price || 0).toFixed(2)}</p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => addItem(product)}
                  className="click-press inline-flex h-14 w-full items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Add to cart
                </button>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Delivery</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">Same-day society delivery within Noida. Confirm your order and our team will contact you.</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
