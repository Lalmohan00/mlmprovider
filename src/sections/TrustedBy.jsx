import { TRUSTED_LOGOS } from '../utils/data'
import Reveal from '../components/Reveal'

export default function TrustedBy() {
  const row = [...TRUSTED_LOGOS, ...TRUSTED_LOGOS]
  return (
    <section className="relative border-y border-white/5 bg-bg-deep/50 py-14">
      <Reveal>
        <p className="mb-8 text-center text-xs uppercase tracking-[0.3em] text-white/30">
          Trusted by 100+ companies worldwide
        </p>
      </Reveal>
      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-16">
          {row.map((name, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 text-2xl font-semibold text-white/30 transition-colors hover:text-white/60"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/10">
                <span className="h-2 w-2 rounded-full bg-gradient-to-br from-primary to-secondary" />
              </span>
              <span className="font-display whitespace-nowrap">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
