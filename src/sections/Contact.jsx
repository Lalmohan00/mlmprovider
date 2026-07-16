import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSend, FiPhone, FiMail, FiMapPin } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { COMPANY } from '../utils/data'
import Reveal from '../components/Reveal'
import AuroraBackground from '../components/AuroraBackground'
import MagneticButton from '../components/MagneticButton'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })

  const onSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', company: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  const field = (name, placeholder, type = 'text') => (
    <input
      name={name}
      type={type}
      required
      value={form[name]}
      onChange={(e) => setForm({ ...form, [name]: e.target.value })}
      placeholder={placeholder}
      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-primary/50"
    />
  )

  return (
    <section id="contact" className="section-pad relative overflow-hidden bg-bg-deep/40">
      <AuroraBackground />
      <div className="container-x relative px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">Get in touch</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-5xl">
              Let's build your <span className="text-gradient">MLM empire</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-white/60">
              Tell us about your plan and goals. We'll get back within 24 hours with a tailored roadmap.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          {/* Form */}
          <Reveal>
            <form onSubmit={onSubmit} className="glass-strong rounded-3xl p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                {field('name', 'Full name')}
                {field('email', 'Email address', 'email')}
              </div>
              <div className="mt-4">{field('company', 'Company / Plan type')}</div>
              <textarea
                name="message"
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your MLM plan and requirements..."
                rows={5}
                className="mt-4 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-primary/50"
              />
              <MagneticButton className="mt-6 w-full">
                <button type="submit" className="btn-primary w-full">
                  {sent ? 'Message Sent!' : 'Send Message'}
                  <FiSend />
                </button>
              </MagneticButton>
              {sent && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 text-center text-sm text-accent"
                >
                  Thanks! We'll reach out within 24 hours.
                </motion.p>
              )}
            </form>
          </Reveal>

          {/* Contact info + map */}
          <Reveal delay={0.15}>
            <div className="flex h-full flex-col gap-4">
              <div className="grid gap-3">
                <a href={`tel:${COMPANY.phone}`} className="group flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition-colors hover:border-primary/30">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
                    <FiPhone size={18} />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-white/40">Call us</div>
                    <div className="text-sm text-white">{COMPANY.phone}</div>
                  </div>
                </a>
                <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition-colors hover:border-[#25D366]/40">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                    <FaWhatsapp size={18} />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-white/40">WhatsApp</div>
                    <div className="text-sm text-white">Chat with us instantly</div>
                  </div>
                </a>
                <a href={`mailto:${COMPANY.email}`} className="group flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition-colors hover:border-primary/30">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary/15 text-secondary">
                    <FiMail size={18} />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-white/40">Email</div>
                    <div className="text-sm text-white">{COMPANY.email}</div>
                  </div>
                </a>
                <div className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent">
                    <FiMapPin size={18} />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-white/40">Office</div>
                    <div className="text-sm text-white">{COMPANY.address}</div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/5">
                <iframe
                  title="Office location"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-122.43%2C37.77%2C-122.39%2C37.80&layer=mapnik&marker=37.78%2C-122.41"
                  className="h-full min-h-[200px] w-full grayscale"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-bg-deep/30" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
