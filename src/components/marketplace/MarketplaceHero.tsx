import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function MarketplaceHero() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.15]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-[100svh] overflow-hidden bg-black pt-24 sm:pt-28"
    >
      <motion.div
        style={{ y: yBg, scale }}
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2000&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-zinc-950" />
        <div className="absolute -left-32 top-24 h-72 w-72 rounded-full bg-[#E60023]/25 blur-[120px]" />
        <div className="absolute bottom-10 right-0 h-80 w-80 rounded-full bg-[#4CAF50]/15 blur-[140px]" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 mx-auto flex max-w-7xl flex-col gap-10 px-4 pb-20 pt-10 sm:px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-8 lg:pb-28 lg:pt-6">
        <div className="max-w-2xl flex-1">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFC0CB]"
          >
            Marketplace C2C
            <span className="h-1 w-1 rounded-full bg-[#4CAF50]" />
            Seconde main premium
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-['Syne',sans-serif] text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl"
          >
            La nouvelle génération{' '}
            <span className="bg-gradient-to-r from-[#E60023] via-[#FF6F00] to-[#FFC0CB] bg-clip-text text-transparent">
              mode C2C
            </span>
            , pensée pour épater dès le premier scroll.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="mt-5 max-w-xl text-base text-white/70 sm:text-lg"
          >
            Sneakers, vêtements et accessoires vérifiés, sélectionnés par un moteur de recommandation
            exclusif. Une vitrine immersive, zéro friction visuelle, 100% démo front.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#catalogue"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-black shadow-[0_18px_60px_rgba(255,255,255,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_70px_rgba(255,255,255,0.35)]"
            >
              Parcourir les trouvailles
            </a>
            <a
              href="#algorithme"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/90 transition hover:border-[#FF6F00]/60 hover:text-white"
            >
              Voir l&apos;algorithme
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-10 grid max-w-lg grid-cols-3 gap-4 text-xs text-white/60 sm:text-sm"
          >
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4">
              <dt className="text-[0.65rem] font-semibold uppercase tracking-wide text-white/40">
                Articles actifs
              </dt>
              <dd className="mt-1 font-['Syne',sans-serif] text-xl font-bold text-white sm:text-2xl">
                48k+
              </dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4">
              <dt className="text-[0.65rem] font-semibold uppercase tracking-wide text-white/40">
                Taux de confiance
              </dt>
              <dd className="mt-1 font-['Syne',sans-serif] text-xl font-bold text-[#4CAF50] sm:text-2xl">
                4.9
              </dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4">
              <dt className="text-[0.65rem] font-semibold uppercase tracking-wide text-white/40">
                Latence reco
              </dt>
              <dd className="mt-1 font-['Syne',sans-serif] text-xl font-bold text-[#FF6F00] sm:text-2xl">
                120ms
              </dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex-1"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-[1px] shadow-[0_40px_120px_rgba(0,0,0,0.85)]"
            >
              <div className="rounded-[1.95rem] bg-zinc-950/90 p-4 sm:p-5">
                <div className="flex items-center justify-between text-xs text-white/50">
                  <span>Sélection du jour</span>
                  <span className="rounded-full bg-[#E60023]/15 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-[#FFC0CB]">
                    Démo visuelle
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src="https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?auto=format&fit=crop&w=700&q=80"
                      alt="Sneakers sur étagères"
                      className="h-40 w-full object-cover sm:h-48"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-2 left-2 text-xs font-semibold text-white">
                      Rotation sneakers
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="relative flex-1 overflow-hidden rounded-2xl">
                      <img
                        src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=700&q=80"
                        alt="Pull posé à plat"
                        className="h-[4.5rem] w-full object-cover sm:h-24"
                      />
                    </div>
                    <div className="flex flex-1 items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-[0.7rem] text-white/70">
                      <div>
                        <p className="text-[0.65rem] uppercase tracking-wide text-white/40">
                          Panier démo
                        </p>
                        <p className="text-sm font-semibold text-white">3 articles</p>
                      </div>
                      <span className="rounded-full bg-[#4CAF50]/20 px-2 py-1 text-[0.65rem] font-bold text-[#4CAF50]">
                        -18%
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#E60023]/20 via-[#FF6F00]/10 to-transparent px-3 py-2 text-xs text-white/80">
                  <span>Algorithme : priorité aux vendeurs vérifiés</span>
                  <span className="h-1.5 w-10 overflow-hidden rounded-full bg-white/10">
                    <motion.span
                      className="block h-full rounded-full bg-gradient-to-r from-[#E60023] to-[#FFC0CB]"
                      initial={{ width: '10%' }}
                      animate={{ width: ['20%', '90%', '40%'] }}
                      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              aria-hidden
              className="pointer-events-none absolute -right-6 -top-6 hidden h-24 w-24 rounded-full border border-dashed border-white/15 sm:block"
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 sm:block">
        <motion.div
          className="flex flex-col items-center gap-1 text-[0.65rem] uppercase tracking-[0.3em] text-white/40"
          animate={{ opacity: [0.4, 1, 0.4], y: [0, 6, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          Défilez
          <span className="h-8 w-px bg-gradient-to-b from-white/5 via-white/60 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
