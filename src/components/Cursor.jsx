import { useEffect, useState } from 'react'

/** Custom cursor with a glowing dot + trailing ring. Hidden on touch devices. */
export default function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [ring, setRing] = useState({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)
  const [down, setDown] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    let raf = 0
    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      const t = e.target
      const interactive = t.closest('a,button,[data-cursor="hover"],input,textarea,select')
      setHovering(!!interactive)
    }
    const onDown = () => setDown(true)
    const onUp = () => setDown(false)

    let rx = -100
    let ry = -100
    const loop = () => {
      rx += (pos.x - rx) * 0.18
      ry += (pos.y - ry) * 0.18
      setRing({ x: rx, y: ry })
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [pos.x, pos.y])

  return (
    <>
      <div
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden lg:block"
        style={{
          transform: `translate(${pos.x - 4}px, ${pos.y - 4}px)`,
          transition: 'width .2s, height .2s',
        }}
      >
        <div
          className={`rounded-full bg-primary transition-all duration-200 ${
            down ? 'h-2 w-2' : 'h-2.5 w-2.5'
          }`}
          style={{ boxShadow: '0 0 12px #00f5ff, 0 0 24px #00f5ff' }}
        />
      </div>
      <div
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden lg:block"
        style={{ transform: `translate(${ring.x - 18}px, ${ring.y - 18}px)` }}
      >
        <div
          className={`rounded-full border transition-all duration-200 ${
            hovering
              ? 'h-12 w-12 -translate-x-3 -translate-y-3 border-primary/60'
              : 'h-9 w-9 border-white/30'
          } ${down ? 'scale-90' : ''}`}
        />
      </div>
    </>
  )
}
