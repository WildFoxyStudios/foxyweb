'use client'

import { useEffect, useRef } from 'react'

export default function PointerHalo() {
  const haloRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const halo = haloRef.current
    if (!halo) return

    const enabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    let x = 0
    let y = 0

    const hide = () => {
      window.cancelAnimationFrame(frame)
      frame = 0
      halo.style.opacity = '0'
    }

    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      x = event.clientX
      y = event.clientY
      if (frame) return

      frame = window.requestAnimationFrame(() => {
        halo.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
        halo.style.opacity = '1'
        frame = 0
      })
    }

    function setListeners() {
      if (enabled.matches) {
        window.addEventListener('pointermove', move, { passive: true })
      } else {
        window.removeEventListener('pointermove', move)
        hide()
      }
    }

    setListeners()
    enabled.addEventListener('change', setListeners)
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)

    return () => {
      hide()
      enabled.removeEventListener('change', setListeners)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
    }
  }, [])

  return (
    <div className="pointer-halo-layer" aria-hidden="true">
      <div className="pointer-halo" ref={haloRef} />
    </div>
  )
}
