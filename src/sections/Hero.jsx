import { motion } from 'framer-motion'
import { FiArrowRight, FiPlay } from 'react-icons/fi'
import { lazy, Suspense } from 'react'
import { STATS } from '../utils/data'
import { useCountUp } from '../hooks/useCountUp'
import MagneticButton from '../components/MagneticButton'
import AuroraBackground from '../components/AuroraBackground'

const Hero3D = lazy(() => import('../components/Hero3D'))

function StatItem({ value, suffix, label }) {
  const [ref, val] = useCountUp(value, 2000)
  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-3xl font-bold text-gradient sm:text-4xl">
        {Math.round(val)}
        {suffix}
      </div>
      <div className="mt-1 text-xs uppercase tracking-wider text-white/40 sm:text-sm">{label}</div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center justify-center overflow-hidden pt-24">
      <AuroraBackground />
      <div className="absolute inset-0 opacity-50">
        <Suspense fallback={null}>
          <Hero3D />
        </Suspense>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg-deep" />

      <div className="container-x relative z-10 px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-6 inline-flex"
        >
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            Next-Generation MLM Software
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto max-w-5xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          Empowering MLM Businesses With{' '}
          <span className="text-gradient">Next Generation Software</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mx-auto mt-7 max-w-2xl text-base text-white/60 sm:text-lg"
        >
          Build, scale & automate your MLM business with powerful software solutions —
          from Binary to Crypto, Forex to Hybrid, all in one platform.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <MagneticButton>
            <a href="#contact" className="btn-primary group">
              Get Started
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
          </MagneticButton>
          <MagneticButton>
            <a href="#screenshots" className="btn-ghost group">
              <FiPlay className="text-primary" />
              View Demo
            </a>
          </MagneticButton>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mx-auto mt-20 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4"
        >
          {STATS.map((s) => (
            <StatItem key={s.label} {...s} />
          ))}
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 justify-center rounded-full border border-white/20 p-1">
          <motion.div
            className="h-2 w-1 rounded-full bg-primary"
            animate={{ y: [0, 14, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}
