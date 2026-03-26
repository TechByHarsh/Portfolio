import React from 'react'
import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
})

const expPoints = [
  'Built responsive frontend using React, Tailwind CSS & JavaScript',
  'Improved UI/UX design and site navigation',
  'Optimized performance & mobile responsiveness',
]

const orbosisPoints = [
  'Delivered full-stack web solutions using MongoDB, Express.js, React.js & Node.js',
  'Developed & maintained WordPress sites with responsive, cross-browser layouts',
  'Elevated UI/UX quality across client projects through component-level redesigns',
  'Gained end-to-end production experience from dev to deployment',
]

const achievements = [
  { icon: '⭐', text: '4★ Python Badge on HackerRank' },
  { icon: '🧩', text: 'Solved 200+ problems on LeetCode' },
  { icon: '🚀', text: 'Participated in coding hackathons' },
]

export default function ExperiencePage() {
  return (
    <div className="flex flex-col h-full bg-paper px-7 py-7 overflow-hidden">

      <motion.p className="text-[10px] tracking-[0.25em] uppercase text-gold mb-1 font-medium" {...fadeUp(0)}>
        05 · Experience & Achievements
      </motion.p>

      <motion.h2 className="text-4xl font-extrabold text-heading mb-2 leading-tight tracking-tight"
        {...fadeUp(0.1)}>
        Background
      </motion.h2>
      <motion.div className="w-10 h-[2px] bg-gold mb-6" {...fadeUp(0.15)} />

      <div className="flex gap-4 flex-1 min-h-0">

        {/* Left — Experience Timeline */}
        <motion.div className="flex flex-col w-[57%] overflow-y-auto pr-1"
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}>

          <p className="text-[9px] tracking-[0.2em] uppercase text-gold font-semibold mb-3">Experience</p>

          <div className="relative flex flex-col gap-0">
            {/* Timeline vertical line */}
            <motion.div
              className="absolute left-[15px] top-4 bottom-4 w-px bg-edge"
              initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ transformOrigin: 'top' }}
            />

            {/* ── Entry 1: Rolick Icecream ── */}
            <motion.div className="flex gap-3 pb-5"
              initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}>
              {/* Dot */}
              <div className="w-[30px] h-[30px] rounded-full bg-heading flex items-center justify-center flex-shrink-0 z-10 shadow-sm text-[13px]">
                💼
              </div>
              {/* Card */}
              <div className="flex-1">
                <div className="bg-heading text-paper rounded-xl p-4 mb-3">
                  <p className="text-[10px] tracking-widest uppercase text-gold mb-1 font-bold">Web Developer Intern</p>
                  <h3 className="font-bold text-lg leading-tight">
                    Rolick Icecream
                  </h3>
                  <p className="text-paper/60 text-[10px]">Pvt. Ltd.</p>
                </div>
                <ul className="flex flex-col gap-2">
                  {expPoints.map((point, i) => (
                    <motion.li key={i}
                      className="flex items-start gap-2 text-[12px] text-ink leading-relaxed"
                      initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.08 }}>
                      <span className="text-gold font-bold mt-0.5 flex-shrink-0">→</span>{point}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* ── Entry 2: Orbosis Global ── */}
            <motion.div className="flex gap-3"
              initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}>
              {/* Dot */}
              <div className="w-[30px] h-[30px] rounded-full bg-gold flex items-center justify-center flex-shrink-0 z-10 shadow-sm text-[13px]">
                🌐
              </div>
              {/* Card */}
              <div className="flex-1">
                <div className="bg-card border border-gold/40 rounded-xl p-4 mb-3">
                  <p className="text-[10px] tracking-widest uppercase text-gold mb-1 font-bold">Web Development Intern</p>
                  <h3 className="font-bold text-lg leading-tight text-heading">
                    Orbosis Global
                  </h3>
                  <p className="text-sub text-[10px]">Vanillakart · Emvity Brushflicks Creative Hub Pvt. Ltd.</p>
                  <p className="text-sub/60 text-[9px] mt-1 tracking-wider">Sep 2025 – Nov 2025 · 2 Months</p>
                </div>
                <ul className="flex flex-col gap-2">
                  {orbosisPoints.map((point, i) => (
                    <motion.li key={i}
                      className="flex items-start gap-2 text-[12px] text-ink leading-relaxed"
                      initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + i * 0.08 }}>
                      <span className="text-gold font-bold mt-0.5 flex-shrink-0">→</span>{point}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div className="w-px bg-edge self-stretch"
          initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }} />

        {/* Right — Achievements */}
        <motion.div className="flex flex-col flex-1 min-w-0"
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}>

          <p className="text-[9px] tracking-[0.2em] uppercase text-gold font-semibold mb-3">Achievements</p>

          <div className="flex flex-col gap-3">
            {achievements.map((a, i) => (
              <motion.div key={i}
                className="flex items-start gap-3 bg-card rounded-xl p-4 border border-edge shadow-sm"
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.12 }}>
                <span className="text-2xl flex-shrink-0 leading-none">{a.icon}</span>
                <p className="text-[13px] text-ink font-medium leading-relaxed">{a.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-auto pt-4">
            <div className="border border-gold rounded-full px-3 py-1 text-center">
              <p className="text-[9px] tracking-widest uppercase text-gold font-semibold">Team Collaborator</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

