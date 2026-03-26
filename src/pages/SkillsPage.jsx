import React from 'react'
import { motion } from 'framer-motion'

const skillGroups = [
  { title: 'Languages',  icon: '{ }', items: ['JavaScript', 'Java', 'Python', 'C', 'C++', 'tailwind CSS'] },
  { title: 'Frameworks', icon: '⚡',   items: ['React', 'Node.js', 'Express',] },
  { title: 'Databases',  icon: '🗄',   items: ['MongoDB', 'MySQL', 'Firebase'] },
  { title: 'Tools',      icon: '🔧',   items: ['Git', 'VS Code', 'WordPress'] },
]

const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.12 + 0.2 },
  }),
}

export default function SkillsPage() {
  return (
    <div className="flex flex-col h-full bg-paper px-8 py-8 overflow-hidden">

      <motion.p className="text-[10px] tracking-[0.25em] uppercase text-gold mb-1 font-medium"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        02 · Skills
      </motion.p>

      <motion.h2 className="text-4xl font-extrabold text-heading mb-2 tracking-tight"
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1 }}>
        Tech Stack
      </motion.h2>

      <motion.div className="w-10 h-[2px] bg-gold mb-6"
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ duration: 0.4, delay: 0.15 }} />

      <div className="grid grid-cols-2 gap-3 flex-1">
        {skillGroups.map((group, i) => (
          <motion.div key={group.title}
            className="bg-card rounded-xl p-4 flex flex-col gap-2 border border-edge shadow-sm hover:border-gold transition-colors duration-200"
            variants={cardVariants} initial="initial" animate="animate" custom={i}>

            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg leading-none">{group.icon}</span>
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold">
                {group.title}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              {group.items.map((skill) => (
                <div key={skill} className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
                  <span className="text-sm text-ink font-semibold">{skill}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p className="text-[10px] text-sub text-center pt-4 tracking-widest uppercase italic"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
        Always learning · Always building
      </motion.p>
    </div>
  )
}
