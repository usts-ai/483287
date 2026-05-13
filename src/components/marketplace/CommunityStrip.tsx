import React from 'react';
import { motion } from 'framer-motion';

export function CommunityStrip() {
  return (
    <section
      id="communaute"
      className="scroll-mt-28 bg-gradient-to-b from-black via-zinc-950 to-black py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#E60023]/15 via-black to-[#4CAF50]/15 p-[1px] shadow-[0_30px_120px_rgba(0,0,0,0.85)]">
          <div className="relative rounded-[1.95rem] bg-zinc-950/90 px-5 py-8 sm:px-10 sm:py-10">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                  Communauté et confiance
                </p>
                <h2 className="mt-2 font-['Syne',sans-serif] text-2xl font-extrabold text-white sm:text-3xl">
                  Des vendeurs vérifiés, une communauté qui pulse
                </h2>
                <p className="mt-3 text-sm text-white/65 sm:text-base">
                  Badges, modération et signalements sont évoqués ici pour rassurer, sans logique
                  réelle. Parfait pour un pitch investisseur.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="rounded-full bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 ring-1 ring-white/10">
                    Vérifications KYC (démo)
                  </span>
                  <span className="rounded-full bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 ring-1 ring-white/10">
                    Labels authenticité
                  </span>
                  <span className="rounded-full bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 ring-1 ring-white/10">
                    Programmes de parrainage
                  </span>
                </div>
              </div>
              <div className="relative">
                <motion.div
                  className="grid grid-cols-3 gap-3"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: '-40px' }}
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.1 } },
                  }}
                >
                  {[
                    {
                      label: 'Vendeurs actifs',
                      value: '18k',
                      alt: 'Portrait en studio',
                      src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80',
                    },
                    {
                      label: 'Articles vérifiés / semaine',
                      value: '9k',
                      alt: 'Mannequin en robe rouge',
                      src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=500&q=80',
                    },
                    {
                      label: 'Événements live shopping',
                      value: '42',
                      alt: 'Paysage créateur pour ambiance communautaire',
                      src: 'https://images.unsplash.com/photo-1469334031218-cc38254843ea?auto=format&fit=crop&w=500&q=80',
                    },
                  ].map((card) => (
                    <motion.div
                      key={card.label}
                      variants={{
                        hidden: { opacity: 0, y: 16 },
                        show: { opacity: 1, y: 0 },
                      }}
                      whileHover={{ y: -6 }}
                      className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/50"
                    >
                      <img
                        src={card.src}
                        alt={card.alt}
                        className="h-28 w-full object-cover sm:h-32"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                      <div className="absolute bottom-2 left-2 right-2 text-[0.65rem] text-white/70">
                        <p className="text-[0.6rem] uppercase tracking-wide text-white/45">
                          {card.label}
                        </p>
                        <p className="font-['Syne',sans-serif] text-lg font-extrabold text-white">
                          {card.value}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
