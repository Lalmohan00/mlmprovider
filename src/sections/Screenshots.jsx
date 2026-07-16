import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, EffectCoverflow } from 'swiper/modules'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiSmartphone, FiMonitor } from 'react-icons/fi'
import Reveal from '../components/Reveal'
import AuroraBackground from '../components/AuroraBackground'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'

const SHOTS = [
  { title: 'Admin Dashboard', type: 'laptop', img: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg' },
  { title: 'Genealogy Tree', type: 'phone', img: 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg' },
  { title: 'E-Wallet', type: 'phone', img: 'https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg' },
  { title: 'Analytics', type: 'laptop', img: 'https://images.pexels.com/photos/7681091/pexels-photo-7681091.jpeg' },
  { title: 'Distributor App', type: 'phone', img: 'https://images.pexels.com/photos/4226219/pexels-photo-4226219.jpeg' },
  { title: 'Payout Console', type: 'laptop', img: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg' },
]

function PhoneMockup({ src, title, onOpen }) {
  return (
    <button onClick={onOpen} className="group relative mx-auto block">
      <div className="relative h-[420px] w-[210px] rounded-[2.5rem] border-[10px] border-bg-card bg-bg-card p-1 shadow-glass">
        <div className="absolute left-1/2 top-0 z-10 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-bg-card" />
        <div className="h-full w-full overflow-hidden rounded-[2rem] bg-bg-deep">
          <img src={src} alt={title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
      </div>
      <div className="mt-4 text-center text-sm text-white/60">{title}</div>
    </button>
  )
}

function LaptopMockup({ src, title, onOpen }) {
  return (
    <button onClick={onOpen} className="group relative mx-auto block w-full max-w-md">
      <div className="relative rounded-xl border-[6px] border-bg-card bg-bg-card p-1 shadow-glass">
        <div className="aspect-video overflow-hidden rounded-lg bg-bg-deep">
          <img src={src} alt={title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
      </div>
      <div className="mx-auto h-3 w-32 rounded-b-xl bg-bg-card" />
      <div className="mt-4 text-center text-sm text-white/60">{title}</div>
    </button>
  )
}

export default function Screenshots() {
  const [active, setActive] = useState(null)

  return (
    <section id="screenshots" className="section-pad relative overflow-hidden bg-bg-deep/40">
      <AuroraBackground />
      <div className="container-x relative px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">Product Preview</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-5xl">
              See it in <span className="text-gradient">action</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-white/60">
              A glimpse of the admin panel, distributor app, e-wallet and analytics — across mobile and desktop.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16">
            <Swiper
              modules={[Autoplay, Pagination, EffectCoverflow]}
              effect="coverflow"
              grabCursor
              centeredSlides
              slidesPerView={1.2}
              spaceBetween={24}
              loop
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              coverflowEffect={{ rotate: 0, stretch: 0, depth: 120, modifier: 2, slideShadows: false }}
              breakpoints={{ 640: { slidesPerView: 2.2 }, 1024: { slidesPerView: 3 } }}
              className="!pb-14"
            >
              {SHOTS.map((s, i) => (
                <SwiperSlide key={i}>
                  {s.type === 'phone' ? (
                    <PhoneMockup {...s} onOpen={() => setActive(s)} />
                  ) : (
                    <LaptopMockup {...s} onOpen={() => setActive(s)} />
                  )}
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </Reveal>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[9995] grid place-items-center bg-bg-deep/90 p-6 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl"
            >
              <button
                onClick={() => setActive(null)}
                className="absolute -right-4 -top-4 z-10 grid h-10 w-10 place-items-center rounded-full glass-strong text-white"
              >
                <FiX size={20} />
              </button>
              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-bg-card p-2">
                {active.type === 'phone' ? <FiSmartphone className="text-primary" /> : <FiMonitor className="text-primary" />}
                <span className="text-sm text-white/70">{active.title}</span>
              </div>
              <img src={active.img} alt={active.title} className="mt-3 max-h-[70vh] w-full rounded-2xl object-cover" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
