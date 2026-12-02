import Link from 'next/link'
import type {Product} from '@/lib/types'
import {CmsImage, ImageLabel} from './CmsImage'

export function ProductCard({product, index}: {product: Product; index: number}) {
  return <article className="product-card" data-category={product.group}>
    <figure className="product-image">
      {product.image ? <CmsImage image={product.image} fallbackAlt={product.name} sizes="(max-width: 760px) 100vw, 33vw" /> : <div className="material-placeholder" aria-label={`No product image supplied for ${product.name}`}><span>{product.name.slice(0, 2).toUpperCase()}</span></div>}
      <ImageLabel>{product.image?.credit || (product.image ? 'Source-site product image' : 'Product image needed')}</ImageLabel>
    </figure>
    <div className="product-copy"><span className="product-number">{String(index + 1).padStart(2, '0')}</span><h2>{product.name}</h2><p>{product.description}</p><Link className="text-link" href={`/contact-us?product=${encodeURIComponent(product.name)}#enquiry`}>Enquire about this material <span aria-hidden="true">↗</span></Link></div>
  </article>
}
