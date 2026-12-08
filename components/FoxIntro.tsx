'use client'

import { useEffect, useRef } from 'react'

export const INTRO_STORAGE_KEY = 'wildfoxy_intro_seen'

// Runs before first paint (see app/layout.tsx): marks <html> so the intro
// overlay covers the home page on the first visit of a browser session.
export const introBootScript = `(function(){try{var d=document.documentElement;if(location.pathname!=='/'||sessionStorage.getItem('${INTRO_STORAGE_KEY}')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.setAttribute('data-intro','')}catch(e){}})()`

const EYE_FRAMES = 14
// One value per frame of the sprite strip (jump-none lands exactly on each frame).
const EYE_STEPS = `steps(${EYE_FRAMES}, jump-none)`
const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)'
const EASE_FLIGHT = 'cubic-bezier(0.7, 0, 0.2, 1)'

export default function FoxIntro() {
  const overlayRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const foxRef = useRef<HTMLDivElement>(null)
  const eyesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.documentElement
    const overlay = overlayRef.current
    const backdrop = backdropRef.current
    const glow = glowRef.current
    const fox = foxRef.current
    const eyes = eyesRef.current
    if (!root.hasAttribute('data-intro') || !overlay || !backdrop || !glow || !fox || !eyes) return

    const animations: Animation[] = []
    const timers: number[] = []
    let done = false

    const play = (el: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions) => {
      const animation = el.animate(keyframes, { fill: 'forwards', ...options })
      animations.push(animation)
      return animation
    }
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms))

    const finish = () => {
      if (done) return
      done = true
      for (const id of timers) window.clearTimeout(id)
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, '1')
      } catch {}
      root.setAttribute('data-intro-reveal', '')
      root.removeAttribute('data-intro')
      for (const animation of animations) animation.cancel()
      window.setTimeout(() => root.removeAttribute('data-intro-reveal'), 1200)
      removeSkipListeners()
    }

    const skip = () => {
      if (done) return
      for (const id of timers) window.clearTimeout(id)
      root.setAttribute('data-intro-reveal', '')
      play(overlay, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-out' }).onfinish = finish
    }
    const skipEvents = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const
    const removeSkipListeners = () => {
      for (const type of skipEvents) window.removeEventListener(type, skip)
    }
    for (const type of skipEvents) window.addEventListener(type, skip, { passive: true })

    window.scrollTo(0, 0)

    // 1. The fox emerges from the dark with its eyes closed.
    play(fox, [
      { opacity: 0, transform: 'scale(0.9)', filter: 'blur(10px)' },
      { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
    ], { duration: 900, easing: EASE_OUT })
    play(glow, [
      { opacity: 0, transform: 'translate(-50%, -50%) scale(0.6)' },
      { opacity: 0.55, transform: 'translate(-50%, -50%) scale(0.9)' },
    ], { duration: 1100, easing: EASE_OUT })

    // 2. It opens its eyes, with a warm pulse of light.
    at(1000, () => {
      play(eyes, [
        { backgroundPosition: '0% 0%' },
        { backgroundPosition: '100% 0%' },
      ], { duration: 620, easing: EYE_STEPS })
      play(glow, [
        { opacity: 0.55, transform: 'translate(-50%, -50%) scale(0.9)' },
        { opacity: 1, transform: 'translate(-50%, -50%) scale(1.12)', offset: 0.45 },
        { opacity: 0.7, transform: 'translate(-50%, -50%) scale(1)' },
      ], { duration: 900, easing: EASE_OUT })
    })

    // 3. A quick blink before it moves.
    at(1950, () => {
      play(eyes, [
        { backgroundPosition: '100% 0%', easing: EYE_STEPS },
        { backgroundPosition: '0% 0%', offset: 0.5, easing: EYE_STEPS },
        { backgroundPosition: '100% 0%' },
      ], { duration: 420 })
    })

    // 4. It flies to its place in the hero while the page appears.
    at(2550, () => {
      const target = document.querySelector<HTMLElement>('.hero-fox')
      const from = fox.getBoundingClientRect()
      if (!target || from.width === 0) {
        skip()
        return
      }
      const to = target.getBoundingClientRect()
      const dx = to.left + to.width / 2 - (from.left + from.width / 2)
      const dy = to.top + to.height / 2 - (from.top + from.height / 2)
      const scale = to.width / from.width

      root.setAttribute('data-intro-reveal', '')
      const flight = play(fox, [
        { transform: 'translate(0, 0) scale(1)' },
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
      ], { duration: 1150, easing: EASE_FLIGHT })
      play(glow, [{ opacity: 0.7 }, { opacity: 0 }], { duration: 700, easing: 'ease-out' })
      play(backdrop, [{ opacity: 1 }, { opacity: 0 }], { duration: 1000, delay: 150, easing: 'ease-in-out' })
      flight.onfinish = finish
    })

    return () => {
      removeSkipListeners()
      for (const id of timers) window.clearTimeout(id)
      for (const animation of animations) animation.cancel()
    }
  }, [])

  return (
    <div className="fox-intro" ref={overlayRef} aria-hidden="true">
      <div className="fox-intro-backdrop" ref={backdropRef} />
      <div className="fox-intro-glow" ref={glowRef} />
      <div className="fox-intro-fox" ref={foxRef}>
        <img src="/brand/fox-poster.webp" alt="" width={384} height={384} fetchPriority="high" />
        <div className="fox-intro-eyes" ref={eyesRef} />
      </div>
    </div>
  )
}
