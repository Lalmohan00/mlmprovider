import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/** 3D tilt card that follows the cursor. */
export default function TiltCard({ children, className = '', intensity = 12 }) {
  const ref = useRef(null)
  const [hover, setHover] = useState(false)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 200, damping: 18 })
  const sry = useSpring(ry, { stiffness: 200, damping: 18 })
  const glowX = useTransform(srx, [-intensity, intensity], ['0%', '100%'])
  const glowY = useTransform(sry, [-intensity, intensity], ['0%', '100%'])

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    ry.set(px * intensity)
    rx.set(-py * intensity)
  }
  const reset = () => {
    rx.set(0)
    ry.set(0)
    setHover(false)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={reset}
      style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}
      className={`relative ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
        style={{
          opacity: hover ? 0.25 : 0,
          background: useTransform(
            [glowX, glowY],
            ([gx, gy]) => `radial-gradient(400px circle at ${gx} ${gy}, rgba(0,245,255,0.35), transparent 60%)`,
          ),
        }}
      />
      <div style={{ transform: 'translateZ(40px)', transformStyle: 'preserve-3d' }}>{children}</div>
    </motion.div>
  )
}
