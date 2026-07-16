import { useScrollProgress } from '../hooks/useScrollProgress'

/** Fixed top progress bar driven by page scroll. */
export default function ScrollProgress() {
  const p = useScrollProgress()
  return (
    <div className="fixed left-0 top-0 z-[9990] h-0.5 w-full bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-primary via-secondary to-accent"
        style={{ width: `${p * 100}%`, boxShadow: '0 0 10px rgba(0,245,255,0.6)' }}
      />
    </div>
  )
}
