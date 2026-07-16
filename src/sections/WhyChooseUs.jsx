import { WHY_CHOOSE } from '../utils/data'
import { useCountUp } from '../hooks/useCountUp'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import AuroraBackground from '../components/AuroraBackground'

const COUNTERS = [
  { value: 99, suffix: '%', label: 'Client Satisfaction' },
  { value: 24, suffix: '×7', label: 'Support Available' },
  { value: 10, suffix: 'M+', label: 'Users Served' },
  { value: 100, suffix: '%', label: 'Custom Solutions' },
]

function Counter({ value, suffix, label }) {
  const [ref, val] = useCountUp(value, 1800)
  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-3xl font-bold text-gradient sm:text-4xl">
        {Math.round(val)}
        {suffix}
      </div>
      <div className="mt-1 text-xs uppercase tracking-wider text-white/40">{label}</div>
    </div>
  )
}

export default function WhyChooseUs() {
  return (
    <section id="why" className="section-pad relative overflow-hidden">
      <AuroraBackground />
      <div className="container-x relative px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">Why SENZENSE CORPORATION</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-5xl">
              The partner that <span className="text-gradient">never lets you down</span>
            </h2>
          </Reveal>
        </div>

        <Stagger className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {WHY_CHOOSE.map((w) => (
            <StaggerItem key={w.title}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/5 bg-white/[0.03] p-7 transition-all duration-300 hover:border-primary/20 hover:bg-white/[0.05]">
                <div className="mb-5 inline-grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary transition-transform group-hover:scale-110">
                  <w.icon size={24} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/50">{w.desc}</p>
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/5 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-0" />
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.2}>
          <div className="mt-16 grid grid-cols-2 gap-6 rounded-3xl border border-white/5 bg-white/[0.03] p-8 sm:grid-cols-4">
            {COUNTERS.map((c) => (
              <Counter key={c.label} {...c} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
