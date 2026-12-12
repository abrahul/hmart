import {createReadStream} from 'node:fs'
import {join} from 'node:path'
import {createClient} from '@sanity/client'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-11-30'
const token = process.env.SANITY_API_WRITE_TOKEN

if (!projectId || !token) throw new Error('Sanity project ID and write token are required.')

const client = createClient({projectId, dataset, apiVersion, token, useCdn: false})
const examples = [
  {
    key: 'cement-stacked-bags-example',
    filename: 'construction-cement-stacked-bags.png',
    alt: 'Stacked unbranded cement bags on a pallet in a building-material warehouse',
  },
  {
    key: 'cement-powder-detail-example',
    filename: 'construction-cement-powder-detail.png',
    alt: 'Close-up of dry grey cement powder beside a masonry trowel and an unbranded bag',
  },
]

async function main() {
  if (process.argv.includes('--verify-only')) {
    const verification = await client.fetch<{
      name?: string
      photos?: Array<{_key?: string; credit?: string; url?: string}>
    } | null>(`*[_id == "construction-cement"][0]{name,photos[]{_key,credit,"url":asset->url}}`)
    console.log(JSON.stringify({
      name: verification?.name,
      photoCount: verification?.photos?.length || 0,
      photos: verification?.photos?.map(photo => ({key: photo._key, hasUrl: Boolean(photo.url), credit: photo.credit})) || [],
    }))
    return
  }

  const product = await client.fetch<{
    _id: string
    photos?: Array<{_key?: string; [key: string]: unknown}>
  } | null>(`*[_type == "constructionProduct" && slug.current == "cement" && !(_id in path("drafts.**"))][0]{_id,photos}`)

  if (!product) throw new Error('Published Cement construction product was not found.')

  const uploadedPhotos = []
  for (const example of examples) {
    const filePath = join(process.cwd(), 'public', 'assets', 'products', example.filename)
    const asset = await client.assets.upload('image', createReadStream(filePath), {filename: example.filename})
    uploadedPhotos.push({
      _key: example.key,
      _type: 'image',
      asset: {_type: 'reference', _ref: asset._id},
      alt: example.alt,
      credit: 'Illustrative cement product photo',
    })
  }

  const exampleKeys = new Set(examples.map(example => example.key))
  const existingPhotos = (product.photos || []).filter(photo => !photo._key || !exampleKeys.has(photo._key))
  await client.patch(product._id).set({photos: [...existingPhotos, ...uploadedPhotos]}).commit()

  console.log(JSON.stringify({productId: product._id, added: uploadedPhotos.length, totalPhotos: existingPhotos.length + uploadedPhotos.length}))
}

main().catch(error => {
  console.error(error)
  process.exitCode = 1
})
