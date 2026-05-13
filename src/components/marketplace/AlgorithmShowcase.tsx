import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { recommendationModes, recommendationScores } from '../../data/mockMarketplace';

export function AlgorithmShowcase() {
  const [mode, setMode] = useState<(typeof recommendationModes)[number]['id']>('style');

  const active = useMemo(
    () => recommendationModes.find((m) => m.id === mode) ?? recommendationModes[0],
    [mode],
  );

  return (
    <section
      id="algorithme"
      className="relative scroll-mt-28 border-t border-white/5 bg-black py-16 sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-[#007BFF]/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#4CAF50]">
              Moteur exclusif
            </p>
            <h2 className="mt-2 font-['Syne',sans-serif] text-3xl font-extrabold text-white sm:text-4xl">
              Recommandations qui s&apos;adaptent en direct
            </h2>
            <p className="mt-4 max-w-xl text-sm text-white/65 sm:text-base">
              Visualisation fictive des signaux pris en compte : style, taille, budget, marques
              suivies. Les barres réagissent au mode sélectionné pour un effet dashboard premium.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {recommendationModes.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    mode === m.id
                      ? 'bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white shadow-[0_12px_40px_rgba(230,0,35,0.35)]'
                      : 'border border-white/10 bg-white/5 text-white/70 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {m.title}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="mt-6 rounded-3xl border border-white/10 bg-zinc-950/80 p-5 text-sm text-white/70 backdrop-blur-xl"
              >
                <p className="text-base font-semibold text-white">{active.title}</p>
                <p className="mt-2 leading-relaxed">{active.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div
            layout
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-6 shadow-[0_30px_120px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center justify-between text-xs text-white/50">
              <span>Tableau de scores (démo)</span>
              <span className="rounded-full bg-white/5 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-[#FFC0CB]">
                Temps réel simulé
              </span>
            </div>

            <div className="mt-6 space-y-5">
              {recommendationScores.map((row, idx) => (
                <div key={row.label} className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span>{row.label}</span>
                    <span className="font-mono text-[#40E0D0]">
                      {mode === 'style'
                        ? row.value
                        : mode === 'size'
                          ? (row.value + idx * 3) % 100
                          : (row.value + idx * 7 + 5) % 100}
                      %
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0]"
                      initial={{ width: 0 }}
                      whileInView={{
                        width: `${
                          mode === 'style'
                            ? row.value
                            : mode === 'size'
                              ? (row.value + idx * 3) % 100
                              : (row.value + idx * 7 + 5) % 100
                        }%`,
                      }}
                      viewport={{ once: false }}
                      transition={{ type: 'spring', stiffness: 120, damping: 18, delay: idx * 0.05 }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-3">
                <p className="text-[0.65rem] uppercase tracking-wide text-white/40">Messages</p>
                <p className="mt-1 text-lg font-bold text-white">12</p>
                <p className="text-[0.65rem] text-[#4CAF50]">+3 cette semaine</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-3">
                <p className="text-[0.65rem] uppercase tracking-wide text-white/40">Commandes</p>
                <p className="mt-1 text-lg font-bold text-white">5</p>
                  <p className="text-[0.65rem] text-[#FF6F00]">Suivi fictif</p>
              </div>
            </div>

            <motion.div
              className="pointer-events-none absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-[#E60023]/20 blur-3xl"
              animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.1, 1] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
