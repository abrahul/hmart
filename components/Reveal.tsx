'use client'

import {useEffect} from 'react'

export function Reveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal').forEach(node => node.classList.add('visible')); return
    }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {if (entry.isIntersecting) {entry.target.classList.add('visible'); observer.unobserve(entry.target)}}), {threshold: .1})
    document.querySelectorAll('.reveal').forEach(node => observer.observe(node)); return () => observer.disconnect()
  }, [])
  return null
}
