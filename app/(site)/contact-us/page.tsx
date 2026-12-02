import type {Metadata} from 'next'
import {Suspense} from 'react'
import {EnquiryForm} from '@/components/EnquiryForm'
import {pageMetadata, section} from '@/lib/page'
import {getSiteData} from '@/lib/sanity'

export async function generateMetadata(): Promise<Metadata> {const {pages} = await getSiteData(); return pageMetadata(pages.contact, '/contact-us')}

export default async function ContactPage() {
  const {pages, settings, services} = await getSiteData(); const page = pages.contact; const enquiry = section(page, 'enquiry')
  return <main id="main"><section className="contact-hero"><div><p className="eyebrow">{page.eyebrow}</p><h1>{page.heading}</h1><p>{page.description}</p></div><address><a href={`tel:${settings.phoneHref}`}><span>Call</span><strong>{settings.phone}</strong></a><a href={`mailto:${settings.email}`}><span>Email</span><strong>{settings.email}</strong></a><a href={settings.mapUrl} target="_blank" rel="noreferrer"><span>Visit</span><strong>{settings.address}</strong></a></address></section>
    {enquiry && <section className="contact-layout section-pad" id="enquiry"><div className="enquiry-intro"><p className="eyebrow light">{enquiry.eyebrow}</p><h2>{enquiry.heading}</h2><p>{enquiry.description}</p><div className="contact-hours"><span>Phone & WhatsApp</span><a href={`tel:${settings.phoneHref}`}>{settings.phone}</a><span>Email</span><a href={`mailto:${settings.email}`}>{settings.email}</a></div></div><Suspense fallback={<p>Loading enquiry form…</p>}><EnquiryForm settings={settings} services={services} /></Suspense></section>}
    <section className="map-section"><div><p className="eyebrow">HMART location</p><h2>Mangalapuram,<br />Thonnakkal.</h2><p>{settings.address}</p><a className="button secondary" href={settings.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps</a></div><div className="map-graphic" aria-hidden="true"><span>8.590 N</span><i /><strong>HMART</strong><small>Thonnakkal · Kerala</small></div></section>
  </main>
}
