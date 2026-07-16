import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import { PORTFOLIO, PORTFOLIO_FILTERS } from '../utils/data'
import Reveal from '../components/Reveal'
import AuroraBackground from '../components/AuroraBackground'

export default function Portfolio() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)

  const items = filter === 'All' ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === filter)

  return (
    <section id="portfolio" className="section-pad relative overflow-hidden bg-bg-deep/40">
      <AuroraBackground />
      <div className="container-x relative px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">Our Work</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-5xl">
              Networks we've <span className="text-gradient">built & scaled</span>
            </h2>
          </Reveal>
        </div>

        {/* Filters */}
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {PORTFOLIO_FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-2 text-sm transition-all duration-300 ${
                  filter === f
                    ? 'bg-gradient-to-r from-primary to-secondary text-bg-deep'
                    : 'border border-white/10 bg-white/5 text-white/60 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid */}
        <motion.div layout className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {items.map((p) => (
              <motion.button
                layout
                key={p.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={() => setActive(p)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/5"
              >
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-deep via-bg-deep/30 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
                <div className="absolute bottom-0 left-0 p-5 text-left">
                  <span className="text-xs uppercase tracking-wider text-primary">{p.category}</span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">{p.title}</h3>
                </div>
                <div className="absolute inset-0 rounded-2xl border border-primary/0 transition-colors duration-300 group-hover:border-primary/30" />
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Popup */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[9995] grid place-items-center bg-bg-deep/90 p-6 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl overflow-hidden rounded-2xl border border-white/10"
            >
              <button
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full glass-strong text-white"
              >
                <FiX size={20} />
              </button>
              <img src={active.img} alt={active.title} className="h-72 w-full object-cover sm:h-96" />
              <div className="p-6">
                <span className="text-xs uppercase tracking-wider text-primary">{active.category}</span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">{active.title}</h3>
                <p className="mt-3 text-sm text-white/60">
                  A full-stack MLM platform delivered by SENZENSE CORPORATION — featuring live genealogy, e-wallet,
                  auto-payouts and a white-labeled distributor app.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
