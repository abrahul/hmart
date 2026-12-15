import {createClient} from '@sanity/client'
import {createOrderRanks} from './order-rank'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-11-30'
const token = process.env.SANITY_API_WRITE_TOKEN

if (!projectId || projectId === 'your-project-id' || !token) {
  throw new Error('Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in .env.local before migrating order ranks.')
}

const client = createClient({projectId, dataset, apiVersion, token, useCdn: false})
const orderedTypes = ['service', 'roofingProduct', 'constructionProduct', 'video', 'galleryImage']

async function main() {
  for (const type of orderedTypes) {
    const documents = await client.fetch<Array<{_id: string}>>(
      '*[_type == $type] | order(order asc, _createdAt asc){_id}',
      {type},
      {perspective: 'raw'},
    )
    if (!documents.length) continue

    const ranks = createOrderRanks(documents.length)
    let transaction = client.transaction()
    documents.forEach((document, index) => {
      transaction = transaction.patch(document._id, {set: {orderRank: ranks[index]}})
    })
    await transaction.commit({visibility: 'async', tag: 'hmart.migrate-order-ranks'})
    console.log(`Added drag-and-drop ranks to ${documents.length} ${type} documents.`)
  }
}

main().catch((error) => {
  console.error('Order-rank migration failed.', error)
  process.exitCode = 1
})
