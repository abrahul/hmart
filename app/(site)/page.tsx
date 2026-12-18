import type {Metadata} from 'next'
import Link from 'next/link'
import {CmsImage} from '@/components/CmsImage'
import {CategoryScroller} from '@/components/CategoryScroller'
import {getSiteData} from '@/lib/sanity'
import {pageMetadata, section} from '@/lib/page'

export async function generateMetadata(): Promise<Metadata> {const {pages} = await getSiteData(); return pageMetadata(pages.home, '/')}

export default async function HomePage() {
  const {pages, gallery} = await getSiteData(); const page = pages.home
  const supportImage = gallery.find(item => item.placement === 'Home')?.image
  const intro = section(page, 'intro'); const categories = section(page, 'categories'); const serviceSection = section(page, 'services'); const why = section(page, 'why')
  return <main id="main">
    <section className="home-hero"><div className="home-hero-copy"><p className="eyebrow">{page.eyebrow}</p><h1>{page.heading}</h1><p>{page.description}</p><div className="hero-actions">{page.primaryButton?.href && <Link className="button primary" href={page.primaryButton.href}>{page.primaryButton.label}</Link>}{page.secondaryButton?.href && <Link className="button secondary" href={page.secondaryButton.href}>{page.secondaryButton.label}</Link>}</div></div><figure className="home-hero-image"><CmsImage image={page.image} fallback="https://images.unsplash.com/photo-1609867271967-a82f85c48531?auto=format&fit=crop&w=1800&q=84" fallbackAlt="Illustrative contemporary tropical architecture with a pitched roof" priority /></figure><div className="hero-orbit" aria-hidden="true" /></section>
    {intro && <section className="intro-band"><p>{intro.eyebrow}</p><h2>{intro.heading}</h2>{intro.buttonHref && <Link className="text-link" href={intro.buttonHref}>{intro.buttonLabel} <span aria-hidden="true">↗</span></Link>}</section>}
    {categories && <section className="category-section section-pad"><div className="section-heading"><div><p className="eyebrow">{categories.eyebrow}</p><h2>{categories.heading}</h2></div><p>{categories.description}</p></div><CategoryScroller>
      <Link className="category-card" href="/roofing-materials"><CmsImage loading="eager" fallback="/assets/products/roofing-stone-coated.jpg" fallbackAlt="Source-site image of stone-coated roofing" sizes="(max-width: 980px) 100vw, 55vw" /><div><small>01 / Exterior envelope</small><h3>Roofing materials</h3><p>Shingles, stone-coated, tile profiles, PUF, UPVC, Trafford, GI and polycarbonate.</p><strong>Browse roofing ↗</strong></div></Link>
      <Link className="category-card" href="/roofing-materials#catalogue"><CmsImage loading="eager" fallback="/assets/products/roofing-cladding.jpg" fallbackAlt="Source-site image of metal cladding" sizes="(max-width: 980px) 100vw, 45vw" /><div><small>02 / Surfaces</small><h3>Cladding & panels</h3><p>Cladding, decking, cement panels and cement boards.</p><strong>Browse surfaces ↗</strong></div></Link>
      <Link className="category-card" href="/construction-materials"><CmsImage loading="eager" fallback="/assets/products/construction-country-bricks.jpg" fallbackAlt="Source-site image of country bricks" sizes="(max-width: 980px) 100vw, 45vw" /><div><small>03 / Core materials</small><h3>Construction</h3><p>Bricks, AAC, TMT bars, poles, aggregates, sand and cement.</p><strong>Browse construction ↗</strong></div></Link>
    </CategoryScroller></section>}
    {serviceSection && <section className="service-preview"><div className="service-preview-image"><CmsImage image={supportImage} fallback="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=82" fallbackAlt="Illustrative construction work" sizes="(max-width: 980px) 100vw, 50vw" /></div><div className="service-preview-copy"><p className="eyebrow light">{serviceSection.eyebrow}</p><h2>{serviceSection.heading}</h2><div className="mini-service-grid">{['Site inspection & consultation', 'Product guidance & sourcing', 'Roofing installation', 'Renovation & waterproofing'].map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong></div>)}</div>{serviceSection.buttonHref && <Link className="button pale" href={serviceSection.buttonHref}>{serviceSection.buttonLabel}</Link>}</div></section>}
    {why && <section className="why-section section-pad"><p className="eyebrow">{why.eyebrow}</p><div className="why-grid"><h2>{why.heading}</h2><div><p>{why.description}</p><p>No prices or universal specifications are assumed here. Enquire with your location, application and project details so the range can be discussed against the actual requirement.</p>{why.buttonHref && <Link className="button primary" href={why.buttonHref}>{why.buttonLabel}</Link>}</div></div></section>}
  </main>
}
