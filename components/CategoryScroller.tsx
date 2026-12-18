'use client'

import {Children, cloneElement, isValidElement, useRef, useState, type FocusEvent, type ReactNode} from 'react'

export function CategoryScroller({children}: {children: ReactNode}) {
  const [paused, setPaused] = useState(false)
  const track = useRef<HTMLDivElement>(null)

  function revealFocusedCard(event: FocusEvent<HTMLDivElement>) {
    const card = event.target.closest<HTMLElement>('.category-card')
    const group = card?.parentElement
    const animation = track.current?.getAnimations()[0]
    if (!card?.matches(':focus-visible') || !group || !animation) return
    // Keep keyboard navigation visible without resetting the loop on pointer focus.
    const offset = card.getBoundingClientRect().left - group.getBoundingClientRect().left
    const duration = Number(animation.effect?.getTiming().duration)
    if (duration > 0) animation.currentTime = offset / group.getBoundingClientRect().width * duration
  }

  return <div className="category-scroller" data-paused={paused}>
    <div className="category-marquee" role="region" aria-label="Material categories">
      <div className="category-track" ref={track} onFocusCapture={revealFocusedCard}>
        <div className="category-group">{children}</div>
        <div className="category-group category-group-copy" aria-hidden="true">
          {Children.map(children, child => isValidElement<{tabIndex?: number}>(child) ? cloneElement(child, {tabIndex: -1}) : child)}
        </div>
      </div>
    </div>
    <button className="category-motion-toggle" type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>
      {paused ? 'Resume scrolling' : 'Pause scrolling'}
    </button>
  </div>
}
