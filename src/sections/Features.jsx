import { motion } from 'framer-motion'
import { FEATURES } from '../utils/data'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import AuroraBackground from '../components/AuroraBackground'

export default function Features() {
  return (
    <section id="features" className="section-pad relative overflow-hidden bg-bg-deep/40">
      <AuroraBackground />
      <div className="container-x relative px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">Platform Capabilities</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-5xl">
              Everything you need to <span className="text-gradient">run & grow</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-white/60">
              A unified platform with live genealogy, e-wallets, auto-payouts and real-time
              analytics — built for distributors and admins alike.
            </p>
          </Reveal>
        </div>

        {/* Interactive timeline of features */}
        <div className="relative mt-20">
          <div className="absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-primary/30 to-transparent lg:block" />
          <Stagger className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
            {FEATURES.map((f, i) => (
              <StaggerItem key={f.title}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="group relative rounded-2xl border border-white/5 bg-white/[0.03] p-6 backdrop-blur-sm transition-colors hover:border-primary/20"
                >
                  <div className="relative z-10 mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary/15 to-secondary/15 text-primary transition-transform duration-300 group-hover:scale-110">
                    <f.icon size={26} />
                    <span className="absolute inset-0 -z-10 rounded-2xl bg-primary/20 opacity-0 blur-xl transition-opacity group-hover:opacity-100" />
                  </div>
                  <h3 className="text-center font-display text-base font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 text-center text-sm text-white/50">{f.desc}</p>
                  <span className="absolute right-4 top-4 font-mono text-xs text-white/10">
                    0{i + 1}
                  </span>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
