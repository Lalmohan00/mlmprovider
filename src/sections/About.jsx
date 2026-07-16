import { motion } from 'framer-motion'
import { FiCheck } from 'react-icons/fi'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import AuroraBackground from '../components/AuroraBackground'

const TIMELINE = [
  { year: '2014', title: 'Founded', desc: 'Started as a 3-person team building custom MLM engines for local clients.' },
  { year: '2017', title: '50 Projects', desc: 'Crossed 50 delivered projects across 4 countries with a 12-person team.' },
  { year: '2020', title: 'Cloud Platform', desc: 'Launched our cloud-native SaaS platform supporting 1M+ distributors.' },
  { year: '2023', title: 'Crypto & Forex', desc: 'Added on-chain crypto and forex-linked compensation engines.' },
  { year: '2026', title: '500+ Projects', desc: 'Now a global team of 60+ serving clients in 30+ countries.' },
]

const HIGHLIGHTS = [
  'Complete MLM business software ecosystem',
  '18+ compensation plan engines',
  'Bank-grade security & compliance',
  'Lifetime technical support',
]

export default function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <AuroraBackground />
      <div className="container-x relative px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left copy */}
          <div>
            <Reveal>
              <span className="eyebrow">About SENZENSE CORPORATION</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
                We engineer the software that <span className="text-gradient">powers MLM empires</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-white/60">
                For over a decade, SENZENSE CORPORATION has been the technology partner behind the world's most
                ambitious MLM networks. From Binary to Hybrid, Crypto to Forex, we build complete
                software ecosystems that handle millions of distributors, billions in payouts and
                every compensation rule you can imagine — with zero downtime.
              </p>
            </Reveal>
            <Stagger className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {HIGHLIGHTS.map((h) => (
                <StaggerItem key={h}>
                  <div className="flex items-center gap-3 text-sm text-white/70">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                      <FiCheck size={14} />
                    </span>
                    {h}
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          {/* Right timeline */}
          <div className="relative">
            <div className="absolute left-[7px] top-2 h-full w-px bg-gradient-to-b from-primary via-secondary to-transparent" />
            <Stagger stagger={0.15} className="space-y-8">
              {TIMELINE.map((t) => (
                <StaggerItem key={t.year}>
                  <div className="relative pl-10">
                    <span className="absolute left-0 top-1 grid h-4 w-4 place-items-center rounded-full bg-bg-deep ring-2 ring-primary">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    </span>
                    <div className="font-display text-sm font-semibold text-primary">{t.year}</div>
                    <div className="mt-1 text-lg font-semibold text-white">{t.title}</div>
                    <p className="mt-1 text-sm text-white/50">{t.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  )
}
