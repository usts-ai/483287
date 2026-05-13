import React from 'react';
import { motion } from 'framer-motion';

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com', abbr: 'IG' },
  { label: 'TikTok', href: 'https://www.tiktok.com', abbr: 'TK' },
  { label: 'YouTube', href: 'https://www.youtube.com', abbr: 'YT' },
];

export function MarketplaceFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black pb-10 pt-14 sm:pb-12 sm:pt-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#E60023]/10 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2 font-['Syne',sans-serif] text-xl font-extrabold text-white">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E60023] via-[#FF6F00] to-[#FFC0CB] text-sm font-black text-black">
                SV
              </span>
              SecondSouffle
            </div>
            <p className="mt-4 max-w-md text-sm text-white/60">
              Marketplace C2C fictive : vêtements, sneakers et accessoires de seconde main avec
              recommandations simulées. Aucun paiement réel.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="group relative flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-xs font-black tracking-tight text-white/85"
                  whileHover={{ y: -4, rotate: -3 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <span className="transition duration-300 group-hover:text-[#FF6F00]">{s.abbr}</span>
                  <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/10 px-2 py-0.5 text-[0.6rem] text-white/70 opacity-0 transition group-hover:opacity-100">
                    {s.label}
                  </span>
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Explorer</p>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {[
                'Catalogue',
                'Vendeurs vérifiés',
                'Programme fidélité (démo)',
                "Centre d'aide",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#top"
                    className="group inline-flex items-center gap-2 transition hover:text-white"
                  >
                    <span className="h-px w-4 origin-left scale-x-0 bg-gradient-to-r from-[#E60023] to-[#FF6F00] transition group-hover:scale-x-100" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Légal</p>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {[
                'Mentions légales',
                'Politique de confidentialité',
                'CGU / CGV (fictif)',
                'Cookies',
              ].map((link) => (
                <li key={link}>
                  <a href="#top" className="group relative inline-block transition hover:text-white">
                    <span>{link}</span>
                    <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#FFC0CB] transition duration-300 group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 rounded-[1.75rem] border border-white/10 bg-gradient-to-r from-zinc-950 via-black to-zinc-950 p-[1px]"
        >
          <div className="flex flex-col gap-4 rounded-[1.7rem] bg-black/70 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="text-sm font-semibold text-white">Newsletter immersive (visuelle)</p>
              <p className="text-xs text-white/50">
                Aucun envoi réel : champ purement décoratif pour la démo.
              </p>
            </div>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
              <input
                type="email"
                readOnly
                placeholder="vous@exemple.com"
                className="w-full rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 outline-none ring-0 placeholder:text-white/35 sm:w-64"
              />
              <button
                type="button"
                className="rounded-full bg-gradient-to-r from-[#E60023] to-[#FF6F00] px-6 py-2 text-sm font-bold text-white shadow-[0_12px_40px_rgba(230,0,35,0.35)] transition hover:brightness-110"
              >
                S&apos;inscrire
              </button>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/5 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SecondSouffle — prototype front sans backend.</p>
          <p className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#4CAF50]/15 px-2 py-0.5 text-[0.65rem] font-semibold text-[#4CAF50]">
              Stripe / Firebase (non connectés)
            </span>
            <span>FR · EUR</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
