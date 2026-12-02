import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {Suspense} from 'react'
import {Prose} from '@/components/Prose'
import {describePost} from '@/lib/text'
import {
  CONTENT_CACHE_TAG,
  type FetchOptions,
  getFetchOptions,
  sanityFetch,
  sanityFetchMetadata,
  sanityFetchStaticParams,
} from '@/sanity/live'
import {PAGE_METADATA_QUERY, PAGE_QUERY, PAGE_SLUGS_QUERY} from '@/sanity/queries'

/** A Page (About…), read at /<slug>. Posts are at /posts/<slug>. */
export async function generateStaticParams() {
  const slugs = await sanityFetchStaticParams({query: PAGE_SLUGS_QUERY})
  // Cache Components needs at least one param; this one simply 404s.
  return slugs.length > 0 ? slugs.flatMap(({slug}) => (slug ? [{slug}] : [])) : [{slug: '__no-pages__'}]
}

export async function generateMetadata({params}: PageProps<'/[slug]'>): Promise<Metadata> {
  const [{slug}, {perspective}] = await Promise.all([params, getFetchOptions()])
  const page = await sanityFetchMetadata({query: PAGE_METADATA_QUERY, params: {slug}, perspective})
  if (!page) return {}

  const description = describePost(page.description, page.opening)

  return {
    title: page.title ?? undefined,
    description,
    alternates: {canonical: `/${page.slug}`},
    openGraph: {type: 'website', title: page.title ?? undefined, description},
  }
}

export default function Page({params}: PageProps<'/[slug]'>) {
  // Params are awaited inside Suspense so a newly published Page gets the page shell immediately.
  return (
    <main className="mx-auto max-w-[var(--calm-measure)] px-4 py-16 sm:py-24">
      <Suspense fallback={<PagePlaceholder />}>
        <PageRoute params={params} />
      </Suspense>
    </main>
  )
}

async function PageRoute({params}: Pick<PageProps<'/[slug]'>, 'params'>) {
  const [{slug}, options] = await Promise.all([params, getFetchOptions()])
  const page = await getPage(slug, options)
  if (!page) notFound()

  return (
    <article>
      <header className="mb-12">
        <Link href="/" className="font-ui text-sm text-ink-muted hover:text-ink">
          ← All Posts
        </Link>
        <h1 className="mt-10 font-prose text-[2.8125rem] leading-tight font-medium text-balance">
          {page.title || 'Untitled'}
        </h1>
      </header>
      <Prose value={page.body ?? []} />
    </article>
  )
}

async function getPage(slug: string, {perspective, stega}: FetchOptions) {
  'use cache'
  const {data} = await sanityFetch({
    query: PAGE_QUERY,
    params: {slug},
    perspective,
    stega,
    tags: [CONTENT_CACHE_TAG],
  })
  return data
}

function PagePlaceholder() {
  return (
    <div aria-hidden className="grid gap-6">
      <div className="h-14 rounded-[var(--calm-radius-large)] bg-surface opacity-60" />
      <div className="h-64 rounded-[var(--calm-radius-large)] bg-surface opacity-60" />
    </div>
  )
}
