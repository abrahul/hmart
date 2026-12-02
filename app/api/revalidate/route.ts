import {isValidSignature, SIGNATURE_HEADER_NAME} from '@sanity/webhook'
import {revalidatePath, revalidateTag} from 'next/cache'
import {NextResponse} from 'next/server'

export const runtime = 'nodejs'

const paths = ['/', '/roofing-materials', '/construction-materials', '/services', '/contact-us', '/about-us', '/blog']

export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) return NextResponse.json({ok: false, error: 'Revalidation is not configured.'}, {status: 503})

  const signature = request.headers.get(SIGNATURE_HEADER_NAME)
  const body = await request.text()
  if (!signature || !(await isValidSignature(body, signature, secret))) {
    return NextResponse.json({ok: false, error: 'Invalid webhook signature.'}, {status: 401})
  }

  try {
    JSON.parse(body)
  } catch {
    return NextResponse.json({ok: false, error: 'Invalid JSON payload.'}, {status: 400})
  }

  revalidateTag('sanity-content', 'max')
  for (const path of paths) revalidatePath(path)
  return NextResponse.json({ok: true, revalidated: paths})
}
