import React from 'react'
import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay },
})

const featured = {
  title: 'Global Mind – Study Abroad Platform',
  tech: ['React.js', 'Tailwind CSS', 'AI Integration'],
  highlights: [
    'AI assistant for personalized student guidance',
    'Search with fees, scholarships & eligibility data',
    'Explored global universities with structured info',
  ],
  emoji: '🌍',
}

const small = {
  title: 'E-Challan System',
  tech: ['React.js', 'Node.js', 'MongoDB', 'Firebase', 'Tailwind CSS'],
  highlights: ['Digital challan generation', 'Real-time payment tracking', 'Secure violation records'],
  emoji: '🚦',
}

export default function ProjectsPage() {
  return (
    <div className="flex flex-col h-full bg-paper px-7 py-7 overflow-hidden">

      <motion.p className="text-[10px] tracking-[0.25em] uppercase text-gold mb-1 font-medium" {...fadeUp(0)}>
        03 · Projects
      </motion.p>

      <motion.h2 className="text-4xl font-extrabold text-heading mb-2 leading-tight tracking-tight"
        {...fadeUp(0.1)}>
        Selected Work
      </motion.h2>
      <motion.div className="w-10 h-[2px] bg-gold mb-6" {...fadeUp(0.15)} />

      {/* Scrollable cards column */}
      <motion.div
        className="flex flex-col flex-1 min-h-0 overflow-y-auto pr-1 gap-4"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.18 }}
      >

      {/* Featured card */}
      <motion.div
        className="rounded-xl border border-edge shadow-sm group cursor-pointer"
        style={{ transition: 'box-shadow 0.3s ease, border-color 0.3s ease' }}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.2 }}
        whileHover={{ y: -3, boxShadow: '0 8px 24px rgba(0,0,0,0.10)' }}
        onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--color-gold)'}
        onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--color-edge)'}
      >

        <div className="overflow-hidden rounded-t-xl bg-edge h-28 flex items-center justify-center">
          <span className="text-5xl transition-transform duration-500 group-hover:scale-125">{featured.emoji}</span>
        </div>

        <div className="p-5 pb-6 bg-card border-t border-edge">
          <div className="flex items-start justify-between gap-3 mb-3">
            <h3 className="font-bold text-heading text-xl leading-tight">
              {featured.title}
            </h3>
            <span className="text-[10px] bg-heading text-paper px-2.5 py-1 rounded-full uppercase tracking-widest flex-shrink-0 font-bold">
              Featured
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {featured.tech.map((t) => (
              <span key={t} className="px-3 py-1 bg-paper text-sub text-[11px] tracking-wide rounded border border-edge font-semibold">
                {t}
              </span>
            ))}
          </div>

          <ul className="flex flex-col gap-2 mb-4">
            {featured.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-[13px] text-ink leading-relaxed">
                <span className="text-gold mt-1 flex-shrink-0 font-bold text-[14px]">→</span>{h}
              </li>
            ))}
          </ul>

          <a
            href="https://global-mind-website.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-[9px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full border border-gold text-gold"
            style={{ transition: 'background 0.25s ease, color 0.25s ease' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-gold)'; e.currentTarget.style.color = 'var(--color-paper)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-gold)' }}
          >
            View Project ↗
          </a>
        </div>
      </motion.div>

      {/* E-Challan card — same layout as featured */}
      <motion.div
        className="rounded-xl border border-edge shadow-sm group cursor-pointer"
        style={{ transition: 'box-shadow 0.3s ease, border-color 0.3s ease' }}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.35 }}
        whileHover={{ y: -3, boxShadow: '0 8px 24px rgba(0,0,0,0.10)' }}
        onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--color-gold)'}
        onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--color-edge)'}
      >

        <div className="overflow-hidden rounded-t-xl bg-edge h-28 flex items-center justify-center">
          <span className="text-5xl transition-transform duration-500 group-hover:scale-125">{small.emoji}</span>
        </div>

        <div className="p-5 pb-6 bg-card border-t border-edge">
          <div className="flex items-start justify-between gap-3 mb-3">
            <h3 className="font-bold text-heading text-xl leading-tight">
              {small.title}
            </h3>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {small.tech.map((t) => (
              <span key={t} className="px-3 py-1 bg-paper text-sub text-[11px] tracking-wide rounded border border-edge font-semibold">
                {t}
              </span>
            ))}
          </div>

          <ul className="flex flex-col gap-2 mb-4">
            {small.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-[13px] text-ink leading-relaxed">
                <span className="text-gold mt-1 flex-shrink-0 font-bold text-[14px]">→</span>{h}
              </li>
            ))}
          </ul>

          <a
            href="https://e-challan-system-1.onrender.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-[9px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full border border-gold text-gold"
            style={{ transition: 'background 0.25s ease, color 0.25s ease' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-gold)'; e.currentTarget.style.color = 'var(--color-paper)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-gold)' }}
          >
            View Project ↗
          </a>
        </div>
      </motion.div>

      </motion.div>{/* end scrollable wrapper */}
    </div>
  )
}
