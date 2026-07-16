import { useEffect, useRef, useState } from 'react'

/** Tracks the mouse position normalized to -0.5..0.5 of viewport size. */
export function useMouseParallax(strength = 20) {
  const ref = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handle = (e) => {
      const x = e.clientX / window.innerWidth - 0.5
      const y = e.clientY / window.innerHeight - 0.5
      setOffset({ x: x * strength, y: y * strength })
    }
    window.addEventListener('mousemove', handle)
    return () => window.removeEventListener('mousemove', handle)
  }, [strength])

  return [ref, offset]
}
