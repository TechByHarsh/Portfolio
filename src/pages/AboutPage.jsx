import React from 'react'
import { motion } from 'framer-motion'
import '../styles/ResumeButtons.css'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay },
})

export default function AboutPage() {
  return (
    <div className="flex flex-col h-full bg-paper px-8 py-8 overflow-hidden">

      <motion.p className="text-[10px] tracking-[0.25em] uppercase text-gold mb-5 font-medium" {...fadeUp(0)}>
        01 · About
      </motion.p>

      <div className="flex gap-5 flex-1 min-h-0">

        {/* Left */}
        <motion.div className="flex flex-col items-center gap-3 w-[38%]"
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}>

          <div className="w-full aspect-[3/4] bg-card rounded-lg flex items-center justify-center text-5xl border border-edge shadow-sm">
            👤
          </div>

          {/* Dark stat badge */}
          <div className="w-full bg-heading text-paper rounded-lg px-4 py-3 text-center">
            <p className="text-3xl font-bold">2+</p>
            <p className="text-[11px] tracking-widest uppercase text-gold mt-0.5">Internship Experience</p>
          </div>

          <div className="w-full bg-card rounded-lg px-4 py-3 text-center border border-edge">
            <p className="text-3xl font-bold text-heading">10+</p>
            <p className="text-[11px] tracking-widest uppercase text-sub mt-0.5">Projects build</p>
          </div>
        </motion.div>

        {/* Right */}
        <div className="flex flex-col justify-start flex-1 min-w-0">
          <motion.h2
            className="text-4xl font-extrabold text-heading leading-tight mb-4 tracking-tight"
            {...fadeUp(0.25)}>
            Kumar<br />Harsh
          </motion.h2>

          <motion.div className="w-10 h-[2px] bg-gold mb-6" {...fadeUp(0.3)} />

          <motion.p className="text-ink text-base leading-[1.8] mb-4" {...fadeUp(0.4)}>
            Hi! I'm a passionate full-stack developer who loves building clean, scalable
            digital products. I specialise in React, Java, and Node.js.
          </motion.p>

          <motion.p className="text-sub text-[15px] leading-[1.8] mb-6" {...fadeUp(0.5)}>
            When I'm not coding, I explore new tech, contribute to open source, and work
            on personal side projects.
          </motion.p>

          <motion.div className="resume-buttons-container" {...fadeUp(0.6)}>
            <a href="/Harshresume.pdf" target="_blank" rel="noopener noreferrer" className="resume-btn">
              View CV
            </a>
            <a href="/Harshresume.pdf" download="Harshresume.pdf" className="resume-btn">
              Download CV
            </a>
          </motion.div>

          <motion.div className="flex flex-wrap gap-1.5 mt-auto" {...fadeUp(0.7)}>
            {['React', 'Java', 'Node.js', 'Tailwind'].map((s) => (
              <span key={s}
                className="px-2.5 py-1 bg-card text-sub text-[10px] tracking-wide rounded border border-edge shadow-sm">
                {s}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
