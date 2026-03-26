import React from 'react'
import { motion } from 'framer-motion'

const contacts = [
  { icon: '✉️', label: 'Email',    value: 'kh173669@gmail.com',         href: 'mailto:kh173669@gmail.com' },
  { icon: '📞', label: 'Phone',    value: '+91 8882599398',             href: 'tel:+918882599398' },
  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/harsh6644', href: 'https://www.linkedin.com/in/harsh6644/' },
  { icon: '🐙', label: 'GitHub',   value: 'github.com/TechByHarsh',      href: 'https://github.com/TechByHarsh' },
]

const cardVariants = {
  initial: { opacity: 0, y: 18 },
  animate: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.12 + 0.3 },
  }),
}

export default function ContactPage() {
  return (
    <div className="flex flex-col h-full bg-paper px-7 py-7 overflow-hidden">

      <motion.p className="text-[10px] tracking-[0.25em] uppercase text-gold mb-1 font-medium"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        07 · Contact
      </motion.p>

      <motion.h2 className="text-4xl font-extrabold text-heading mb-2 leading-tight tracking-tight"
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1 }}>
        Let's Connect
      </motion.h2>

      <motion.div className="w-10 h-[2px] bg-gold mb-4"
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ duration: 0.4, delay: 0.15 }} />

      <motion.p className="text-[15px] text-sub leading-relaxed mb-6"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
        I'm open to new opportunities, collaborations, and conversations.
        Feel free to reach out anytime!
      </motion.p>

      <div className="flex flex-col gap-3 flex-1">
        {contacts.map((c, i) => (
          <motion.a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-4 p-4 rounded-xl border border-edge bg-card shadow-sm
                       hover:bg-heading hover:border-heading group transition-all duration-250"
            variants={cardVariants} initial="initial" animate="animate" custom={i}
            whileHover={{ scale: 1.02 }}>

            <div className="w-10 h-10 rounded-full bg-paper group-hover:bg-paper/20 flex items-center justify-center text-xl flex-shrink-0 border border-edge group-hover:border-paper/20 transition-colors duration-250 shadow-sm">
              {c.icon}
            </div>

            <div className="min-w-0">
              <p className="text-[10px] tracking-[0.2em] uppercase text-gold group-hover:text-gilded font-bold transition-colors duration-250">
                {c.label}
              </p>
              <p className="text-[14px] font-semibold text-heading group-hover:text-paper truncate transition-colors duration-250">
                {c.value}
              </p>
            </div>

            <span className="ml-auto text-sub group-hover:text-gold text-sm transition-colors duration-250">→</span>
          </motion.a>
        ))}
      </div>

      <motion.div className="mt-4 pt-4 border-t border-edge text-center"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
        <p className="text-[9px] text-sub italic tracking-widest">
          · Kumar Harsh ·
        </p>
      </motion.div>
    </div>
  )
}
