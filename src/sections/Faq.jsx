import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlus } from 'react-icons/fi'
import { FAQS } from '../utils/data'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import AuroraBackground from '../components/AuroraBackground'

function FaqItem({ q, a, isOpen, onToggle }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/5 bg-white/[0.03]">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-display text-base font-medium text-white">{q}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"
        >
          <FiPlus size={18} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <p className="px-6 pb-5 text-sm leading-relaxed text-white/60">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="section-pad relative overflow-hidden">
      <AuroraBackground />
      <div className="container-x relative px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">FAQ</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-5xl">
              Questions, <span className="text-gradient">answered</span>
            </h2>
          </Reveal>
        </div>

        <Stagger className="mx-auto mt-14 max-w-3xl space-y-3" stagger={0.05}>
          {FAQS.map((f, i) => (
            <StaggerItem key={i}>
              <FaqItem {...f} isOpen={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
