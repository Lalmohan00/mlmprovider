import { PROCESS } from '../utils/data'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import AuroraBackground from '../components/AuroraBackground'

export default function Process() {
  return (
    <section id="process" className="section-pad relative overflow-hidden">
      <AuroraBackground />
      <div className="container-x relative px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">How We Work</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-5xl">
              From idea to <span className="text-gradient">launch & beyond</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-white/60">
              A proven 6-step process that delivers production-ready MLM software in weeks, not months.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-20">
          <div className="absolute left-0 right-0 top-0 hidden h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent lg:block" />
          <Stagger className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-6" stagger={0.1}>
            {PROCESS.map((p) => (
              <StaggerItem key={p.step}>
                <div className="group relative">
                  <div className="relative z-10 mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-bg-card font-display text-xl font-bold text-primary transition-all duration-300 group-hover:scale-110 group-hover:border-primary/40 group-hover:shadow-glow">
                    {p.step}
                  </div>
                  <h3 className="text-center font-display text-base font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-center text-xs leading-relaxed text-white/50">{p.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
