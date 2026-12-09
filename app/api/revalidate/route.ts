import {isValidSignature, SIGNATURE_HEADER_NAME} from '@sanity/webhook'
import {revalidatePath, revalidateTag} from 'next/cache'
import {NextResponse} from 'next/server'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) return NextResponse.json({ok: false, error: 'Revalidation is not configured.'}, {status: 503})

  const signature = request.headers.get(SIGNATURE_HEADER_NAME)
  const body = await request.text()
  if (!signature || !(await isValidSignature(body, signature, secret))) {
    return NextResponse.json({ok: false, error: 'Invalid webhook signature.'}, {status: 401})
  }

  let payload: {_id?: string; _type?: string}
  try {
    payload = JSON.parse(body)
  } catch {
    return NextResponse.json({ok: false, error: 'Invalid JSON payload.'}, {status: 400})
  }

  // A webhook should make the next request block for fresh CMS data instead of
  // rebuilding a page from a stale-while-revalidate Sanity response.
  revalidateTag('sanity-content', {expire: 0})
  revalidatePath('/', 'layout')

  return NextResponse.json({
    ok: true,
    revalidated: 'all site routes',
    document: {id: payload._id, type: payload._type},
  })
}
