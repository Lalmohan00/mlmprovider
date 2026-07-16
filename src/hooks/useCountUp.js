import { useEffect, useRef, useState } from 'react'

/**
 * Animated count-up hook that triggers when the element enters the viewport.
 * Returns [ref, value, inView].
 */
export function useCountUp(target, duration = 2000, start = 0) {
  const ref = useRef(null)
  const [value, setValue] = useState(start)
  const [inView, setInView] = useState(false)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true
            setInView(true)
            const t0 = performance.now()
            const tick = (now) => {
              const p = Math.min((now - t0) / duration, 1)
              const eased = 1 - Math.pow(1 - p, 3)
              setValue(start + (target - start) * eased)
              if (p < 1) requestAnimationFrame(tick)
              else setValue(target)
            }
            requestAnimationFrame(tick)
          }
        })
      },
      { threshold: 0.3 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [target, duration, start])

  return [ref, value, inView]
}
