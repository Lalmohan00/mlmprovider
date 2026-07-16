import { motion, AnimatePresence } from 'framer-motion'

/** Full-screen loading screen with animated logo and progress. */
export default function Loader({ done }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-bg-deep"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <div className="relative mb-8">
            <motion.div
              className="h-20 w-20 rounded-2xl border-2 border-primary/40"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-gradient font-display"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              N
            </motion.div>
          </div>
          <div className="h-0.5 w-48 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-secondary"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-white/40">Loading Experience</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
