import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import { COMPANY, NAV_LINKS } from '../utils/data'
import { useScrolled } from '../hooks/useScrolled'
import MagneticButton from './MagneticButton'

export default function Navbar() {
  const scrolled = useScrolled(60)
  const [open, setOpen] = useState(false)

  const handleNav = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`fixed left-0 right-0 top-0 z-[9980] transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="container-x px-5 sm:px-8">
          <div
            className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 ${
              scrolled ? 'glass-strong shadow-glass' : 'bg-transparent'
            }`}
          >
            {/* Logo */}
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary font-display text-lg font-bold text-bg-deep shadow-glow">
                N
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-white">{COMPANY.name}</span>
            </button>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((l) => (
                <button
                  key={l.href}
                  onClick={() => handleNav(l.href)}
                  className="group relative px-3.5 py-2 text-sm text-white/70 transition-colors hover:text-white"
                >
                  {l.label}
                  <span className="absolute bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-gradient-to-r from-primary to-secondary transition-all duration-300 group-hover:w-5" />
                </button>
              ))}
            </nav>

            <div className="hidden lg:block">
              <MagneticButton>
                <button
                  onClick={() => handleNav('#contact')}
                  className="btn-primary text-sm"
                >
                  Get Started
                </button>
              </MagneticButton>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
              aria-label="Toggle menu"
            >
              {open ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9970] lg:hidden"
          >
            <div className="absolute inset-0 bg-bg-deep/80 backdrop-blur-xl" onClick={() => setOpen(false)} />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="absolute right-0 top-0 flex h-full w-[78%] max-w-sm flex-col gap-2 bg-bg-card/95 p-6 pt-24"
            >
              {NAV_LINKS.map((l, i) => (
                <motion.button
                  key={l.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={() => handleNav(l.href)}
                  className="border-b border-white/5 py-3 text-left text-lg text-white/80 hover:text-primary"
                >
                  {l.label}
                </motion.button>
              ))}
              <button onClick={() => handleNav('#contact')} className="btn-primary mt-6 w-full">
                Get Started
              </button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
