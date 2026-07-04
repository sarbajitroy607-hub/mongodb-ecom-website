'use client';

import { motion } from 'framer-motion';

const creditCards = [
  {
    title: 'Project Developer',
    description: 'Crafted by Sarbajit Roy with care to deliver a premium, modern shopping experience with a strong focus on usability and polish.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3l7 4v5c0 4.2-2.7 7.7-7 9-4.3-1.3-7-4.8-7-9V7l7-4Z" />
        <path d="M9.5 12.5l1.6 1.6 3.4-3.8" />
      </svg>
    ),
  },
  {
    title: 'Frontend Development',
    description: 'Built with React and Next.js to create a fast, fluid, and delightful browsing experience across devices.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M7 8h10M7 12h6" />
      </svg>
    ),
  },
  {
    title: 'Backend Development',
    description: 'Robust server logic and seamless APIs support the storefront, checkout flow, and product data operations.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="5" width="16" height="14" rx="3" />
        <path d="M8 10h8M8 14h5" />
      </svg>
    ),
  },
  {
    title: 'Database',
    description: 'MongoDB provides flexible, scalable storage for products, orders, and rich catalog content.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
        <ellipse cx="12" cy="6" rx="6" ry="3" />
        <path d="M6 6v6c0 1.7 2.7 3 6 3s6-1.3 6-3V6" />
        <path d="M6 12v6c0 1.7 2.7 3 6 3s6-1.3 6-3v-6" />
      </svg>
    ),
  },
  {
    title: 'UI/UX Design',
    description: 'A calm, minimal visual language shaped by subtle depth, soft lighting, and elegant component spacing.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 7h16" />
        <path d="M7 4v16" />
        <rect x="4" y="4" width="16" height="16" rx="3" />
      </svg>
    ),
  },
  {
    title: 'API Integration',
    description: 'Seamless data flows and intelligent search experiences bring product discovery to life with clarity.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M6 7h12" />
        <path d="M6 12h12" />
        <path d="M6 17h8" />
        <path d="M16 17l2 2 3-3" />
      </svg>
    ),
  },
  {
    title: 'Image Resources',
    description: 'Carefully curated visuals help create a trusted, premium product story throughout the storefront.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m7 15 3-3 2 2 3-4 2 3" />
      </svg>
    ),
  },
  {
    title: 'Icons',
    description: 'A refined set of interface symbols keeps the experience elegant, clear, and modern.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="7" cy="7" r="3" />
        <circle cx="17" cy="7" r="3" />
        <circle cx="7" cy="17" r="3" />
        <circle cx="17" cy="17" r="3" />
      </svg>
    ),
  },
  {
    title: 'Deployment Platform',
    description: 'Optimized for reliable delivery and fast global performance using modern cloud hosting.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5 16.5A3.5 3.5 0 1 1 8.5 13H15a3 3 0 1 1 .9 5.9" />
        <path d="M8 13V7m0 0 2 2m-2-2-2 2" />
      </svg>
    ),
  },
];

const technologies = ['Next.js', 'React', 'Tailwind CSS', 'MongoDB', 'Mongoose', 'Node.js', 'JavaScript', 'TypeScript', 'Git', 'GitHub', 'Vercel'];

function GlassCard({ children, className = '', hover = true }) {
  return (
    <motion.div
      whileHover={hover ? { y: -6, scale: 1.01, boxShadow: '0 20px 45px rgba(99, 102, 241, 0.16)' } : undefined}
      className={`rounded-3xl border border-white/15 bg-white/10 shadow-[0_20px_50px_rgba(2,6,23,0.25)] backdrop-blur-xl ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function CreditsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.22),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(6,182,212,0.2),transparent_32%),linear-gradient(135deg,#020617_0%,#0f172a_45%,#111827_100%)] px-4 py-16 text-slate-100 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[-8%] top-10 h-56 w-56 rounded-full bg-fuchsia-500/25 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 30, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[-6%] right-[-6%] h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"
        />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-8">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="rounded-4xl border border-white/10 bg-slate-950/50 px-6 py-12 text-center shadow-[0_20px_60px_rgba(2,6,23,0.4)] backdrop-blur-2xl sm:px-10 lg:px-16"
        >
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-500/30 via-violet-500/30 to-cyan-400/30 text-indigo-200 shadow-lg shadow-indigo-500/20">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 3 4 7v5c0 4.4 2.8 8 8 9 5.2-1 8-4.6 8-9V7l-8-4Z" />
              <path d="m9.2 12.2 1.8 1.8 3.8-4.2" />
            </svg>
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Credits &amp; Acknowledgements
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
            Every great project is built with creativity, collaboration, and the power of open source. This page recognizes the technologies, resources, and people who made DevShop possible.
          </p>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {creditCards.map((card, index) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06 * index }}
              whileHover={{ y: -6, scale: 1.01, boxShadow: '0 20px 45px rgba(99, 102, 241, 0.18)' }}
              className="rounded-[1.6rem] border border-white/10 bg-white/10 p-6 shadow-[0_18px_40px_rgba(2,6,23,0.25)] backdrop-blur-xl"
            >
              <div className="mb-4 inline-flex rounded-2xl bg-linear-to-br from-indigo-400/20 via-violet-500/20 to-cyan-400/20 p-3 text-indigo-100">
                {card.icon}
              </div>
              <h2 className="text-xl font-semibold text-white">{card.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">{card.description}</p>
            </motion.article>
          ))}
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="rounded-4xl border border-white/10 bg-slate-950/50 p-8 shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur-2xl"
        >
          <div className="mb-6 flex items-center justify-between gap-3">
            <h3 className="text-2xl font-semibold text-white">Technologies</h3>
            <div className="h-px flex-1 bg-linear-to-r from-indigo-400/30 via-white/20 to-transparent" />
          </div>
          <div className="flex flex-wrap gap-3">
            {technologies.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.25, delay: 0.04 * index }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="rounded-full border border-indigo-400/30 bg-linear-to-r from-indigo-500/20 via-violet-500/20 to-cyan-400/20 px-4 py-2 text-sm font-medium text-slate-100 shadow-[0_8px_24px_rgba(99,102,241,0.16)]"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.section>

        <GlassCard className="p-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-500/20 via-violet-500/20 to-cyan-400/20 text-cyan-200">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 4v16" />
              <path d="M7 8c0-2 1.3-3 3-3h4c2 0 3 1 3 3s-1 3-3 3h-4c-2 0-3 1-3 3s1 3 3 3h4c2 0 3-1 3-3" />
            </svg>
          </div>
          <p className="mx-auto max-w-3xl text-base leading-8 text-slate-300">
            This project stands on the shoulders of countless open-source developers. Their dedication to building free and powerful tools makes projects like DevShop possible. Thank you to every contributor who shares knowledge and software with the world.
          </p>
        </GlassCard>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="rounded-4xl border border-white/10 bg-linear-to-br from-white/10 via-white/5 to-transparent p-8 shadow-[0_20px_60px_rgba(2,6,23,0.3)] backdrop-blur-2xl"
        >
          <blockquote className="text-center text-xl font-medium italic leading-9 text-slate-100 sm:text-2xl">
            “Great software is rarely built alone. Every line of code carries the effort of a community.”
          </blockquote>
        </motion.section>

        <footer className="border-t border-white/10 pt-8 text-center text-sm text-slate-400">
          <div className="mb-3 flex items-center justify-center gap-2">
            <span>© 2026 DevShop. All Rights Reserved.</span>
          </div>
          <p className="mb-4">Built with ❤️ using Next.js, React, Tailwind CSS, and MongoDB.</p>
          <div className="flex items-center justify-center gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/10 p-2 transition hover:scale-105 hover:text-white">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M12 .5a12 12 0 0 0-3.8 23.1c.6.1.8-.3.8-.7v-2.7c-3.3.7-4-1.4-4-1.4-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1 1.7-.7 2.1-1.4.1-.2.3-.5.5-.7-2.7-.3-5.5-1.4-5.5-6.1 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.8-5.5 6.1.4.3.7.9.7 1.8v2.7c0 .4.2.8.8.7A12 12 0 0 0 12 .5Z" />
              </svg>
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/10 p-2 transition hover:scale-105 hover:text-white">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M6.94 8.5A1.56 1.56 0 1 0 6.94 5.4a1.56 1.56 0 0 0 0 3.1ZM5.5 9.42h2.88V18H5.5V9.42Zm4.93 0h2.76v1.16h.04c.38-.73 1.32-1.5 2.72-1.5 2.9 0 3.44 1.91 3.44 4.38V18h-2.88v-7.4c0-1.76-.03-4.03-2.46-4.03-2.46 0-2.84 1.92-2.84 3.9V18H10.43V9.42Z" />
              </svg>
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
