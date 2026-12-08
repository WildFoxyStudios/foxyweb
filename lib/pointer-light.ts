'use client'

export type CardLightEntry = {
  card: HTMLElement
  rim: HTMLDivElement
  sheen: HTMLDivElement
  docLeft: number
  docTop: number
  width: number
  height: number
  rimOpacity: number
  sheenOpacity: number
  tiltX: number
  tiltY: number
  lift: number
}

const cards = new Set<CardLightEntry>()
let dirtyRects = true
let wakeCallback: (() => void) | null = null

export function registerCardLight(entry: CardLightEntry) {
  cards.add(entry)
  dirtyRects = true
  wakeCallback?.()
  return () => {
    cards.delete(entry)
    entry.card.style.transform = ''
  }
}

export function markCardRectsDirty() {
  dirtyRects = true
  wakeCallback?.()
}

export function setLightWakeCallback(cb: (() => void) | null) {
  wakeCallback = cb
}

export function getRegisteredCards() {
  return cards
}

export function consumeLayoutDirty() {
  const wasDirty = dirtyRects
  dirtyRects = false
  return wasDirty
}

/**
 * Document-space layout box that ignores CSS transforms (tilt, parallax),
 * so cached geometry never drifts while elements are animated.
 */
export function layoutRect(el: HTMLElement) {
  let left = 0
  let top = 0
  let node: HTMLElement | null = el
  while (node) {
    left += node.offsetLeft
    top += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return { left, top, width: el.offsetWidth, height: el.offsetHeight }
}

export function syncCardRects() {
  // Batched DOM reads before any style writes
  for (const entry of cards) {
    const rect = layoutRect(entry.card)
    entry.docLeft = rect.left
    entry.docTop = rect.top
    entry.width = rect.width
    entry.height = rect.height
  }
}
