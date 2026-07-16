import { SERVICES } from '../utils/data'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import TiltCard from '../components/TiltCard'
import AuroraBackground from '../components/AuroraBackground'

export default function Services() {
  return (
    <section id="services" className="section-pad relative overflow-hidden">
      <AuroraBackground />
      <div className="container-x relative px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">What We Build</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-5xl">
              Complete MLM Software <span className="text-gradient">Solutions</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-white/60">
              18+ specialized modules covering every MLM plan, payment system and growth tool your
              network needs — all engineered to scale.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
          {SERVICES.map((s) => (
            <StaggerItem key={s.title}>
              <TiltCard className="group h-full" intensity={8}>
                <div className="gradient-border h-full rounded-2xl p-6 transition-all duration-300 hover:shadow-glow">
                  <div className="mb-5 inline-grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary transition-all duration-300 group-hover:scale-110 group-hover:text-primary-soft">
                    <s.icon size={24} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/50">{s.desc}</p>
                  <div className="mt-5 flex items-center gap-1.5 text-xs font-medium text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Learn more
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
