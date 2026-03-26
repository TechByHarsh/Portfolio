import React from 'react'
import { motion } from 'framer-motion'

const certs = [
  { 
    title: 'Cloud Computing', 
    issuer: 'NPTEL', 
    icon: '☁️', 
    bg: '#F8F5F0', 
    link: 'https://drive.google.com/file/d/1wX7Ei-SYUzY9SQYfVkrqKvEo45Dt11_r/view' 
  },
  { 
    title: 'Full Stack Dev (React & Node)', 
    issuer: 'LPU', 
    icon: '⚡', 
    bg: '#FFFFFF', 
    link: 'https://drive.google.com/file/d/1J6NFPYWfZoLvxAiWbKrR8Bf1fFpksXt9/view' 
  },
  { 
    title: 'AI & Generative Tools', 
    issuer: 'Infosys', 
    icon: '🤖', 
    bg: '#F8F5F0', 
    link: 'https://drive.google.com/file/d/1eT26nfrkDUDwOneYrAirbi5YLw_aqkGq/view' 
  },
  { 
    title: 'AI Essentials', 
    issuer: 'Infosys', 
    icon: '🧠', 
    bg: '#FFFFFF', 
    link: 'https://drive.google.com/file/d/13z3Y092ky3ClGKQsTYgZeLLWI6AUNbBw/view' 
  },
]

const cardVariants = {
  initial: { opacity: 0, y: 20, scale: 0.97 },
  animate: (i) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.5, delay: i * 0.12 + 0.2 },
  }),
}

export default function CertificationsPage() {
  return (
    <div className="flex flex-col h-full bg-paper px-7 py-7 overflow-hidden">

      <motion.p className="text-[10px] tracking-[0.25em] uppercase text-gold mb-1 font-medium"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        04 · Certifications
      </motion.p>

      <motion.h2 className="text-4xl font-extrabold text-heading mb-2 leading-tight tracking-tight"
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1 }}>
        Credentials
      </motion.h2>

      <motion.div className="w-10 h-[2px] bg-gold mb-6"
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ duration: 0.4, delay: 0.15 }} />

      <div className="grid grid-cols-2 gap-3 flex-1">
        {certs.map((cert, i) => (
          <motion.a 
            key={cert.title}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col rounded-xl border border-edge overflow-hidden shadow-sm cursor-pointer group"
            style={{ backgroundColor: cert.bg, textDecoration: 'none' }}
            variants={cardVariants} initial="initial" animate="animate" custom={i}
            whileHover={{ scale: 1.04, borderColor: '#C8A97E' }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}>

            <div className="flex items-center justify-center h-20 text-3xl" style={{ backgroundColor: cert.bg }}>
              <span className="transition-transform duration-500 group-hover:scale-110">{cert.icon}</span>
            </div>

            <div className="p-4 flex flex-col gap-1 border-t border-edge">
              <p className="text-sm font-bold text-heading leading-tight">{cert.title}</p>
              <p className="text-[11px] text-gold tracking-widest font-semibold uppercase">{cert.issuer}</p>
            </div>
          </motion.a>
        ))}
      </div>

      <motion.p className="text-[10px] text-sub italic text-center pt-4 tracking-widest"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
        Continuously learning · Constantly growing
      </motion.p>
    </div>
  )
}
