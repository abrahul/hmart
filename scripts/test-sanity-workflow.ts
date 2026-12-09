import {createReadStream} from 'node:fs'
import {resolve} from 'node:path'
import {createClient} from '@sanity/client'
import {encodeSignatureHeader} from '@sanity/webhook'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-11-30'
const token = process.env.SANITY_API_WRITE_TOKEN
if (!projectId || projectId === 'your-project-id' || !token) throw new Error('Sanity project ID and write token are required.')

const client = createClient({projectId, dataset, apiVersion, token, useCdn: false, perspective: 'published'})
const id = 'workflow-service-test'
const draftId = `drafts.${id}`
const title = 'CMS workflow verification service'
let assetId = ''

async function revalidate() {
  const base = process.env.SANITY_WORKFLOW_TEST_URL
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!base || !secret) return
  const body = JSON.stringify({_id: id, _type: 'service'})
  const signature = await encodeSignatureHeader(body, Date.now(), secret)
  const response = await fetch(new URL('/api/revalidate', base), {method: 'POST', headers: {'content-type': 'application/json', 'sanity-webhook-signature': signature}, body})
  if (!response.ok) throw new Error(`Revalidation failed: ${response.status} ${await response.text()}`)
}

async function publishedDescription() {
  return client.fetch<string | null>('*[_type == "service" && _id == $id][0].description', {id})
}

async function main() {
try {
  console.log('1/5 Uploading a test service photo and creating a Studio draft…')
  const asset = await client.assets.upload('image', createReadStream(resolve(process.cwd(), 'public/assets/products/roofing-cladding.jpg')), {filename: 'cms-workflow-test.jpg'})
  assetId = asset._id
  const baseDocument = {_type: 'service', name: title, slug: {_type: 'slug', current: 'cms-workflow-verification'}, description: 'Initial workflow verification copy.', image: {_type: 'image', asset: {_type: 'reference', _ref: asset._id}, alt: 'Temporary cladding image used to verify the CMS workflow', credit: 'Workflow test image'}, order: 999, hidden: false}
  await client.createOrReplace({_id: draftId, ...baseDocument})

  console.log('2/5 Publishing it and checking the published perspective…')
  await client.transaction().createOrReplace({_id: id, ...baseDocument}).delete(draftId).commit()
  await revalidate()
  if (await publishedDescription() !== 'Initial workflow verification copy.') throw new Error('Published service was not queryable.')

  console.log('3/5 Editing the service as a draft…')
  const edited = {...baseDocument, description: 'Edited workflow verification copy.'}
  await client.createOrReplace({_id: draftId, ...edited})
  if (await publishedDescription() !== 'Initial workflow verification copy.') throw new Error('Draft edit leaked into the published site.')

  console.log('4/5 Publishing the edit and checking it…')
  await client.transaction().createOrReplace({_id: id, ...edited}).delete(draftId).commit()
  await revalidate()
  if (await publishedDescription() !== 'Edited workflow verification copy.') throw new Error('Edited service was not published.')

  console.log('5/5 Unpublishing it and confirming it disappears…')
  await client.transaction().createOrReplace({_id: draftId, ...edited}).delete(id).commit()
  await revalidate()
  if (await publishedDescription() !== null) throw new Error('Unpublished service is still visible to published queries.')
  console.log('PASS create → photo upload → publish → edit → publish → unpublish')
} finally {
  await client.delete(draftId).catch(() => undefined)
  await client.delete(id).catch(() => undefined)
  if (assetId) await client.delete(assetId).catch(() => undefined)
}
}

main().catch((error) => {
  console.error('Sanity workflow verification failed.', error)
  process.exitCode = 1
})
