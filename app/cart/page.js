"use client";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export default function CartPage() {
  const { cart, removeItem, updateQuantity, total, clearCart } = useCart();

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-emerald-50 to-cyan-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="rounded-[2rem] border border-white/80 bg-white/80 p-8 shadow-[0_35px_120px_rgba(15,23,42,0.08)] backdrop-blur-xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Your cart</p>
              <h1 className="mt-3 text-4xl font-extrabold text-slate-950 sm:text-5xl">Cart summary</h1>
            </div>
            <Link
              href="/"
              className="click-press rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:border-emerald-500 hover:text-emerald-700"
            >
              Continue shopping
            </Link>
          </div>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-600">
            Review the items you have added to your cart. Adjust quantities, remove items, or proceed to checkout.
          </p>
        </section>

        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          <section className="rounded-[2rem] border border-white/80 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-950">Items in cart</h2>
            {cart.length === 0 ? (
              <div className="mt-8 rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-slate-600">
                <p className="text-lg font-semibold text-slate-900">Your cart is empty</p>
                <p className="mt-2 text-sm">Add products from the marketplace to start your order.</p>
              </div>
            ) : (
              <div className="mt-8 space-y-6">
                {cart.map((item) => (
                  <div key={item._id} className="grid gap-4 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 sm:grid-cols-[1fr_auto]">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{item.category}</p>
                      <p className="mt-3 text-sm text-slate-700">₹{Number(item.price || 0).toFixed(2)}</p>
                    </div>
                    <div className="flex flex-col gap-3 sm:items-end">
                      <div className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item._id, item.quantity - 1)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 text-white transition hover:bg-slate-800"
                        >
                          -
                        </button>
                        <span className="min-w-[2rem] text-center text-sm font-semibold text-slate-950">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white transition hover:bg-emerald-500"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item._id)}
                        className="click-press text-sm font-semibold text-rose-600 transition hover:text-rose-500"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <aside className="rounded-[2rem] border border-white/80 bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between text-sm uppercase tracking-[0.3em] text-slate-500">
              <span>Estimated total</span>
              <span>{cart.length} items</span>
            </div>
            <p className="mt-3 text-4xl font-bold text-slate-950">₹{total.toFixed(2)}</p>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Orders in the society marketplace are confirmed after checkout request submission.
            </p>

            <Link
              href="/checkout"
              className={`click-press mt-8 inline-flex w-full items-center justify-center rounded-full px-6 py-4 text-sm font-semibold text-white transition ${
                cart.length === 0
                  ? "cursor-not-allowed bg-slate-300 text-slate-500 hover:bg-slate-300"
                  : "bg-emerald-600 hover:bg-emerald-500"
              }`}
              aria-disabled={cart.length === 0}
            >
              Proceed to checkout
            </Link>

            {cart.length > 0 ? (
              <button
                type="button"
                onClick={clearCart}
                className="click-press mt-4 inline-flex w-full items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-4 text-sm font-semibold text-slate-900 transition hover:border-emerald-500"
              >
                Clear cart
              </button>
            ) : null}
          </aside>
        </div>
      </div>
    </main>
  );
}
