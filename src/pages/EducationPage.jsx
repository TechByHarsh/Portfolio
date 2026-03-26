import React from 'react'
import { motion } from 'framer-motion'

const education = [
  {
    degree: 'B.Tech — Computer Science',
    institution: 'Lovely Professional University',
    detail: 'CGPA: 7.45',
    year: '2023 – 2027',
    icon: '🎓',
  },
  {
    degree: 'Intermediate (PCM)',
    institution: 'Bridge Ford School',
    detail: 'Score: 90%',
    year: '2021 – 2023',
    icon: '📘',
  },
  {
    degree: 'Matriculation',
    institution: 'Bridge Ford School',
    detail: 'Score: 95%',
    year: '2020 – 2021',
    icon: '📗',
  },
]

export default function EducationPage() {
  return (
    <div className="flex flex-col h-full bg-paper px-7 py-7 overflow-hidden">

      <motion.p className="text-[10px] tracking-[0.25em] uppercase text-gold mb-1 font-medium"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        06 · Education
      </motion.p>

      <motion.h2 className="text-4xl font-extrabold text-heading mb-2 leading-tight tracking-tight"
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1 }}>
        Academic Journey
      </motion.h2>

      <motion.div className="w-10 h-[2px] bg-gold mb-8"
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ duration: 0.4, delay: 0.15 }} />

      <div className="flex flex-col gap-0 flex-1 relative">
        {/* Vertical line */}
        <motion.div className="absolute left-[19px] top-2 bottom-2 w-px bg-edge"
          initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ transformOrigin: 'top' }} />

        {education.map((item, i) => (
          <motion.div key={item.degree} className="flex gap-4 pb-8 last:pb-0"
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.25 + i * 0.15 }}>

            {/* Dot */}
            <div className="w-10 h-10 rounded-full bg-heading flex items-center justify-center text-base flex-shrink-0 z-10 shadow-md">
              {item.icon}
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center pt-1">
              <div className="flex items-center gap-3 flex-wrap mb-1">
                <h3 className="font-bold text-heading text-lg leading-tight">
                  {item.degree}
                </h3>
                <span className="text-[10px] px-2.5 py-1 rounded-full border border-edge text-sub tracking-widest bg-card font-bold">
                  {item.year}
                </span>
              </div>
              <p className="text-sm text-sub mb-1 font-medium">{item.institution}</p>
              <span className="text-xs font-bold text-gold tracking-wide">{item.detail}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div className="mt-auto border-t border-edge pt-4"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        <p className="text-[10px] text-sub italic text-center">
          "Education is the passport to the future."
        </p>
      </motion.div>
    </div>
  )
}
