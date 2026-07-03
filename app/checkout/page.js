"use client";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";

export default function CheckoutPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [message, setMessage] = useState("");
  const { cart, clearCart, total } = useCart();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!cart || cart.length === 0) {
      setMessage("Your cart is empty. Add items before checkout.");
      return;
    }

    const payload = {
      items: cart.map((i) => ({ _id: i._id, title: i.title, price: i.price, quantity: i.quantity, category: i.category, image: i.image })),
      total,
      name,
      email,
      address,
      city,
      postalCode,
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data?.error || 'Failed to place order.');
        return;
      }

      const thankYouMsg = 'Thank you! Your checkout request has been submitted. Order ID: ' + (data.orderId || '');
      setMessage(thankYouMsg);
      clearCart();
      if (typeof window !== 'undefined') {
        window.alert(thankYouMsg);
      }
      // Optionally, you could redirect to a thank-you page here
    } catch (err) {
      console.error('Checkout submit failed', err);
      setMessage('Failed to submit order. Please try again.');
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-emerald-50 to-cyan-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="rounded-[2rem] border border-white/80 bg-white/80 p-8 shadow-[0_35px_120px_rgba(15,23,42,0.08)] backdrop-blur-xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
                Noida Society Checkout
              </p>
              <h1 className="mt-3 text-4xl font-extrabold text-slate-950 sm:text-5xl">
                Complete your order
              </h1>
            </div>
            <div className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
              Local delivery available in Noida
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-600">
            Fill in your shipping details and submit your order request. Our society marketplace team will contact you soon to confirm delivery and payment.
          </p>
        </section>

        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.85fr]">
          <section className="rounded-[2rem] border border-white/80 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-950">Shipping details</h2>
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
                  Full name
                </label>
                <input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                  required
                />
              </div>

              <div>
                <label htmlFor="address" className="mb-2 block text-sm font-medium text-slate-700">
                  Delivery address
                </label>
                <textarea
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street, society, block, floor"
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                  rows={4}
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="city" className="mb-2 block text-sm font-medium text-slate-700">
                    City
                  </label>
                  <input
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Noida"
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="postalCode" className="mb-2 block text-sm font-medium text-slate-700">
                    Pincode
                  </label>
                  <input
                    id="postalCode"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="201301"
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="click-press inline-flex h-14 w-full items-center justify-center rounded-full bg-emerald-600 px-5 text-sm font-semibold text-white transition hover:bg-emerald-500"
              >
                Submit checkout request
              </button>
            </form>

            {message ? (
              <div className="mt-6 rounded-3xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                {message}
              </div>
            ) : null}
          </section>

          <aside className="rounded-[2rem] border border-white/80 bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Order summary</p>
                <h2 className="mt-3 text-2xl font-bold text-slate-950">Your marketplace cart</h2>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-700">
                Society delivery
              </span>
            </div>

            <div className="mt-8 space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>Items</span>
                  <span>3</span>
                </div>
                <p className="mt-3 text-sm text-slate-700">Local grocery, electronics, fashion items for your society members.</p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>Subtotal</span>
                  <span>₹3,450</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm text-slate-600">
                  <span>Delivery fee</span>
                  <span>₹120</span>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between text-base font-semibold text-slate-950">
                  <span>Total</span>
                  <span>₹3,570</span>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-3xl bg-slate-100 p-4 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">How checkout works</p>
              <p className="mt-2 leading-6">
                Fill your details and submit the request. Our society team will follow up with payment and delivery confirmation over WhatsApp.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
