import React from 'react';
import { motion } from 'framer-motion';
import { categories } from '../../data/mockMarketplace';

export function CategoryMarquee() {
  const doubled = [...categories, ...categories];

  return (
    <section
      id="categories"
      className="border-y border-white/5 bg-gradient-to-r from-black via-zinc-950 to-black py-6"
    >
      <div className="relative overflow-hidden">
        <motion.div
          className="flex w-max gap-10 px-4"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
        >
          {doubled.map((c, i) => (
            <div
              key={`${c.label}-${i}`}
              className="flex items-center gap-3 whitespace-nowrap text-sm font-semibold text-white/80"
            >
              <span className="h-2 w-2 rounded-full bg-gradient-to-br from-[#E60023] to-[#FF6F00]" />
              <span>{c.label}</span>
              <span className="text-xs font-normal text-white/40">{c.count} annonces</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
