import React from 'react'
import { motion } from 'framer-motion'

export default function CoverPage() {
  return (
    <div className="relative flex flex-col items-center justify-start h-full bg-paper overflow-hidden select-none">

      {/* ── Top zone ── */}
      <div className="flex flex-col items-center justify-center flex-1 px-8 pt-12 pb-0 w-full z-10">

        <motion.p
          className="text-[10px] tracking-[0.28em] uppercase text-gold mb-8 font-medium"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          Portfolio · 2026
        </motion.p>

        <motion.div
          className="w-12 h-[2px] bg-gold mb-8"
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }} />

        <motion.h1
          className="text-6xl font-extrabold text-heading leading-tight text-center tracking-tight"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}>
          Kumar<br />Harsh
        </motion.h1>

        <motion.p
          className="mt-6 text-xl tracking-[0.25em] uppercase text-sub font-semibold"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}>
          Full Stack Developer
        </motion.p>

        <motion.div
          className="flex gap-2 mt-6"
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}>
          {['React', 'Java', 'Node.js'].map((tag) => (
            <span key={tag}
              className="px-3 py-1 border border-edge text-[10px] text-sub tracking-wider uppercase rounded-full bg-card">
              {tag}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ── Bottom warm curved section ── */}
      <motion.div
        className="relative w-full"
        initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}>

        <svg viewBox="0 0 420 60" xmlns="http://www.w3.org/2000/svg"
          className="w-full block" style={{ marginBottom: -2 }}>
          <path d="M0,60 Q210,0 420,60 L420,60 L0,60 Z" fill="#3E2C23" />
        </svg>

        <div className="bg-heading w-full px-8 py-8 flex flex-col items-center gap-3">
          <p className="text-[10px] tracking-[0.3em] uppercase text-gold">Open to work</p>
          <div className="w-8 h-px bg-gold opacity-50" />
          <p className="text-paper text-xs text-center leading-relaxed max-w-[200px]">
            Building elegant digital experiences, one page at a time.
          </p>
        </div>
      </motion.div>
    </div>
  )
}
