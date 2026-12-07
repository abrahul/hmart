import type {Metadata} from 'next'
import Link from 'next/link'
import {CmsImage, ImageLabel} from '@/components/CmsImage'
import {pageMetadata} from '@/lib/page'
import {getSiteData} from '@/lib/sanity'

export async function generateMetadata(): Promise<Metadata> {
  const {pages} = await getSiteData()
  return pageMetadata(pages.gallery, '/gallery')
}

export default async function GalleryPage() {
  const {pages, gallery} = await getSiteData()
  const page = pages.gallery

  return <main id="main">
    <section className="gallery-hero">
      <div><p className="eyebrow">{page.eyebrow}</p><h1>{page.heading}</h1><p>{page.description}</p></div>
      <div className="gallery-tally" aria-label={`${gallery.length} gallery ${gallery.length === 1 ? 'image' : 'images'}`}><strong>{String(gallery.length).padStart(2, '0')}</strong><span>Published images</span></div>
    </section>
    {gallery.length ? <section className="gallery-section section-pad" aria-label="Gallery images">
      <div className="gallery-grid">{gallery.map((item, index) => <figure className="gallery-card reveal" key={item._id} style={{'--index': index} as React.CSSProperties}>
        <div><CmsImage image={item.image} fallbackAlt={item.title} sizes="(max-width: 760px) 100vw, 50vw" /><ImageLabel>{item.image.credit}</ImageLabel></div>
        {item.caption && <figcaption><span>{String(index + 1).padStart(2, '0')}</span><p>{item.caption}</p></figcaption>}
      </figure>)}</div>
    </section> : <section className="gallery-empty section-pad">
      <div className="gallery-empty-mark" aria-hidden="true"><i /><i /><i /></div>
      <div><p className="eyebrow">Gallery coming soon</p><h2>New project images will appear here.</h2><p>Add and publish images in Sanity Studio to build the gallery automatically.</p><Link className="button primary" href="/contact-us#enquiry">Start an enquiry</Link></div>
    </section>}
  </main>
}
