'use client';

import { motion } from 'framer-motion';

interface HeroStyleData {
  name: string;
  description: string;
  icon: string;
}

export default function LandingClient({ hero, index }: { hero: HeroStyleData; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="p-4 rounded-2xl border border-white/8 bg-white/3 hover:border-violet-500/30 hover:bg-violet-500/5 transition-colors duration-300 cursor-pointer group"
    >
      <div className="text-2xl mb-3">{hero.icon}</div>
      <h3 className="font-bold text-white text-sm mb-1.5">{hero.name}</h3>
      <p className="text-white/40 text-xs leading-relaxed">{hero.description}</p>
    </motion.div>
  );
}
