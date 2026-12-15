import {createReadStream, existsSync} from 'node:fs'
import {resolve} from 'node:path'
import {createClient} from '@sanity/client'
import {fallbackData} from '../lib/fallback-data'
import {createOrderRanks} from './order-rank'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-11-30'
const token = process.env.SANITY_API_WRITE_TOKEN

if (!projectId || projectId === 'your-project-id' || !token) {
  throw new Error('Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in .env.local before running the seed.')
}

const client = createClient({projectId, dataset, apiVersion, token, useCdn: false})
const root = resolve(process.cwd())

async function uploadLocal(publicPath: string, filename: string) {
  const path = resolve(root, 'public', publicPath.replace(/^\//, ''))
  if (!existsSync(path)) throw new Error(`Missing migration asset: ${path}`)
  return client.assets.upload('image', createReadStream(path), {filename})
}

async function uploadRemote(url: string, filename: string) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Could not download ${url}: ${response.status}`)
  return client.assets.upload('image', Buffer.from(await response.arrayBuffer()), {filename})
}

function imageValue(asset: {_id: string}, alt: string, credit: string) {
  return {_type: 'image', asset: {_type: 'reference', _ref: asset._id}, alt, credit}
}

async function uploadProductPhotos(product: {id: string; photos?: Array<{url?: string; alt?: string; credit?: string}>}) {
  return Promise.all((product.photos || []).flatMap((photo, index) => photo.url ? [
    uploadLocal(photo.url, photo.url.split('/').pop() || `${product.id}-photo-${index + 1}.png`).then(asset => ({
      _key: `${product.id}-photo-${index + 1}`,
      ...imageValue(asset, photo.alt || `${product.id} product photo`, photo.credit || 'Product image'),
    })),
  ] : []))
}

const heroImages: Record<string, {url: string; alt: string; filename: string}> = {
  home: {url: 'https://images.unsplash.com/photo-1609867271967-a82f85c48531?auto=format&fit=crop&w=1800&q=84', alt: 'Illustrative contemporary tropical architecture with a pitched roof', filename: 'illustrative-home-architecture.jpg'},
  roofing: {url: 'https://images.unsplash.com/photo-1654848232800-20fbc9cdbc10?auto=format&fit=crop&w=1800&q=84', alt: 'Illustrative close view of contemporary roofing', filename: 'illustrative-roofing.jpg'},
  construction: {url: 'https://images.unsplash.com/photo-1609867271967-a82f85c48531?auto=format&fit=crop&w=1800&q=84', alt: 'Illustrative Kerala-inspired architecture', filename: 'illustrative-construction.jpg'},
  services: {url: 'https://images.unsplash.com/photo-1603901622056-0a5bee231395?auto=format&fit=crop&w=1800&q=84', alt: 'Illustrative building construction scene', filename: 'illustrative-services.jpg'},
  about: {url: 'https://images.unsplash.com/photo-1694521787673-28cbd8830ea5?auto=format&fit=crop&w=1800&q=84', alt: 'Illustrative modern architectural exterior', filename: 'illustrative-about.jpg'},
}

async function main() {
console.log('Uploading the transparent HMART logo…')
const logoAsset = await uploadLocal('/assets/hmart-logo-source.png', 'hmart-logo-source.png')
await client.createOrReplace({_id: 'siteSettings', _type: 'siteSettings', ...fallbackData.settings, logo: imageValue(logoAsset, 'HMART Building Solutions logo', 'Original HMART logo')})

console.log('Migrating page copy and SEO…')
for (const page of Object.values(fallbackData.pages)) {
  const hero = heroImages[page.pageId]
  const heroAsset = hero ? await uploadRemote(hero.url, hero.filename) : null
  await client.createOrReplace({
    _id: `page-${page.pageId}`, _type: 'pageContent', ...page,
    image: heroAsset ? imageValue(heroAsset, hero.alt, 'Illustrative stock photography') : undefined,
  })
}

console.log('Migrating roofing and cladding products…')
const roofingRanks = createOrderRanks(fallbackData.roofing.length)
for (const [index, product] of fallbackData.roofing.entries()) {
  const asset = product.image?.url ? await uploadLocal(product.image.url, product.image.url.split('/').pop() || `${product.id}.jpg`) : null
  const photos = await uploadProductPhotos(product)
  await client.createOrReplace({_id: product._id, _type: 'roofingProduct', name: product.name, slug: {_type: 'slug', current: product.id}, group: product.group, description: product.description, image: asset ? imageValue(asset, product.image?.alt || product.name, product.image?.credit || 'Source-site product image') : undefined, photos, orderRank: roofingRanks[index], order: product.order, hidden: false, sourcePath: product.sourcePath})
}

console.log('Migrating construction products…')
const constructionRanks = createOrderRanks(fallbackData.construction.length)
for (const [index, product] of fallbackData.construction.entries()) {
  const asset = product.image?.url ? await uploadLocal(product.image.url, product.image.url.split('/').pop() || `${product.id}.jpg`) : null
  const photos = await uploadProductPhotos(product)
  await client.createOrReplace({_id: product._id, _type: 'constructionProduct', name: product.name, slug: {_type: 'slug', current: product.id}, description: product.description, image: asset ? imageValue(asset, product.image?.alt || product.name, product.image?.credit || 'Source-site product image') : undefined, photos, orderRank: constructionRanks[index], order: product.order, hidden: false, sourcePath: product.sourcePath})
}

console.log('Migrating services…')
const serviceRanks = createOrderRanks(fallbackData.services.length)
for (const [index, service] of fallbackData.services.entries()) {
  await client.createOrReplace({_id: service._id, _type: 'service', name: service.name, slug: {_type: 'slug', current: service.id}, description: service.description, orderRank: serviceRanks[index], order: service.order, hidden: false})
}

const videoRanks = createOrderRanks(fallbackData.videos.length)
for (const [index, video] of fallbackData.videos.entries()) {
  await client.createOrReplace({_id: video._id, _type: 'video', title: video.title, youtubeUrl: video.youtubeUrl, description: video.description, placement: video.placement, orderRank: videoRanks[index], order: video.order, hidden: false})
}

console.log('Migrating the two illustrative supporting photographs…')
const gallery = [
  {id: 'gallery-home-support', title: 'Home service preview', placement: 'Home', url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=82', filename: 'illustrative-construction-work.jpg', alt: 'Illustrative construction work'},
  {id: 'gallery-services-process', title: 'Services process', placement: 'Services', url: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1400&q=82', filename: 'illustrative-site-review.jpg', alt: 'Illustrative construction professional reviewing work'},
]
const galleryRanks = createOrderRanks(gallery.length)
for (const [order, item] of gallery.entries()) {
  const asset = await uploadRemote(item.url, item.filename)
  await client.createOrReplace({_id: item.id, _type: 'galleryImage', title: item.title, placement: item.placement, image: imageValue(asset, item.alt, 'Illustrative stock photography'), caption: 'Illustrative stock photography', orderRank: galleryRanks[order], order, hidden: false})
}

console.log('Sanity migration complete. No blog posts were created because the source blog is empty.')
}

main().catch((error) => {
  console.error('Sanity migration failed.', error)
  process.exitCode = 1
})
