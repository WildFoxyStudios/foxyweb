'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { markCardRectsDirty, registerCardLight } from '@/lib/pointer-light'

type SpotlightCardProps = {
  children: ReactNode
  className?: string
}

export default function SpotlightCard({ children, className }: SpotlightCardProps) {
  const cardRef = useRef<HTMLElement>(null)
  const rimRef = useRef<HTMLDivElement>(null)
  const sheenRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const card = cardRef.current
    const rim = rimRef.current
    const sheen = sheenRef.current
    if (!card || !rim || !sheen) return

    const unregister = registerCardLight({
      card,
      rim,
      sheen,
      docLeft: 0,
      docTop: 0,
      width: 0,
      height: 0,
      rimOpacity: 0,
      sheenOpacity: 0,
      tiltX: 0,
      tiltY: 0,
      lift: 0,
    })

    const resizeObserver = new ResizeObserver(() => {
      markCardRectsDirty()
    })
    resizeObserver.observe(card)

    return () => {
      resizeObserver.disconnect()
      unregister()
    }
  }, [])

  return (
    <article ref={cardRef} className={className ? `work-card ${className}` : 'work-card'}>
      <div className="work-card-sheen" aria-hidden="true">
        <div ref={sheenRef} className="work-card-sheen-glow" />
      </div>
      <div className="work-card-rim" aria-hidden="true">
        <div ref={rimRef} className="work-card-rim-glow" />
      </div>
      {children}
    </article>
  )
}
