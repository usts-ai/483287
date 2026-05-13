import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const navLinks = [
  { label: 'Catalogue', href: '#catalogue' },
  { label: 'Algorithme', href: '#algorithme' },
  { label: 'Vendre', href: '#vendre' },
  { label: 'Communauté', href: '#communaute' },
];

export function MarketplaceHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-black/70 backdrop-blur-xl'
          : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2 font-['Syne',sans-serif] text-lg font-extrabold tracking-tight text-white sm:text-xl"
        >
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E60023] via-[#FF6F00] to-[#FFC0CB] text-sm font-black text-black shadow-[0_0_40px_rgba(230,0,35,0.45)] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
            SV
          </span>
          <span className="bg-gradient-to-r from-white via-[#FFC0CB] to-[#FF6F00] bg-clip-text text-transparent">
            SecondSouffle
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <div key={link.href} className="relative group">
              <a
                href={link.href}
                className="relative px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                <span className="relative z-10">{link.label}</span>
                <motion.span
                  layoutId={`underline-${link.href}`}
                  className="pointer-events-none absolute inset-x-2 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#E60023] to-[#FF6F00] transition-transform duration-300 group-hover:scale-x-100"
                />
              </a>
              <div className="pointer-events-none absolute left-1/2 top-full z-40 w-56 -translate-x-1/2 translate-y-2 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-3 group-hover:opacity-100">
                <div className="rounded-2xl border border-white/10 bg-zinc-950/95 p-3 text-xs text-white/70 shadow-2xl backdrop-blur-xl">
                  <p className="mb-2 font-semibold text-white">Aperçu rapide</p>
                  <p>
                    Navigation fluide vers la section {link.label.toLowerCase()}. Expérience visuelle
                    uniquement.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/90 transition hover:border-[#FF6F00]/60 hover:text-white"
          >
            Connexion
          </button>
          <button
            type="button"
            className="rounded-full bg-gradient-to-r from-[#E60023] to-[#FF6F00] px-5 py-2 text-sm font-bold text-white shadow-[0_12px_40px_rgba(230,0,35,0.35)] transition hover:brightness-110"
          >
            Explorer
          </button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-white lg:hidden"
          aria-label="Ouvrir le menu"
          onClick={() => setOpen(true)}
        >
          <span className="flex flex-col gap-1.5">
            <span className="h-0.5 w-5 rounded-full bg-white" />
            <span className="h-0.5 w-5 rounded-full bg-white/70" />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              className="absolute right-0 top-0 flex h-full w-[min(100%,20rem)] flex-col gap-6 border-l border-white/10 bg-zinc-950 p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <span className="font-['Syne',sans-serif] text-lg font-bold text-white">Menu</span>
                <button
                  type="button"
                  className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/80"
                  onClick={() => setOpen(false)}
                >
                  Fermer
                </button>
              </div>
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:border-[#FF6F00]/50"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-2">
                <button
                  type="button"
                  className="w-full rounded-full border border-white/15 py-2 text-sm font-semibold text-white"
                >
                  Connexion
                </button>
                <button
                  type="button"
                  className="w-full rounded-full bg-gradient-to-r from-[#E60023] to-[#FF6F00] py-2 text-sm font-bold text-white"
                >
                  Explorer
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
