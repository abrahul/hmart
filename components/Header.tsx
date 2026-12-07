'use client'

import Image from 'next/image'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useEffect, useState} from 'react'
import type {SiteSettings} from '@/lib/types'

const navigation = [
  ['Home', '/'], ['Roofing', '/roofing-materials'], ['Construction', '/construction-materials'],
  ['Services', '/services'], ['Gallery', '/gallery'], ['About', '/about-us'], ['Blog', '/blog'], ['Contact', '/contact-us'],
]

export function Header({settings}: {settings: SiteSettings}) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll(); window.addEventListener('scroll', onScroll, {passive: true})
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', close); return () => document.removeEventListener('keydown', close)
  }, [])
  const logo = settings.logo?.url || '/assets/hmart-logo-source.png'
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className={`site-header${scrolled ? ' scrolled' : ''}`} data-header>
      <Link className="brand" href="/" aria-label={`${settings.businessName} home`}>
        <Image src={logo} width={1818} height={421} alt={settings.logo?.alt || 'HMART Building Solutions — Elevate Your Dream with Elegance'} priority />
        <span className="brand-rule" aria-hidden="true" />
      </Link>
      <button className={`menu-button${open ? ' active' : ''}`} type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}><b>Menu</b><span /><span /></button>
      <nav className={`main-nav${open ? ' open' : ''}`} id="main-navigation" aria-label="Main navigation">
        {navigation.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>)}
      </nav>
      <a className="header-call" href={`tel:${settings.phoneHref}`}><span>Project desk</span><strong>{settings.phone}</strong><i aria-hidden="true">↗</i></a>
    </header>
  </>
}
