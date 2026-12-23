import {additionalHomeCategories, company, constructionProducts, roofingProducts, services, site, videos} from '@/content/site-content.mjs'
import type {CmsImage, PageContent, Product, Service, SiteData, WebsiteVideo} from './types'
import {defaultThemeId} from './themes'
import {defaultDesignId} from './designs'

export {additionalHomeCategories, company, videos}

type LegacyImageItem = {id: string; name: string; group?: string; image: string | null; width?: number; height?: number; photos?: {image: string; width?: number; height?: number; alt?: string; credit?: string}[]; description: string; source: string}

const image = (item: {image: string | null; name?: string; alt?: string; credit?: string; width?: number; height?: number}): CmsImage | undefined => item.image ? ({url: item.image, alt: item.alt || `Source-site product image for ${item.name}`, credit: item.credit || 'Source-site product image', width: item.width, height: item.height}) : undefined
const photos = (items?: LegacyImageItem['photos']): CmsImage[] | undefined => items?.flatMap(item => {
  const mapped = image(item)
  return mapped ? [mapped] : []
})

const roofing: Product[] = (roofingProducts as LegacyImageItem[]).map((item, order) => ({_id: `roofing-${item.id}`, id: item.id, name: item.name, group: item.group, description: item.description, image: image(item), photos: photos(item.photos), order, sourcePath: item.source}))
const construction: Product[] = (constructionProducts as LegacyImageItem[]).map((item, order) => ({_id: `construction-${item.id}`, id: item.id, name: item.name, description: item.description, image: image(item), photos: photos(item.photos), order, sourcePath: item.source}))
const serviceItems: Service[] = services.map((item, order) => ({_id: `service-${item.id}`, id: item.id, name: item.name, description: item.description, order}))
const videoItems: WebsiteVideo[] = videos.map((item) => ({...item, placement: item.placement as WebsiteVideo['placement']}))

const pages: Record<string, PageContent> = {
  home: {pageId: 'home', eyebrow: 'Roofing · Cladding · Construction', heading: 'Materials for a better-built Kerala.', description: 'Roofing, cladding and construction materials supported by site understanding, product guidance and project services.', primaryButton: {label: 'Explore materials', href: '/roofing-materials'}, secondaryButton: {label: 'Start an enquiry', href: '/contact-us#enquiry'}, seoTitle: 'HMART Building Solutions | Roofing & Construction Materials', seoDescription: 'Roofing, cladding and construction materials with site guidance, supply and installation support from HMART, based in Kerala.', sections: [
    {_key: 'home-intro', key: 'intro', eyebrow: 'Based in Kerala', heading: 'One considered source for the building envelope and the materials beneath it.', buttonLabel: 'Meet HMART', buttonHref: '/about-us'},
    {_key: 'home-categories', key: 'categories', eyebrow: 'Browse by need', heading: 'From roofline to foundation.', description: 'Explore the verified source range, then carry a chosen material directly into a project enquiry.'},
    {_key: 'home-services', key: 'services', eyebrow: 'Beyond supply', heading: 'Support shaped around the site.', buttonLabel: 'Explore services', buttonHref: '/services'},
    {_key: 'home-why', key: 'why', eyebrow: 'Why enquire with HMART', heading: 'Bring the project context to the material decision.', description: "HMART's source site describes support from site inspection and product selection through material supply, installation, renovation and waterproofing.", buttonLabel: 'Prepare a project enquiry', buttonHref: '/contact-us#enquiry'},
  ]},
  roofing: {pageId: 'roofing', eyebrow: 'Roofing & cladding materials', heading: "The building's first line.", description: "Browse HMART's verified roofing, cladding, decking and panel range. Product images below are migrated from the source website.", seoTitle: 'Roofing & Cladding Materials | HMART Building Solutions', seoDescription: 'Browse HMART roofing sheets, shingles, cladding, decking, cement panels and boards, with product guidance and enquiry support.', sections: [
    {_key: 'roof-catalogue', key: 'catalogue', eyebrow: 'Material catalogue', heading: 'Roofing, cladding & panels.', description: 'Filter by category. Availability, profiles, dimensions, colours and manufacturer documentation should be confirmed for your project.'},
    {_key: 'roof-video', key: 'videos', eyebrow: 'From the source website', heading: 'Materials in motion.', description: 'Relevant HMART source videos retained without autoplay.'},
  ]},
  construction: {pageId: 'construction', eyebrow: 'Construction materials', heading: 'Build from a sound base.', description: 'The core source range includes masonry, reinforcement, temporary support, sand, aggregates and cement.', seoTitle: 'Construction Materials | HMART Building Solutions', seoDescription: 'Browse HMART bricks, AAC blocks, TMT bars, casuarina poles, sand, aggregates and cement from HMART, based in Kerala.', sections: [
    {_key: 'construction-catalogue', key: 'catalogue', eyebrow: 'Verified source range', heading: 'Core construction materials.', description: 'The source Hollow Bricks and AAC descriptions were incorrectly assigned. The replacement identifies the products honestly and leaves exact specifications for confirmation.'},
    {_key: 'construction-extra', key: 'additional', eyebrow: 'Also listed on the source Home page', heading: 'Additional categories, kept in view.', description: "HMART's Home page names these categories but provides no dedicated descriptions or product imagery. Confirm the current range when enquiring."},
    {_key: 'construction-videos', key: 'videos', eyebrow: 'Materials in motion', heading: 'Construction videos.', description: 'Product and project videos published by HMART, presented without autoplay.'},
  ]},
  services: {pageId: 'services', eyebrow: 'Services', heading: 'From site reading to execution.', description: "HMART's source scope connects material selection and supply with roofing, construction support, waterproofing and documentation.", seoTitle: 'Roofing, Waterproofing & Construction Services | HMART', seoDescription: 'Explore HMART site inspection, roofing installation, material supply, renovation, waterproofing, planning and documentation support.', sections: [
    {_key: 'service-list', key: 'services', eyebrow: 'Source-verified scope', heading: 'Four connected service areas.', description: 'Final deliverables, timelines, site conditions and product requirements are confirmed directly for each project.'},
    {_key: 'service-process', key: 'process', eyebrow: 'A practical project path', heading: 'Start with context.'},
    {_key: 'service-note', key: 'note', eyebrow: 'Important scope note', heading: 'Planning, drawings and approvals are mentioned on the source site.', description: 'The exact documentation service — especially statutory approval work — should be confirmed with HMART before it is represented as a guaranteed deliverable.', buttonLabel: 'Discuss documentation', buttonHref: '/contact-us?service=Planning%20%26%20Documentation#enquiry'},
  ]},
  contact: {pageId: 'contact', eyebrow: 'Contact HMART', heading: 'Begin with the project details.', description: 'Call, email or prepare a structured WhatsApp enquiry for review.', seoTitle: 'Contact HMART Building Solutions | Kerala', seoDescription: 'Call, email or prepare a WhatsApp project enquiry for HMART Building Solutions, based in Kerala.', sections: [{_key: 'contact-enquiry', key: 'enquiry', eyebrow: 'Project enquiry', heading: 'Prepare a useful first message.', description: 'The form builds a WhatsApp message containing your name, required service, location and project details. You can review and edit it before opening WhatsApp.'}]},
  about: {pageId: 'about', eyebrow: 'About HMART', heading: 'A connected view of building.', description: 'HMART Building Solutions brings material supply, product guidance and project support together as a sister concern of three Kooraveettil businesses.', seoTitle: 'About HMART Building Solutions | Kooraveettil Sister Concern', seoDescription: 'Learn about HMART Building Solutions, its Kooraveettil sister concerns, mission, vision and building-material focus.', sections: [
    {_key: 'about-story', key: 'story', eyebrow: 'Company background', heading: 'Roofing and construction materials, considered together.', description: company.intro},
    {_key: 'about-sisters', key: 'sisters', eyebrow: 'Sister concerns', heading: 'A broader building perspective.'},
    {_key: 'about-mission', key: 'mission', eyebrow: 'Mission', heading: 'Dependable materials. Informed support.', description: company.mission},
    {_key: 'about-vision', key: 'vision', eyebrow: 'Vision', heading: 'A trusted source for considered building.', description: company.vision},
  ]},
  gallery: {pageId: 'gallery', eyebrow: 'HMART gallery', heading: 'Materials, details and work in view.', description: 'A visual collection of materials, site work and project details published by HMART.', seoTitle: 'Project Gallery | HMART Building Solutions', seoDescription: 'Explore HMART Building Solutions project, material and site-work imagery from across Kerala.'},
  blog: {pageId: 'blog', eyebrow: 'HMART Journal', heading: 'Practical material guidance, coming soon.', description: 'The source Blog contains no published posts. This page is ready to support verified roofing, cladding and construction guidance when HMART provides it.', seoTitle: 'HMART Journal | Building Material Guides', seoDescription: 'The HMART journal is ready for future roofing, cladding and construction-material guidance. No articles are currently published.'},
}

export const fallbackData: SiteData = {
  settings: {theme: defaultThemeId, design: defaultDesignId, businessName: site.name, phone: site.phone, phoneHref: site.phoneHref, whatsapp: site.whatsapp, email: site.email, socialLinks: site.socialLinks},
  pages, roofing, construction, services: serviceItems, videos: videoItems,
  gallery: [
    {_id: 'gallery-home-support', title: 'Construction work placeholder', placement: 'Home', caption: 'Temporary gallery placeholder for construction work.', order: 0, image: {url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=82', alt: 'Illustrative construction work', credit: 'Temporary stock placeholder'}},
    {_id: 'gallery-services-process', title: 'Site review placeholder', placement: 'Services', caption: 'Temporary gallery placeholder for site review and project support.', order: 1, image: {url: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1400&q=82', alt: 'Illustrative construction professional reviewing work', credit: 'Temporary stock placeholder'}},
    {_id: 'gallery-placeholder-roofing', title: 'Roofing material placeholder', placement: 'Gallery', caption: 'Temporary gallery placeholder for roofing materials.', order: 2, image: {url: '/assets/products/roofing-shingles.jpg', alt: 'Roofing shingles material sample', credit: 'Temporary product placeholder'}},
    {_id: 'gallery-placeholder-cladding', title: 'Cladding placeholder', placement: 'Gallery', caption: 'Temporary gallery placeholder for exterior cladding.', order: 3, image: {url: '/assets/products/roofing-cladding.jpg', alt: 'Exterior cladding material sample', credit: 'Temporary product placeholder'}},
    {_id: 'gallery-placeholder-stone-coated', title: 'Stone-coated roofing placeholder', placement: 'Gallery', caption: 'Temporary gallery placeholder for stone-coated roofing.', order: 4, image: {url: '/assets/products/roofing-stone-coated.jpg', alt: 'Stone-coated roofing material sample', credit: 'Temporary product placeholder'}},
    {_id: 'gallery-placeholder-masonry', title: 'Masonry placeholder', placement: 'Gallery', caption: 'Temporary gallery placeholder for construction materials.', order: 5, image: {url: '/assets/products/construction-aac-bricks.jpg', alt: 'AAC brick construction material sample', credit: 'Temporary product placeholder'}},
  ],
  posts: [],
}
