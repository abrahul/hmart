import Image from 'next/image'
import type {CmsImage as CmsImageType} from '@/lib/types'

export function CmsImage({image, fallback, fallbackAlt, priority = false, loading, sizes = '100vw', className}: {image?: CmsImageType; fallback?: string; fallbackAlt: string; priority?: boolean; loading?: 'eager' | 'lazy'; sizes?: string; className?: string}) {
  const src = image?.url || fallback
  if (!src) return null
  return <Image className={className} src={src} width={image?.width || 1600} height={image?.height || 1000} alt={image?.alt || fallbackAlt} priority={priority} loading={loading} sizes={sizes} />
}
