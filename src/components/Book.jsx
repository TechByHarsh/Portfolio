import React, { useRef, useState, useEffect, useCallback } from 'react'
import HTMLFlipBook from 'react-pageflip'
import { motion, AnimatePresence } from 'framer-motion'

import CoverPage          from '../pages/CoverPage'
import AboutPage          from '../pages/AboutPage'
import SkillsPage         from '../pages/SkillsPage'
import ProjectsPage       from '../pages/ProjectsPage'
import CertificationsPage from '../pages/CertificationsPage'
import ExperiencePage     from '../pages/ExperiencePage'
import EducationPage      from '../pages/EducationPage'
import ContactPage        from '../pages/ContactPage'

// ── Page labels ──────────────────────────────────────────────────
const PAGE_LABELS = [
  'Cover', 'About', 'Skills', 'Projects',
  'Certifications', 'Experience', 'Education', 'Contact',
]
const TOTAL_PAGES = PAGE_LABELS.length

// ── Shared page wrapper ──────────────────────────────────────────
const Page = React.forwardRef(({ children, label }, ref) => (
  <div ref={ref} className="book-page">
    <div className="book-page__edge-right" />
    <div className="book-page__edge-left"  />
    <span className="book-page__label">{label}</span>
    <div className="page-content h-full w-full">{children}</div>
  </div>
))
Page.displayName = 'Page'

// ── Book ─────────────────────────────────────────────────────────
export default function Book() {
  const bookRef      = useRef()
  const wrapperRef   = useRef()
  const [currentPage, setCurrentPage] = useState(0)
  const [isFlipping,  setIsFlipping]  = useState(false)
  const flipLock = useRef(false)

  // ── Responsive dimensions ────────────────────────────────────
  // Open book = two pages side by side → WIDTH per page = half viewport
  // Cover (showCover=true) = single page = WIDTH wide naturally
  const vw = window.innerWidth
  const vh = window.innerHeight
  const WIDTH  = Math.floor(vw * 0.48)   // each page ~48% vw; two together ≈ 96vw
  const HEIGHT = Math.floor(vh * 0.88)   // 88% viewport height, leaving room for nav

  // ── Flip helpers ─────────────────────────────────────────────
  const flipNext = useCallback(() => {
    if (flipLock.current || currentPage >= TOTAL_PAGES - 1) return
    flipLock.current = true
    setIsFlipping(true)
    bookRef.current?.pageFlip().flipNext()
    setTimeout(() => { flipLock.current = false; setIsFlipping(false) }, 900)
  }, [currentPage])

  const flipPrev = useCallback(() => {
    if (flipLock.current || currentPage <= 0) return
    flipLock.current = true
    setIsFlipping(true)
    bookRef.current?.pageFlip().flipPrev()
    setTimeout(() => { flipLock.current = false; setIsFlipping(false) }, 900)
  }, [currentPage])

  // ── Scroll → flip ────────────────────────────────────────────
  useEffect(() => {
    const handleWheel = (e) => {
      const content = e.target.closest('.page-content')
      if (content) {
        const isAtTop    = content.scrollTop <= 0
        const isAtBottom = Math.abs(content.scrollHeight - content.clientHeight - content.scrollTop) < 2

        // If we are scrolling down and NOT at the bottom, or scrolling up and NOT at the top,
        // we let the internal scroll happen.
        if (e.deltaY > 0 && !isAtBottom) return
        if (e.deltaY < 0 && !isAtTop)    return
      }

      // Otherwise, prevent default scroll and flip page
      e.preventDefault()
      if (e.deltaY > 0) flipNext()
      else               flipPrev()
    }
    const el = wrapperRef.current
    if (el) el.addEventListener('wheel', handleWheel, { passive: false })
    return () => { if (el) el.removeEventListener('wheel', handleWheel) }
  }, [flipNext, flipPrev])

  // ── Keyboard → flip ──────────────────────────────────────────
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') flipNext()
      if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   flipPrev()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [flipNext, flipPrev])

  const handleFlip = (e) => setCurrentPage(e.data)

  return (
    <div ref={wrapperRef} className="select-none outline-none" tabIndex={-1}>
      <motion.div
        className="book-scene flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.90, y: 20 }}
        animate={{ opacity: 1, scale: 1,    y: 40 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* ── Book + spine wrapper ── */}
        <div className="relative" style={{ width: WIDTH * 2, height: HEIGHT }}>

          {/* Spine */}
          <div className="book-spine" style={{ height: HEIGHT }} />

          {/* Flipbook */}
          <motion.div
            animate={{
              // Filter transition removed for cleaner aesthetic
              filter: 'none',
            }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <HTMLFlipBook
              ref={bookRef}
              width={WIDTH}
              height={HEIGHT}
              size="fixed"
              minWidth={WIDTH}
              maxWidth={WIDTH}
              minHeight={HEIGHT}
              maxHeight={HEIGHT}
              showCover={true}
              mobileScrollSupport={false}
              flippingTime={820}
              maxShadowOpacity={0.92}
              drawShadow={true}
              usePortrait={false}
              startPage={0}
              onFlip={handleFlip}
              onChangeState={(e) => setIsFlipping(e.data === 'flipping')}
              style={{ margin: '0 auto' }}
              className="book-flipbook"
            >
              <Page label="Cover">          <CoverPage />          </Page>
              <Page label="About">          <AboutPage />          </Page>
              <Page label="Skills">         <SkillsPage />         </Page>
              <Page label="Projects">       <ProjectsPage />       </Page>
              <Page label="Certifications"> <CertificationsPage /> </Page>
              <Page label="Experience">     <ExperiencePage />     </Page>
              <Page label="Education">      <EducationPage />      </Page>
              <Page label="Contact">        <ContactPage />        </Page>
            </HTMLFlipBook>
          </motion.div>
        </div>

        {/* ── Page label + hint ── */}
        <div className="flex flex-col items-center mt-4 gap-2">
          <AnimatePresence mode="wait">
            <motion.span
              key={currentPage}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="text-[13px] tracking-[0.3em] uppercase font-bold"
              style={{ color: 'rgba(107,79,58,0.55)' }}
            >
              {PAGE_LABELS[currentPage]}
              <span style={{ color: 'rgba(107,79,58,0.35)', margin: '0 8px' }}>·</span>
              {currentPage + 1} / {TOTAL_PAGES}
            </motion.span>
          </AnimatePresence>

          {/* Dot nav */}
          <div className="flex gap-2">
            {PAGE_LABELS.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setIsFlipping(true)
                  bookRef.current?.pageFlip().flip(i)
                  setTimeout(() => setIsFlipping(false), 900)
                }}
                aria-label={`Go to ${PAGE_LABELS[i]}`}
                style={{
                  transition: 'all 0.3s ease',
                  borderRadius: '999px',
                  background: i === currentPage
                    ? 'rgba(107,79,58,0.80)'
                    : 'rgba(107,79,58,0.20)',
                  width:  i === currentPage ? '20px' : '6px',
                  height: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                }}
              />
            ))}
          </div>

          {/* Scroll hint — visible only on first page */}
          <AnimatePresence>
            {currentPage === 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                style={{
                  color: 'rgba(107,79,58,0.40)',
                  fontSize: '11px',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  marginTop: '4px',
                }}
              >
                scroll or use ← → to flip
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}
