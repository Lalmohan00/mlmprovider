import { motion } from 'framer-motion'

/** Animated aurora blobs + grid + noise overlay used as a section backdrop. */
export default function AuroraBackground({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-grid-glow bg-grid opacity-[0.15]" />
      <motion.div
        className="absolute -left-40 top-0 h-[40rem] w-[40rem] rounded-full bg-secondary/20 blur-[120px]"
        animate={{ x: [0, 60, -20, 0], y: [0, 40, -10, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-40 top-40 h-[36rem] w-[36rem] rounded-full bg-primary/20 blur-[120px]"
        animate={{ x: [0, -50, 30, 0], y: [0, 30, -40, 0], scale: [1, 0.9, 1.1, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 h-[30rem] w-[30rem] rounded-full bg-accent/15 blur-[120px]"
        animate={{ x: [0, 40, -30, 0], y: [0, -30, 20, 0], scale: [1, 1.15, 0.9, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 noise" />
    </div>
  )
}
