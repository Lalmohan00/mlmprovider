import { motion } from 'framer-motion'
import { FaTwitter, FaLinkedinIn, FaGithub, FaInstagram } from 'react-icons/fa'
import { FiArrowRight, FiPhone, FiMail, FiMapPin } from 'react-icons/fi'
import { COMPANY, NAV_LINKS, SERVICES } from '../utils/data'
import Reveal from './Reveal'

export default function Footer() {
  const year = new Date().getFullYear()
  const socials = [
    { icon: FaTwitter, href: COMPANY.social.twitter, label: 'Twitter' },
    { icon: FaLinkedinIn, href: COMPANY.social.linkedin, label: 'LinkedIn' },
    { icon: FaGithub, href: COMPANY.social.github, label: 'GitHub' },
    { icon: FaInstagram, href: COMPANY.social.instagram, label: 'Instagram' },
  ]

  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-bg-deep">
      <div className="absolute inset-0 bg-radial-fade opacity-60" />
      <div className="container-x relative px-5 py-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <Reveal>
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary font-display text-xl font-bold text-bg-deep shadow-glow">
                N
              </span>
              <span className="font-display text-xl font-semibold text-white">{COMPANY.name}</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/50">
              {COMPANY.tagline}. We build, scale and automate MLM businesses with powerful, secure
              and infinitely scalable software solutions.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4 }}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/60 transition-colors hover:border-primary/40 hover:text-primary"
                  aria-label={s.label}
                >
                  <s.icon size={16} />
                </motion.a>
              ))}
            </div>
          </Reveal>

          {/* Quick links */}
          <Reveal delay={0.1}>
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white/80">Company</h4>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.slice(0, 6).map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="group inline-flex items-center gap-1 text-white/50 hover:text-primary">
                    <span className="h-px w-0 bg-primary transition-all duration-300 group-hover:w-3" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Services */}
          <Reveal delay={0.2}>
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white/80">Services</h4>
            <ul className="space-y-3 text-sm">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.title}>
                  <a href="#services" className="group inline-flex items-center gap-1 text-white/50 hover:text-primary">
                    <span className="h-px w-0 bg-primary transition-all duration-300 group-hover:w-3" />
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Contact + newsletter */}
          <Reveal delay={0.3}>
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white/80">Get in touch</h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li className="flex items-start gap-2.5">
                <FiMapPin className="mt-0.5 shrink-0 text-primary" /> {COMPANY.address}
              </li>
              <li className="flex items-center gap-2.5">
                <FiPhone className="shrink-0 text-primary" />
                <a href={`tel:${COMPANY.phone}`} className="hover:text-primary">{COMPANY.phone}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <FiMail className="shrink-0 text-primary" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-primary">{COMPANY.email}</a>
              </li>
            </ul>
            <form className="mt-5" onSubmit={(e) => e.preventDefault()}>
              <div className="flex overflow-hidden rounded-full border border-white/10 bg-white/5">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full bg-transparent px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none"
                />
                <button className="grid w-12 place-items-center bg-gradient-to-r from-primary to-secondary text-bg-deep" aria-label="Subscribe">
                  <FiArrowRight />
                </button>
              </div>
            </form>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-white/40 sm:flex-row">
          <p>© {year} {COMPANY.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
            <a href="#" className="hover:text-primary">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
