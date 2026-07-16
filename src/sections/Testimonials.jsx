import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { FaQuoteLeft } from 'react-icons/fa'
import { TESTIMONIALS } from '../utils/data'
import Reveal from '../components/Reveal'
import AuroraBackground from '../components/AuroraBackground'
import TiltCard from '../components/TiltCard'
import 'swiper/css'
import 'swiper/css/pagination'

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad relative overflow-hidden">
      <AuroraBackground />
      <div className="container-x relative px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">Client Stories</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-5xl">
              Loved by <span className="text-gradient">MLM leaders</span>
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16">
            <Swiper
              modules={[Autoplay, Pagination]}
              slidesPerView={1}
              spaceBetween={24}
              loop
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
              className="!pb-14"
            >
              {TESTIMONIALS.map((t, i) => (
                <SwiperSlide key={i}>
                  <TiltCard className="h-full" intensity={6}>
                    <div className="gradient-border flex h-full flex-col rounded-2xl p-7">
                      <FaQuoteLeft className="text-primary/40" size={28} />
                      <p className="mt-5 flex-1 text-sm leading-relaxed text-white/70">{t.text}</p>
                      <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5">
                        <img src={t.img} alt={t.name} loading="lazy" className="h-11 w-11 rounded-full object-cover ring-2 ring-primary/30" />
                        <div>
                          <div className="text-sm font-semibold text-white">{t.name}</div>
                          <div className="text-xs text-white/40">{t.role}</div>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
