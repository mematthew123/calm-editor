import {parseBody} from 'next-sanity/webhook'
import {revalidateTag} from 'next/cache'
import {type NextRequest, NextResponse} from 'next/server'
import {CONTENT_CACHE_TAG} from '@/sanity/live'

/**
 * Called by a Sanity webhook whenever a Post or a Page is published, changed or unpublished, so the
 * Reading Site updates even when nobody has it open. The signature proves the call is Sanity's.
 */
/** The document types the Reading Site shows. Keep the webhook's filter in step (see the README). */
const CONTENT_TYPES = ['post', 'page']

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) {
    return NextResponse.json({message: 'SANITY_REVALIDATE_SECRET is not set'}, {status: 500})
  }

  // Waits for the Content Lake to be consistent, so the next render sees the published change.
  const {isValidSignature, body} = await parseBody<{_type?: string}>(request, secret)
  if (!isValidSignature) {
    return NextResponse.json({message: 'Invalid signature'}, {status: 401})
  }
  if (!body?._type || !CONTENT_TYPES.includes(body._type)) {
    return NextResponse.json({revalidated: false, reason: 'Not a Post or a Page'})
  }

  // Expire now: the next reader gets the fresh page rather than one more stale view.
  revalidateTag(CONTENT_CACHE_TAG, {expire: 0})
  return NextResponse.json({revalidated: true, tag: CONTENT_CACHE_TAG})
}
