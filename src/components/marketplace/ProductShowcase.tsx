import React from 'react';
import { motion } from 'framer-motion';
import { featuredProducts } from '../../data/mockMarketplace';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function ProductShowcase() {
  return (
    <section id="catalogue" className="relative scroll-mt-28 bg-zinc-950 py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FF6F00]">
              Sélection immersive
            </p>
            <h2 className="mt-2 font-['Syne',sans-serif] text-3xl font-extrabold text-white sm:text-4xl">
              Trouvailles en lumière
            </h2>
            <p className="mt-3 max-w-xl text-sm text-white/65 sm:text-base">
              Cartes produits avec micro-interactions, hover profond et tags dynamiques. Images
              Unsplash, contenu fictif.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Tous', 'Sneakers', 'Vêtements', 'Accessoires'].map((chip, idx) => (
              <button
                key={chip}
                type="button"
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  idx === 0
                    ? 'bg-white text-black shadow-[0_10px_40px_rgba(255,255,255,0.18)]'
                    : 'border border-white/10 bg-white/5 text-white/70 hover:border-[#E60023]/50 hover:text-white'
                }`}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          {featuredProducts.map((p) => (
            <motion.article
              key={p.id}
              variants={item}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900/80 to-black shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
            >
              <div className="relative h-56 overflow-hidden sm:h-60">
                <motion.img
                  src={p.imageUrl}
                  alt={p.title}
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-90 transition duration-500 group-hover:opacity-100" />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-full bg-black/60 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-[#FFC0CB] backdrop-blur-md">
                    {p.tag}
                  </span>
                  <span className="rounded-full bg-[#4CAF50]/20 px-2 py-1 text-[0.65rem] font-bold text-[#4CAF50] backdrop-blur-md">
                    Eco-score A
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-white sm:text-lg">{p.title}</h3>
                    <p className="text-xs text-white/55">{p.seller}</p>
                  </div>
                  <span className="rounded-2xl bg-white px-3 py-1 text-sm font-black text-black">
                    {p.priceLabel}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-white/5 px-4 py-3 text-xs text-white/55">
                <span>Livraison tracée (démo)</span>
                <span className="text-[#FF6F00]">Ajouter</span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
