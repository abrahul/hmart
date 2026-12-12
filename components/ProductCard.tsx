'use client'

import Link from 'next/link'
import {useState} from 'react'
import type {Product} from '@/lib/types'
import {CmsImage, ImageLabel} from './CmsImage'

export function ProductCard({product, index}: {product: Product; index: number}) {
  const photos = [product.image, ...(product.photos || [])]
    .filter((photo): photo is NonNullable<typeof photo> => Boolean(photo?.url))
    .filter((photo, photoIndex, allPhotos) => allPhotos.findIndex(item => item.url === photo.url) === photoIndex)
  const [activePhoto, setActivePhoto] = useState(0)
  const selectedPhoto = photos[Math.min(activePhoto, photos.length - 1)]
  const hasGallery = photos.length > 1

  return <article className="product-card" data-category={product.group}>
    <figure className="product-image">
      {selectedPhoto ? <CmsImage image={selectedPhoto} fallbackAlt={product.name} sizes="(max-width: 760px) 100vw, 33vw" /> : <div className="material-placeholder" aria-label={`No product image supplied for ${product.name}`}><span>{product.name.slice(0, 2).toUpperCase()}</span></div>}
      {hasGallery && <div className="product-gallery-controls" aria-label={`${product.name} photo gallery controls`}>
        <button type="button" onClick={() => setActivePhoto(current => (current - 1 + photos.length) % photos.length)} aria-label={`Previous photo of ${product.name}`}>Previous</button>
        <span aria-live="polite">{activePhoto + 1} / {photos.length}</span>
        <button type="button" onClick={() => setActivePhoto(current => (current + 1) % photos.length)} aria-label={`Next photo of ${product.name}`}>Next</button>
      </div>}
      <ImageLabel>{selectedPhoto?.credit || (selectedPhoto ? 'Product image' : 'Product image needed')}</ImageLabel>
    </figure>
    <div className="product-copy"><span className="product-number">{String(index + 1).padStart(2, '0')}</span><h2>{product.name}</h2><p>{product.description}</p><Link className="text-link" href={`/contact-us?product=${encodeURIComponent(product.name)}#enquiry`}>Enquire about this material <span aria-hidden="true">↗</span></Link></div>
  </article>
}
