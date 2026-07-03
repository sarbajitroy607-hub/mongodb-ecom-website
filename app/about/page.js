import Link from "next/link";

export const metadata = {
  title: "About | Noida Society Marketplace",
  description: "Learn about the community-first mission behind the Noida Society Marketplace.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-emerald-50 to-slate-100 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-12">
        <section className="rounded-[2rem] border border-white/80 bg-white/90 p-10 shadow-[0_30px_90px_rgba(15,23,42,0.08)] backdrop-blur-xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-600">About us</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              A community marketplace built for Noida residents.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Noida Society Marketplace is designed to bring trusted local supplies, groceries, and household essentials together in one welcoming neighborhood hub.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-[1.75rem] bg-slate-50 p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Mission</p>
              <p className="mt-4 text-sm leading-6 text-slate-700">
                Empower local shoppers with a friendly online storefront for fast, reliable community shopping.
              </p>
            </div>
            <div className="rounded-[1.75rem] bg-slate-50 p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Values</p>
              <p className="mt-4 text-sm leading-6 text-slate-700">
                Simplicity, trust, and thoughtful access to products that matter in everyday society life.
              </p>
            </div>
            <div className="rounded-[1.75rem] bg-slate-50 p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Community</p>
              <p className="mt-4 text-sm leading-6 text-slate-700">
                Connecting neighbors, sellers, and society shoppers with a shared breathing room for local commerce.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/80 bg-gradient-to-r from-emerald-600 via-cyan-500 to-slate-900 p-10 text-white shadow-[0_30px_90px_rgba(15,23,42,0.15)] backdrop-blur-xl">
          <div className="max-w-4xl space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">Why we built this marketplace</h2>
            <p className="text-base leading-7 text-slate-100/90">
              The goal is to make everyday shopping in Noida easier, more delightful, and more community-driven. This platform blends simple product discovery with local insights so neighbors can shop smarter.
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-[1.75rem] bg-white/10 p-6 ring-1 ring-white/10">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-200">Built for neighbors</p>
                <p className="mt-4 text-sm leading-6 text-slate-100/90">
                  Local focus means faster delivery decisions and products that match real society needs.
                </p>
              </div>
              <div className="rounded-[1.75rem] bg-white/10 p-6 ring-1 ring-white/10">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-200">Easy discovery</p>
                <p className="mt-4 text-sm leading-6 text-slate-100/90">
                  From essentials to special finds, the marketplace is designed to help you browse with confidence.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/80 bg-white/90 p-10 shadow-[0_30px_90px_rgba(15,23,42,0.08)] backdrop-blur-xl">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Join the journey</p>
              <h2 className="mt-4 text-3xl font-bold text-slate-950">Make this marketplace your society's go-to place.</h2>
              <p className="mt-6 text-base leading-7 text-slate-600">
                Whether you are restocking essentials or looking for thoughtful gifts, we want this experience to feel modern, calm, and effortless.
              </p>
            </div>
            <div className="space-y-4 rounded-[1.75rem] bg-emerald-50 p-8 shadow-sm">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-emerald-600">What we offer</p>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                  <li>• Curated local products for society living</li>
                  <li>• Simple checkout and cart management</li>
                  <li>• Clean browsing experience for every shopper</li>
                </ul>
              </div>
              <Link
                href="/"
                className="click-press inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Explore the marketplace
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
