import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { CartProvider } from "@/components/CartProvider";
import PageTransition from "@/components/PageTransition";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Noida Society Marketplace",
  description: "Local community marketplace for Noida residents.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-50 text-slate-950">
        <CartProvider>
          <header className="border-b border-slate-200 bg-white/95 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
              <Link href="/" className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
                <span className="text-emerald-600">Noida</span> Society Market
              </Link>

              <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-700">
                <Link href="/" className="click-press transition hover:text-slate-900">
                  Home
                </Link>
                <Link href="/cart" className="click-press transition hover:text-slate-900">
                  Cart
                </Link>
                <Link href="/checkout" className="click-press transition hover:text-slate-900">
                  Checkout
                </Link>
                <Link href="/about" className="click-press transition hover:text-slate-900">
                  About
                </Link>
                <Link href="/credits" className="click-press transition hover:text-slate-900">
                  Credits
                </Link>
                <a href="#products" className="click-press transition hover:text-slate-900">
                  Products
                </a>
              </nav>

              <Link
                href="/cart"
                className="click-press rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500"
              >
                View Cart
              </Link>
            </div>
          </header>
          <PageTransition>{children}</PageTransition>
        </CartProvider>
      </body>
    </html>
  );
}
