import Link from 'next/link'
import {Suspense} from 'react'
import {describePost, formatDate} from '@/lib/text'
import {type FetchOptions, getFetchOptions, CONTENT_CACHE_TAG, sanityFetch} from '@/sanity/live'
import {PAGE_NAV_QUERY, POST_INDEX_QUERY} from '@/sanity/queries'

export default function Home() {
  return (
    <main className="mx-auto max-w-[var(--calm-measure)] px-4 py-16 sm:py-24">
      <Suspense fallback={null}>
        <PageNav />
      </Suspense>
      <h1 className="mb-12 font-prose text-[2.25rem] leading-tight font-medium text-balance">Posts</h1>
      <Suspense fallback={<IndexPlaceholder />}>
        <PostIndex />
      </Suspense>
    </main>
  )
}

async function PostIndex() {
  const posts = await getPostIndex(await getFetchOptions())

  if (posts.length === 0) {
    return <p className="text-ink-muted">Nothing published yet.</p>
  }

  return (
    <ol className="grid gap-10">
      {posts.map((post) => {
        const description = describePost(post.excerpt, post.opening)
        const date = formatDate(post.publishedAt)
        return (
          <li key={post._id}>
            <Link href={`/posts/${post.slug}`} className="group block">
              {date && <p className="mb-1 font-ui text-sm text-ink-muted">{date}</p>}
              <h2 className="font-prose text-2xl leading-snug font-semibold text-balance group-hover:text-accent">
                {post.title || 'Untitled'}
              </h2>
              {description && <p className="mt-2 font-prose text-lg text-ink-muted text-pretty">{description}</p>}
            </Link>
          </li>
        )
      })}
    </ol>
  )
}

/** The site's Pages (About…), above the Posts. Nothing is shown until one is published. */
async function PageNav() {
  const pages = await getPageNav(await getFetchOptions())
  if (pages.length === 0) return null

  return (
    <nav aria-label="Pages" className="mb-10">
      <ul className="flex flex-wrap gap-x-6 gap-y-2 font-ui text-sm text-ink-muted">
        {pages.map((page) => (
          <li key={page._id}>
            <Link href={`/${page.slug}`} className="hover:text-ink">
              {page.title || 'Untitled'}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

async function getPageNav({perspective, stega}: FetchOptions) {
  'use cache'
  const {data} = await sanityFetch({
    query: PAGE_NAV_QUERY,
    perspective,
    stega,
    tags: [CONTENT_CACHE_TAG],
  })
  return data
}

async function getPostIndex({perspective, stega}: FetchOptions) {
  'use cache'
  const {data} = await sanityFetch({
    query: POST_INDEX_QUERY,
    perspective,
    stega,
    tags: [CONTENT_CACHE_TAG],
  })
  return data
}

function IndexPlaceholder() {
  return (
    <div aria-hidden className="grid gap-10">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-24 rounded-[var(--calm-radius-large)] bg-surface opacity-60" />
      ))}
    </div>
  )
}
