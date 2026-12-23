export type CmsImage = {url?: string; alt?: string; credit?: string; width?: number; height?: number}
export type SiteSettings = {
  theme?: string | null;
  design?: string | null;
  businessName: string; logo?: CmsImage; phone: string; phoneHref: string; whatsapp: string;
  email: string; socialLinks?: {label: string; url: string}[]
}
export type PageSection = {_key?: string; key: string; eyebrow?: string; heading?: string; description?: string; buttonLabel?: string; buttonHref?: string; hidden?: boolean}
export type PageContent = {
  pageId: string; eyebrow?: string; heading: string; description: string; image?: CmsImage;
  primaryButton?: {label?: string; href?: string}; secondaryButton?: {label?: string; href?: string};
  sections?: PageSection[]; seoTitle?: string; seoDescription?: string; seoImage?: CmsImage
}
export type Product = {_id: string; id: string; name: string; group?: string; description: string; image?: CmsImage; photos?: CmsImage[]; order: number; sourcePath?: string}
export type Service = {_id: string; id: string; name: string; description: string; image?: CmsImage; order: number}
export type BlogPost = {_id: string; title: string; slug: string; excerpt: string; image?: CmsImage; author?: string; publishedAt?: string; body?: unknown[]; seoTitle?: string; seoDescription?: string}
export type GalleryItem = {_id: string; title: string; placement: string; image: CmsImage; caption?: string; order: number}
export type WebsiteVideo = {_id: string; title: string; youtubeUrl: string; description?: string; placement: 'roofing' | 'construction' | 'gallery'; order: number}
export type SiteData = {settings: SiteSettings; pages: Record<string, PageContent>; roofing: Product[]; construction: Product[]; services: Service[]; videos: WebsiteVideo[]; gallery: GalleryItem[]; posts: BlogPost[]}
