import type {Metadata} from 'next'
import Link from 'next/link'
import {CmsImage} from '@/components/CmsImage'
import {GalleryVideoCard} from '@/components/GalleryVideoCard'
import {pageMetadata} from '@/lib/page'
import {getSiteData} from '@/lib/sanity'

export async function generateMetadata(): Promise<Metadata> {
  const {pages} = await getSiteData()
  return pageMetadata(pages.gallery, '/gallery')
}

export default async function GalleryPage() {
  const {pages, gallery, videos} = await getSiteData()
  const page = pages.gallery
  const galleryImages = [...gallery].sort((a, b) => a.order - b.order)
  const galleryVideos = videos
    .filter(video => video.placement === 'gallery')
    .sort((a, b) => a.order - b.order)
  const mediaCount = galleryImages.length + galleryVideos.length

  return <main id="main">
    <section className="gallery-hero">
      <div><p className="eyebrow">{page.eyebrow}</p><h1>{page.heading}</h1><p>{page.description}</p></div>
      <div className="gallery-tally" aria-label={`${mediaCount} published gallery ${mediaCount === 1 ? 'item' : 'items'}`}><strong>{String(mediaCount).padStart(2, '0')}</strong><span>Published media</span></div>
    </section>
    {mediaCount ? <>
      {galleryImages.length > 0 && <section className="gallery-section gallery-image-section section-pad" aria-labelledby="gallery-images-heading">
        <header className="gallery-section-heading">
          <div><p className="eyebrow">Project gallery</p><h2 id="gallery-images-heading">Images</h2></div>
          <p>{galleryImages.length} published {galleryImages.length === 1 ? 'image' : 'images'}</p>
        </header>
        <div className="gallery-grid">{galleryImages.map((item, index) =>
          <figure className="gallery-card reveal" key={item._id} style={{'--index': index} as React.CSSProperties}>
            <div><CmsImage image={item.image} fallbackAlt={item.title} sizes="(max-width: 760px) 100vw, 50vw" /></div>
            {item.caption && <figcaption><span>{String(index + 1).padStart(2, '0')}</span><p>{item.caption}</p></figcaption>}
          </figure>)}</div>
      </section>}
      {galleryVideos.length > 0 && <section className="gallery-section gallery-video-section section-pad" aria-labelledby="gallery-videos-heading">
        <header className="gallery-section-heading">
          <div><p className="eyebrow light">Watch</p><h2 id="gallery-videos-heading">Videos</h2></div>
          <p>{galleryVideos.length} published {galleryVideos.length === 1 ? 'video' : 'videos'}</p>
        </header>
        <div className="gallery-grid gallery-video-grid">{galleryVideos.map((video, index) =>
          <GalleryVideoCard video={video} index={index} key={video._id} />)}</div>
      </section>}
    </> : <section className="gallery-empty section-pad">
      <div className="gallery-empty-mark" aria-hidden="true"><i /><i /><i /></div>
      <div><p className="eyebrow">Gallery coming soon</p><h2>New project media will appear here.</h2><p>Add and publish photos or Gallery videos in Sanity Studio to build the gallery automatically.</p><Link className="button primary" href="/contact-us#enquiry">Start an enquiry</Link></div>
    </section>}
  </main>
}
