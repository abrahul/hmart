import type {Metadata} from 'next'
import Link from 'next/link'
import {CmsImage, ImageLabel} from '@/components/CmsImage'
import {CtaBand} from '@/components/CtaBand'
import {PageHero} from '@/components/PageHero'
import {pageMetadata, section} from '@/lib/page'
import {getSiteData} from '@/lib/sanity'

export async function generateMetadata(): Promise<Metadata> {const {pages} = await getSiteData(); return pageMetadata(pages.services, '/services')}

export default async function ServicesPage() {
  const {pages, services, gallery} = await getSiteData(); const page = pages.services; const list = section(page, 'services'); const process = section(page, 'process'); const note = section(page, 'note'); const processImage = gallery.find(item => item.placement === 'Services')?.image
  return <main id="main"><PageHero page={page} fallback="https://images.unsplash.com/photo-1603901622056-0a5bee231395?auto=format&fit=crop&w=1800&q=84" className="services-hero" />
    {list && <section className="services-list section-pad"><div className="section-heading compact"><div><p className="eyebrow">{list.eyebrow}</p><h2>{list.heading}</h2></div><p>{list.description}</p></div><div className="service-cards">{services.map((service, index) => <article className="service-card reveal" id={service.id} key={service._id}><span>0{index + 1}</span><div>{service.image && <div className="service-card-image"><CmsImage image={service.image} fallbackAlt={service.name} /></div>}<h2>{service.name}</h2><p>{service.description}</p><Link className="text-link" href={`/contact-us?service=${encodeURIComponent(service.name)}#enquiry`}>Enquire about this service ↗</Link></div></article>)}</div></section>}
    {process && <section className="process-section"><div className="process-image"><CmsImage image={processImage} fallback="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1400&q=82" fallbackAlt="Illustrative construction professional reviewing work" /><ImageLabel>{processImage?.credit || 'Illustrative stock photography'}</ImageLabel></div><div className="process-copy"><p className="eyebrow light">{process.eyebrow}</p><h2>{process.heading}</h2><ol>{[['Inspect', 'Discuss or review the building, application and site conditions.'], ['Guide', 'Compare appropriate material categories and confirm availability.'], ['Supply & install', 'Define material supply and installation scope for the project.'], ['Renew & protect', 'Plan renovation, replacement or waterproofing where required.']].map(([title, copy], index) => <li key={title}><span>0{index + 1}</span><div><strong>{title}</strong><p>{copy}</p></div></li>)}</ol></div></section>}
    {note && <section className="scope-note section-pad"><p className="eyebrow">{note.eyebrow}</p><h2>{note.heading}</h2><p>{note.description}</p>{note.buttonHref && <Link className="button primary" href={note.buttonHref}>{note.buttonLabel}</Link>}</section>}
    <CtaBand title="Tell HMART what the site needs." copy="Prepare a WhatsApp enquiry for review; nothing is sent automatically." />
  </main>
}
