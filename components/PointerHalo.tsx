'use client'

import { useEffect, useRef } from 'react'
import {
  consumeLayoutDirty,
  getRegisteredCards,
  layoutRect,
  markCardRectsDirty,
  setLightWakeCallback,
  syncCardRects,
} from '@/lib/pointer-light'

const INTERACTIVE_SELECTOR =
  'a, button, select, summary, input, textarea, label, [role="button"]'
const MAGNETIC_SELECTOR = '.action-primary, .action-link, [data-magnetic]'
const TEXT_SELECTOR = 'p, h1, h2, h3, h4, h5, h6, dt, dd, li, blockquote, figcaption, td, th'
const TEXT_EXCLUDE = 'header, nav, [data-no-lens]'
const LENS_ZOOM = 1.65
const INHERITED_TEXT_PROPS = [
  'color', 'font-family', 'font-size', 'font-style', 'font-weight', 'letter-spacing',
  'line-height', 'text-align', 'text-transform', 'word-spacing', 'white-space',
] as const

const CARD_TILT_DEG = 3.2
const CARD_LIFT_PX = 3
const FOX_TILT_DEG = 7
const FOX_SHIFT_PX = 10

type Magnet = {
  el: HTMLElement
  x: number
  y: number
  left: number
  top: number
  width: number
  height: number
  strength: number
  max: number
  dirty: boolean
}

export default function PointerHalo() {
  const ambientRef = useRef<HTMLDivElement>(null)
  const kineticRef = useRef<HTMLDivElement>(null)
  const coreRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const reticleLayerRef = useRef<HTMLDivElement>(null)
  const lensRef = useRef<HTMLDivElement>(null)
  const lensContentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ambient = ambientRef.current
    const kinetic = kineticRef.current
    const core = coreRef.current
    const ring = ringRef.current
    const reticleLayer = reticleLayerRef.current
    const lens = lensRef.current
    const lensContent = lensContentRef.current
    if (!ambient || !kinetic || !core || !ring || !reticleLayer || !lens || !lensContent) return

    const mediaQuery = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    )

    let frame = 0
    let lastTime = 0
    let initialized = false
    let visible = false
    let interactive = false
    let overCard = false
    let pressed = false

    let tx = 0
    let ty = 0
    let sx = window.scrollX
    let sy = window.scrollY
    let vw = window.innerWidth
    let vh = window.innerHeight

    let ax = 0, ay = 0, aScale = 1, aOpacity = 0
    let kx = 0, ky = 0, kAngle = 0, kStretch = 0, kOpacity = 0
    let cx = 0, cy = 0, cScale = 1, cOpacity = 0
    let rx = 0, ry = 0, rScale = 0.62, rOpacity = 0

    // Hero fox depth parallax
    let fox: HTMLElement | null = null
    let foxRect = { left: 0, top: 0, width: 0, height: 0 }
    let foxX = 0
    let foxY = 0

    // Magnifier lens over text
    let textEl: HTMLElement | null = null
    let textDirty = false
    let textLeft = 0
    let textTop = 0
    let lensRadius = 76
    let lx = 0, ly = 0, lScale = 0.6, lOpacity = 0

    // Magnetic controls
    const magnets = new Map<HTMLElement, Magnet>()
    let activeMagnet: Magnet | null = null

    const tick = (now: number) => {
      const dt = lastTime ? Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000)) : 1 / 60
      lastTime = now

      // ── Phase 1: batched DOM reads ─────────────────────────────
      if (consumeLayoutDirty()) {
        syncCardRects()
        if (!fox || !fox.isConnected) {
          fox = document.querySelector<HTMLElement>('.hero-fox, .hero-portrait')
        }
        if (fox) foxRect = layoutRect(fox)
        textDirty = true
      }
      if (textDirty) {
        textDirty = false
        lensRadius = lens.offsetWidth / 2 || lensRadius
        if (textEl && textEl.isConnected) {
          const rect = layoutRect(textEl)
          textLeft = rect.left
          textTop = rect.top
        }
      }
      for (const m of magnets.values()) {
        if (!m.el.isConnected) {
          if (activeMagnet === m) activeMagnet = null
          magnets.delete(m.el)
          continue
        }
        if (!m.dirty) continue
        const r = m.el.getBoundingClientRect()
        m.left = r.left - m.x
        m.top = r.top - m.y
        m.width = r.width
        m.height = r.height
        m.dirty = false
      }

      // ── Phase 2: frame-rate independent damping ────────────────
      const aLerp = 1 - Math.exp(-dt * 5.2)
      const kLerp = 1 - Math.exp(-dt * 14.5)
      const cLerp = 1 - Math.exp(-dt * 28)
      const rLerp = 1 - Math.exp(-dt * 24)
      const stateLerp = 1 - Math.exp(-dt * 14)
      const tiltLerp = 1 - Math.exp(-dt * 10)
      const foxLerp = 1 - Math.exp(-dt * 4.2)
      const magnetLerp = 1 - Math.exp(-dt * 16)
      const lensLerp = 1 - Math.exp(-dt * 22)
      const lensStateLerp = 1 - Math.exp(-dt * 12)

      const prevKx = kx
      const prevKy = ky

      ax += (tx - ax) * aLerp
      ay += (ty - ay) * aLerp
      kx += (tx - kx) * kLerp
      ky += (ty - ky) * kLerp
      cx += (tx - cx) * cLerp
      cy += (ty - cy) * cLerp
      rx += (tx - rx) * rLerp
      ry += (ty - ry) * rLerp
      lx += (tx - lx) * lensLerp
      ly += (ty - ly) * lensLerp

      const vx = (kx - prevKx) / dt
      const vy = (ky - prevKy) / dt
      const speed = Math.hypot(vx, vy)

      if (speed > 28) {
        let delta = Math.atan2(vy, vx) - kAngle
        while (delta > Math.PI) delta -= Math.PI * 2
        while (delta < -Math.PI) delta += Math.PI * 2
        kAngle += delta * (1 - Math.exp(-dt * 18))
      }

      const targetStretch = visible ? Math.min(0.42, speed / 3100) : 0
      kStretch += (targetStretch - kStretch) * (1 - Math.exp(-dt * 15))

      const targetAOpacity = visible ? 1 : 0
      const targetAScale = pressed ? 0.95 : overCard ? 1.08 : interactive ? 1.04 : 1
      const targetKOpacity = visible ? (interactive ? 1 : Math.min(1, 0.82 + kStretch * 0.45)) : 0
      const targetCOpacity = visible ? (interactive ? 1 : overCard ? 0.88 : 0.72) : 0
      const targetCScale = pressed ? 0.78 : interactive ? 1.24 : 1
      const targetROpacity = visible && interactive ? (pressed ? 0.96 : 0.8) : 0
      const targetRScale = pressed ? 0.82 : interactive ? 1 : 0.62

      aOpacity += (targetAOpacity - aOpacity) * stateLerp
      aScale += (targetAScale - aScale) * stateLerp
      kOpacity += (targetKOpacity - kOpacity) * stateLerp
      cOpacity += (targetCOpacity - cOpacity) * stateLerp
      cScale += (targetCScale - cScale) * stateLerp
      rOpacity += (targetROpacity - rOpacity) * stateLerp
      rScale += (targetRScale - rScale) * stateLerp

      const lensOn = visible && textEl !== null && !interactive && !pressed
      const targetLOpacity = lensOn ? 1 : 0
      const targetLScale = lensOn ? 1 : 0.6
      lOpacity += (targetLOpacity - lOpacity) * lensStateLerp
      lScale += (targetLScale - lScale) * lensStateLerp

      // ── Phase 3: compositor-only writes ────────────────────────
      ambient.style.transform = `translate3d(${ax.toFixed(2)}px, ${ay.toFixed(2)}px, 0) translate(-50%, -50%) scale3d(${aScale.toFixed(3)}, ${aScale.toFixed(3)}, 1)`
      ambient.style.opacity = aOpacity.toFixed(3)

      kinetic.style.transform = `translate3d(${kx.toFixed(2)}px, ${ky.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${kAngle.toFixed(3)}rad) scale3d(${(1 + kStretch).toFixed(3)}, ${(1 - kStretch * 0.34).toFixed(3)}, 1)`
      kinetic.style.opacity = kOpacity.toFixed(3)

      core.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0) translate(-50%, -50%) scale3d(${cScale.toFixed(3)}, ${cScale.toFixed(3)}, 1)`
      core.style.opacity = cOpacity.toFixed(3)

      ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0) translate(-50%, -50%) scale3d(${rScale.toFixed(3)}, ${rScale.toFixed(3)}, 1)`
      ring.style.opacity = rOpacity.toFixed(3)

      if (lOpacity > 0.002 || targetLOpacity > 0) {
        lens.style.transform = `translate3d(${lx.toFixed(2)}px, ${ly.toFixed(2)}px, 0) translate(-50%, -50%) scale3d(${lScale.toFixed(3)}, ${lScale.toFixed(3)}, 1)`
        lens.style.opacity = lOpacity.toFixed(3)
        const px = lx + sx - textLeft
        const py = ly + sy - textTop
        lensContent.style.transform = `translate3d(${(lensRadius - px * LENS_ZOOM).toFixed(2)}px, ${(lensRadius - py * LENS_ZOOM).toFixed(2)}px, 0) scale(${LENS_ZOOM})`
      } else if (lens.style.opacity !== '0') {
        lens.style.opacity = '0'
        lOpacity = 0
        if (!textEl) lensContent.replaceChildren()
      }

      let settled =
        Math.hypot(tx - ax, ty - ay) < 0.15 &&
        Math.hypot(tx - kx, ty - ky) < 0.1 &&
        kStretch < 0.003 &&
        Math.abs(targetAOpacity - aOpacity) < 0.003 &&
        Math.abs(targetCOpacity - cOpacity) < 0.003 &&
        Math.abs(targetROpacity - rOpacity) < 0.003 &&
        Math.abs(targetAScale - aScale) < 0.003 &&
        Math.abs(targetCScale - cScale) < 0.003 &&
        Math.abs(targetRScale - rScale) < 0.003 &&
        Math.hypot(tx - lx, ty - ly) < 0.1 &&
        Math.abs(targetLOpacity - lOpacity) < 0.003 &&
        Math.abs(targetLScale - lScale) < 0.003

      // Cards: proximity rim, surface sheen, 3D tilt + lift
      const docX = cx + sx
      const docY = cy + sy
      for (const entry of getRegisteredCards()) {
        const dx = Math.max(entry.docLeft - docX, 0, docX - (entry.docLeft + entry.width))
        const dy = Math.max(entry.docTop - docY, 0, docY - (entry.docTop + entry.height))
        const dist = Math.hypot(dx, dy)
        const inside = visible && dist === 0

        const targetRim = visible && dist < 240 ? Math.pow(1 - dist / 240, 1.55) : 0
        const targetSheen = visible && dist < 85 ? Math.pow(1 - dist / 85, 1.75) : 0
        const lx = docX - entry.docLeft
        const ly = docY - entry.docTop
        const targetTiltY = inside ? (lx / entry.width - 0.5) * 2 * CARD_TILT_DEG : 0
        const targetTiltX = inside ? -(ly / entry.height - 0.5) * 2 * CARD_TILT_DEG : 0
        const targetLift = inside ? 1 : 0

        const active =
          targetRim > 0.002 || entry.rimOpacity > 0.002 ||
          targetSheen > 0.002 || entry.sheenOpacity > 0.002 ||
          inside || Math.abs(entry.tiltX) > 0.01 || Math.abs(entry.tiltY) > 0.01 || entry.lift > 0.005

        if (active) {
          entry.rimOpacity += (targetRim - entry.rimOpacity) * cLerp
          entry.sheenOpacity += (targetSheen - entry.sheenOpacity) * stateLerp
          entry.tiltX += (targetTiltX - entry.tiltX) * tiltLerp
          entry.tiltY += (targetTiltY - entry.tiltY) * tiltLerp
          entry.lift += (targetLift - entry.lift) * tiltLerp

          const pos = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0) translate(-50%, -50%)`
          entry.rim.style.transform = pos
          entry.rim.style.opacity = entry.rimOpacity.toFixed(3)
          entry.sheen.style.transform = pos
          entry.sheen.style.opacity = entry.sheenOpacity.toFixed(3)
          entry.card.style.transform = `perspective(1000px) translate3d(0, ${(-entry.lift * CARD_LIFT_PX).toFixed(2)}px, 0) rotateX(${entry.tiltX.toFixed(3)}deg) rotateY(${entry.tiltY.toFixed(3)}deg)`

          if (
            Math.abs(targetRim - entry.rimOpacity) > 0.003 ||
            Math.abs(targetSheen - entry.sheenOpacity) > 0.003 ||
            Math.abs(targetTiltX - entry.tiltX) > 0.01 ||
            Math.abs(targetTiltY - entry.tiltY) > 0.01 ||
            Math.abs(targetLift - entry.lift) > 0.005
          ) {
            settled = false
          }
        } else if (entry.rimOpacity !== 0 || entry.card.style.transform) {
          entry.rimOpacity = entry.sheenOpacity = 0
          entry.tiltX = entry.tiltY = entry.lift = 0
          entry.rim.style.opacity = '0'
          entry.sheen.style.opacity = '0'
          entry.card.style.transform = ''
        }
      }

      // Hero fox: slow depth parallax toward the pointer
      if (fox && fox.isConnected) {
        const fcx = foxRect.left + foxRect.width / 2 - sx
        const fcy = foxRect.top + foxRect.height / 2 - sy
        const onScreen = fcy + foxRect.height / 2 > 0 && fcy - foxRect.height / 2 < vh
        const targetX = visible && onScreen ? Math.max(-1, Math.min(1, (cx - fcx) / (vw * 0.5))) : 0
        const targetY = visible && onScreen ? Math.max(-1, Math.min(1, (cy - fcy) / (vh * 0.6))) : 0
        foxX += (targetX - foxX) * foxLerp
        foxY += (targetY - foxY) * foxLerp
        if (Math.abs(foxX) < 0.0005 && Math.abs(foxY) < 0.0005 && targetX === 0 && targetY === 0) {
          foxX = foxY = 0
          fox.style.transform = ''
        } else {
          fox.style.transform = `perspective(1200px) translate3d(${(foxX * FOX_SHIFT_PX).toFixed(2)}px, ${(foxY * FOX_SHIFT_PX).toFixed(2)}px, 0) rotateX(${(-foxY * FOX_TILT_DEG).toFixed(3)}deg) rotateY(${(foxX * FOX_TILT_DEG).toFixed(3)}deg)`
          if (Math.abs(targetX - foxX) > 0.001 || Math.abs(targetY - foxY) > 0.001) settled = false
        }
      }

      // Magnetic controls: pull toward the raw pointer, spring back on leave
      for (const m of magnets.values()) {
        let targetX = 0
        let targetY = 0
        if (m === activeMagnet && visible) {
          const clamp = (v: number) => Math.max(-m.max, Math.min(m.max, v))
          targetX = clamp((tx - (m.left + m.width / 2)) * m.strength)
          targetY = clamp((ty - (m.top + m.height / 2)) * m.strength)
        }
        m.x += (targetX - m.x) * magnetLerp
        m.y += (targetY - m.y) * magnetLerp
        if (m !== activeMagnet && Math.abs(m.x) < 0.05 && Math.abs(m.y) < 0.05) {
          m.el.style.transform = ''
          magnets.delete(m.el)
          continue
        }
        m.el.style.transform = `translate3d(${m.x.toFixed(2)}px, ${m.y.toFixed(2)}px, 0)`
        if (Math.abs(targetX - m.x) > 0.05 || Math.abs(targetY - m.y) > 0.05) settled = false
      }

      if (settled) {
        if (!visible) initialized = false
        frame = 0
        lastTime = 0
        return
      }

      frame = window.requestAnimationFrame(tick)
    }

    const schedule = () => {
      if (!frame && mediaQuery.matches) {
        lastTime = 0
        frame = window.requestAnimationFrame(tick)
      }
    }

    const pulse = (x: number, y: number) => {
      const el = document.createElement('div')
      el.className = 'pointer-pulse'
      reticleLayer.appendChild(el)
      const at = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      const animation = el.animate(
        [
          { transform: `${at} scale(0.35)`, opacity: 0.75 },
          { transform: `${at} scale(2.6)`, opacity: 0 },
        ],
        { duration: 640, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      )
      animation.onfinish = animation.oncancel = () => el.remove()
    }

    const surfaceBehind = (el: Element) => {
      let node: Element | null = el
      while (node && node !== document.documentElement) {
        const bg = getComputedStyle(node).backgroundColor
        if (bg && bg !== 'transparent' && !/rgba?\(.*,\s*0\)$/.test(bg)) return bg
        node = node.parentElement
      }
      return ''
    }

    const setTextTarget = (el: HTMLElement | null) => {
      if (el === textEl) return
      textEl = el
      if (!el) return
      const computed = getComputedStyle(el)
      const clone = el.cloneNode(true) as HTMLElement
      for (const node of [clone, ...clone.querySelectorAll<HTMLElement>('[id]')]) node.removeAttribute('id')
      for (const prop of INHERITED_TEXT_PROPS) clone.style.setProperty(prop, computed.getPropertyValue(prop))
      clone.style.margin = '0'
      clone.style.width = `${el.offsetWidth}px`
      clone.style.transform = 'none'
      clone.style.animation = 'none'
      clone.style.transition = 'none'
      lensContent.replaceChildren(clone)
      const surface = surfaceBehind(el)
      lens.style.setProperty('--lens-surface', surface || 'transparent')
      textDirty = true
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      tx = event.clientX
      ty = event.clientY
      sx = window.scrollX
      sy = window.scrollY
      if (!initialized) {
        ax = kx = cx = rx = lx = tx
        ay = ky = cy = ry = ly = ty
        kStretch = 0
        initialized = true
      }
      visible = true
      schedule()
    }

    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const target = event.target instanceof Element ? event.target : null
      interactive = Boolean(target?.closest(INTERACTIVE_SELECTOR))
      overCard = Boolean(target?.closest('.work-card'))
      const textTarget = target?.closest<HTMLElement>(TEXT_SELECTOR) ?? null
      setTextTarget(textTarget && !textTarget.closest(TEXT_EXCLUDE) && textTarget.textContent?.trim() ? textTarget : null)

      const magnetEl = target?.closest<HTMLElement>(MAGNETIC_SELECTOR) ?? null
      if (magnetEl !== (activeMagnet?.el ?? null)) {
        if (magnetEl) {
          let m = magnets.get(magnetEl)
          if (!m) {
            const primary = magnetEl.matches('.action-primary')
            m = {
              el: magnetEl, x: 0, y: 0, left: 0, top: 0, width: 0, height: 0,
              strength: primary ? 0.3 : 0.22,
              max: primary ? 9 : 6,
              dirty: true,
            }
            magnets.set(magnetEl, m)
          } else {
            m.dirty = true
          }
          activeMagnet = m
        } else {
          activeMagnet = null
        }
      }
      if (visible) schedule()
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      pressed = true
      pulse(event.clientX, event.clientY)
      if (visible) schedule()
    }

    const onPointerUp = () => {
      if (!pressed) return
      pressed = false
      if (visible) schedule()
    }

    const onScroll = () => {
      sx = window.scrollX
      sy = window.scrollY
      for (const m of magnets.values()) m.dirty = true
      textDirty = true
      if (visible) schedule()
    }

    const onResize = () => {
      sx = window.scrollX
      sy = window.scrollY
      vw = window.innerWidth
      vh = window.innerHeight
      for (const m of magnets.values()) m.dirty = true
      markCardRectsDirty()
    }

    const resetAll = () => {
      ambient.style.opacity = '0'
      kinetic.style.opacity = '0'
      core.style.opacity = '0'
      ring.style.opacity = '0'
      lens.style.opacity = '0'
      lOpacity = 0
      lScale = 0.6
      textEl = null
      lensContent.replaceChildren()
      for (const entry of getRegisteredCards()) {
        entry.rimOpacity = entry.sheenOpacity = 0
        entry.tiltX = entry.tiltY = entry.lift = 0
        entry.rim.style.opacity = '0'
        entry.sheen.style.opacity = '0'
        entry.card.style.transform = ''
      }
      if (fox) fox.style.transform = ''
      foxX = foxY = 0
      for (const m of magnets.values()) m.el.style.transform = ''
      magnets.clear()
      activeMagnet = null
    }

    const hide = () => {
      visible = false
      pressed = false
      interactive = false
      overCard = false
      activeMagnet = null
      textEl = null
      if (mediaQuery.matches && initialized) {
        schedule()
      } else {
        window.cancelAnimationFrame(frame)
        frame = 0
        lastTime = 0
        initialized = false
        resetAll()
      }
    }

    const listeners: [string, EventListener][] = [
      ['pointermove', onPointerMove as EventListener],
      ['pointerover', onPointerOver as EventListener],
      ['pointerdown', onPointerDown as EventListener],
      ['pointerup', onPointerUp],
      ['pointercancel', onPointerUp],
      ['scroll', onScroll],
      ['resize', onResize],
    ]

    function updateListeners() {
      if (mediaQuery.matches) {
        onResize()
        for (const [type, fn] of listeners) window.addEventListener(type, fn, { passive: true })
      } else {
        for (const [type, fn] of listeners) window.removeEventListener(type, fn)
        hide()
      }
    }

    setLightWakeCallback(() => {
      if (visible) schedule()
    })
    updateListeners()
    mediaQuery.addEventListener('change', updateListeners)
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)

    return () => {
      setLightWakeCallback(null)
      window.cancelAnimationFrame(frame)
      resetAll()
      mediaQuery.removeEventListener('change', updateListeners)
      for (const [type, fn] of listeners) window.removeEventListener(type, fn)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
    }
  }, [])

  return (
    <>
      <div className="pointer-halo-layer" aria-hidden="true">
        <div className="pointer-halo-ambient" ref={ambientRef} />
        <div className="pointer-halo-kinetic" ref={kineticRef} />
        <div className="pointer-halo-core" ref={coreRef} />
      </div>
      <div className="pointer-reticle-layer" aria-hidden="true" ref={reticleLayerRef}>
        <div className="pointer-halo-ring" ref={ringRef} />
        <div className="pointer-lens" ref={lensRef}>
          <div className="pointer-lens-content" ref={lensContentRef} />
        </div>
      </div>
    </>
  )
}
