"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/CartProvider";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusMessage, setStatusMessage] = useState("Discover new products and search with AI.");
  const { addItem } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/seed/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        setProducts(data);
        setStatusMessage(`${data.length} products available.`);
      } catch (error) {
        console.error("Error fetching products:", error);
        setStatusMessage("Unable to load products right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setStatusMessage("Type something to search for AI-driven results.");
      return;
    }

    setLoading(true);
    setStatusMessage("Searching products...");

    try {
      const response = await fetch("/api/seed/ai-search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: searchTerm }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("Failed to fetch products from AI search", data);
        setStatusMessage(data?.error || "AI search failed.");
        return;
      }

      setProducts(Array.isArray(data.products) ? data.products : data.products || []);
      setStatusMessage(data?.success === false ? data?.error || "No products found." : "Showing AI search results.");
    } catch (error) {
      console.error("Error during AI search:", error);
      setStatusMessage("Search failed. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter((product) => {
    const term = searchTerm.toLowerCase();
    return (
      !term ||
      product.title?.toLowerCase().includes(term) ||
      product.description?.toLowerCase().includes(term) ||
      product.category?.toLowerCase().includes(term)
    );
  });

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-emerald-50 to-cyan-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="mb-10 overflow-hidden rounded-[2rem] border border-white/80 bg-white/80 p-8 shadow-[0_35px_120px_rgba(15,23,42,0.08)] backdrop-blur-xl">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Noida Society Marketplace</p>
              <p className="mt-3 text-sm font-medium text-slate-500">Crafted by Sarba</p>
              <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                Your community marketplace for society shopping in Noida.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                Buy, browse, and search community products with AI-powered discovery for faster results.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                <div className="relative flex-1 min-w-0">
                  <input
                    id="product-search"
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={(event) => event.key === "Enter" && handleSearch()}
                    placeholder="Search by item, category, or society need"
                    className="h-14 w-full rounded-full border border-slate-300 bg-white/90 px-5 text-sm text-slate-800 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSearch}
                  className="click-press inline-flex h-14 items-center justify-center rounded-full bg-slate-950 px-8 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Search
                </button>
                <Link
                  href="/checkout"
                  className="click-press inline-flex h-14 items-center justify-center rounded-full border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-950 transition hover:border-emerald-500 hover:text-emerald-700"
                >
                  Checkout
                </Link>
              </div>

              <p className="mt-4 text-sm text-slate-500">{statusMessage}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Product count</p>
                <p className="mt-4 text-3xl font-bold text-slate-950">{products.length}</p>
                <p className="mt-2 text-sm text-slate-500">Available products in your society marketplace.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">AI search</p>
                <p className="mt-4 text-3xl font-bold text-slate-950">Fast results</p>
                <p className="mt-2 text-sm text-slate-500">Search smarter with prompts and homegrown products.</p>
              </div>
            </div>
          </div>
        </section>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-5 h-56 rounded-[1.5rem] bg-slate-200" />
                <div className="mb-4 h-4 w-28 rounded-full bg-slate-200" />
                <div className="mb-3 h-5 w-3/4 rounded-full bg-slate-200" />
                <div className="h-4 w-full rounded-full bg-slate-200" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-[1.75rem] border border-dashed border-slate-300 bg-white p-12 text-center text-slate-600 shadow-sm" id="products">
            <p className="text-xl font-semibold text-slate-900">No products found</p>
            <p className="mt-3 text-sm text-slate-500">Try a different search term or browse the collection manually.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3" id="products">
            {filteredProducts.map((product) => (
              <article
                key={product._id}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.title}
                      width={600}
                      height={400}
                      unoptimized
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-500 to-cyan-500 text-lg font-semibold text-white">
                      {product.category || "Product"}
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div>
                    <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
                      {product.category}
                    </span>
                    <h2 className="mt-4 text-xl font-semibold text-slate-950">{product.title}</h2>
                  </div>

                  <p className="text-sm leading-6 text-slate-600">{product.description}</p>

                  <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-2xl font-bold text-slate-950">${Number(product.price || 0).toFixed(2)}</span>
                    <div className="flex flex-wrap gap-3">
                      <Link
                        href={`/product/${product._id}`}
                        className="click-press rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:border-emerald-500 hover:text-emerald-700"
                      >
                        View details
                      </Link>
                      <button
                        onClick={() => addItem(product)}
                        className="button-add-to-cart click-press rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
                      >
                        Add to cart
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
