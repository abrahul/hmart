import {createClient} from '@sanity/client'
import {fallbackData} from '../lib/fallback-data'
import {createOrderRanks} from './order-rank'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-11-30'
const token = process.env.SANITY_API_WRITE_TOKEN

if (!projectId || projectId === 'your-project-id' || !token) {
  throw new Error('Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in .env.local before seeding videos.')
}

const client = createClient({projectId, dataset, apiVersion, token, useCdn: false})

async function main() {
  const ranks = createOrderRanks(fallbackData.videos.length)
  for (const [index, video] of fallbackData.videos.entries()) {
    await client.createOrReplace({_id: video._id, _type: 'video', title: video.title, youtubeUrl: video.youtubeUrl, description: video.description, placement: video.placement, orderRank: ranks[index], order: video.order, hidden: false})
  }
  console.log(`Published ${fallbackData.videos.length} video records to Sanity.`)
}

main().catch((error) => {
  console.error('Video migration failed.', error)
  process.exitCode = 1
})
