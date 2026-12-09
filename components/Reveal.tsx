'use client'

import {useEffect} from 'react'
import {usePathname} from 'next/navigation'

export function Reveal() {
  const pathname = usePathname()

  useEffect(() => {
    const reveal = (root: ParentNode = document) => {
      root.querySelectorAll<HTMLElement>('.reveal').forEach(node => {
        if (!node.classList.contains('visible')) observer?.observe(node)
      })
    }

    let observer: IntersectionObserver | undefined
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal').forEach(node => node.classList.add('visible'))
      return
    }

    observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
        observer?.unobserve(entry.target)
      }
    }), {threshold: .1})

    reveal()
    const mutations = new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
      if (!(node instanceof HTMLElement)) return
      if (node.matches('.reveal')) observer?.observe(node)
      reveal(node)
    })))
    mutations.observe(document.body, {childList: true, subtree: true})

    return () => {
      mutations.disconnect()
      observer?.disconnect()
    }
  }, [pathname])

  return null
}
