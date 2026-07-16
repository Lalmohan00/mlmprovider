import { motion } from 'framer-motion'
import { FiCheck, FiArrowRight } from 'react-icons/fi'
import { PRICING } from '../utils/data'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import AuroraBackground from '../components/AuroraBackground'
import MagneticButton from '../components/MagneticButton'

export default function Pricing() {
  return (
    <section id="pricing" className="section-pad relative overflow-hidden bg-bg-deep/40">
      <AuroraBackground />
      <div className="container-x relative px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">Pricing</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-5xl">
              Simple, <span className="text-gradient">scalable pricing</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-white/60">
              Start small, scale fast. Every plan includes lifetime technical support.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3" stagger={0.1}>
          {PRICING.map((p) => (
            <StaggerItem key={p.name}>
              <motion.div
                whileHover={{ y: -8 }}
                className={`relative h-full rounded-3xl p-8 ${
                  p.popular
                    ? 'gradient-border shadow-glow-secondary'
                    : 'border border-white/5 bg-white/[0.03]'
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-1 text-xs font-semibold text-bg-deep">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-xl font-semibold text-white">{p.name}</h3>
                <p className="mt-2 text-sm text-white/50">{p.tagline}</p>
                <div className="mt-6 flex items-end gap-1">
                  {typeof p.price === 'number' ? (
                    <>
                      <span className="font-display text-4xl font-bold text-white">${p.price}</span>
                      <span className="mb-1 text-sm text-white/40">{p.period}</span>
                    </>
                  ) : (
                    <span className="font-display text-4xl font-bold text-gradient">{p.price}</span>
                  )}
                </div>

                <ul className="mt-7 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/60">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                        <FiCheck size={12} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <MagneticButton className="w-full">
                    <a
                      href="#contact"
                      className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all ${
                        p.popular
                          ? 'btn-primary'
                          : 'border border-white/10 bg-white/5 text-white hover:border-primary/40'
                      }`}
                    >
                      {p.cta}
                      <FiArrowRight />
                    </a>
                  </MagneticButton>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
