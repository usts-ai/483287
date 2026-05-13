import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    title: 'Inscription et profil',
    text: 'Identité vérifiée, préférences de style et tailles enregistrées pour personnaliser le fil.',
    tone: 'from-[#E60023]/30 to-transparent',
  },
  {
    title: 'Mise en vente guidée',
    text: 'Photos, description, prix : parcours linéaire avec prévisualisation type studio.',
    tone: 'from-[#FF6F00]/25 to-transparent',
  },
  {
    title: 'Recherche et reco',
    text: 'Filtres avancés et suggestions dynamiques pour découvrir des pièces alignées sur vous.',
    tone: 'from-[#4CAF50]/25 to-transparent',
  },
];

export function SellAndFlow() {
  return (
    <section id="vendre" className="scroll-mt-28 bg-zinc-950 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FFC0CB]">
              Parcours vendeur / acheteur
            </p>
            <h2 className="mt-2 font-['Syne',sans-serif] text-3xl font-extrabold text-white sm:text-4xl">
              De la photo à la transaction, sans friction visuelle
            </h2>
            <p className="mt-4 text-sm text-white/65 sm:text-base">
              Blocs statiques pour illustrer le MVP : messagerie, panier et notifications sont
              suggérées par des pastilles animées.
            </p>

            <div className="mt-8 space-y-4">
              {steps.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-5"
                >
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${s.tone}`}
                  />
                  <div className="relative flex gap-4">
                    <div className="mt-1 flex h-9 w-9 flex-none items-center justify-center rounded-2xl bg-white text-sm font-black text-black">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white sm:text-lg">{s.title}</h3>
                      <p className="mt-1 text-sm text-white/65">{s.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-zinc-900 to-black p-1 shadow-[0_30px_120px_rgba(0,0,0,0.75)]"
          >
            <div className="rounded-[1.9rem] bg-zinc-950/90 p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-white/45">
                    Messagerie (démo)
                  </p>
                  <p className="text-lg font-bold text-white">Discussion avec Lyra</p>
                </div>
                <span className="rounded-full bg-[#4CAF50]/15 px-3 py-1 text-[0.65rem] font-semibold text-[#4CAF50]">
                  En ligne
                </span>
              </div>
              <div className="mt-5 space-y-3 text-sm">
                <div className="max-w-[85%] rounded-2xl rounded-bl-md border border-white/10 bg-white/5 px-3 py-2 text-white/80">
                  Bonjour ! Les sneakers sont portées deux fois, semelles nickel.
                </div>
                <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-gradient-to-r from-[#E60023] to-[#FF6F00] px-3 py-2 font-medium text-white">
                  Super, tu peux envoyer des photos de la boite ?
                </div>
                <div className="max-w-[78%] rounded-2xl rounded-bl-md border border-white/10 bg-white/5 px-3 py-2 text-white/80">
                  Oui, je t&apos;envoie un carrousel dans la minute (démo).
                </div>
              </div>
              <div className="mt-6 flex items-center gap-2 rounded-2xl border border-dashed border-white/15 bg-black/40 px-3 py-2 text-xs text-white/45">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF6F00]" />
                Saisie message désactivée (prototype visuel)
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-black/50 p-3">
                  <p className="text-[0.65rem] uppercase tracking-wide text-white/40">Panier</p>
                  <p className="mt-1 text-xl font-black text-white">186 €</p>
                  <p className="text-[0.65rem] text-white/45">Frais protégés (fictif)</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/50 p-3">
                  <p className="text-[0.65rem] uppercase tracking-wide text-white/40">
                    Notifications
                  </p>
                  <p className="mt-1 text-xl font-black text-[#FFC0CB]">3</p>
                  <p className="text-[0.65rem] text-white/45">Commandes / messages</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
