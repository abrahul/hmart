import type {PageContent} from '@/lib/types'
import {CmsImage} from './CmsImage'

export function PageHero({page, fallback, className = ''}: {page: PageContent; fallback: string; className?: string}) {
  return <section className={`page-hero ${className}`}>
    <CmsImage image={page.image} fallback={fallback} fallbackAlt="Illustrative architectural and building-material scene" priority />
    <div className="page-hero-shade" />
    <div className="page-hero-copy"><p className="eyebrow light">{page.eyebrow}</p><h1>{page.heading}</h1><p>{page.description}</p></div>
  </section>
}
