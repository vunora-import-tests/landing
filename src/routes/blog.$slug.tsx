/* eslint-disable */
// Added by Vunora: your blog post page. You can edit this file.
import { createFileRoute, notFound } from "@tanstack/react-router"
import { loadPost, type VunoraPost } from "../lib/vunora"
import { VunoraRichText } from "../lib/VunoraRichText"
import styles from "./VunoraBlog.module.css"

const BLOG_PATH = "/blog"
const FEED = "post"

const DATE_LOCALE = "es"

function postDate(value: unknown): string {
  if (typeof value !== 'string' || !value) return ''
  const d = new Date(value)
  return Number.isNaN(d.getTime())
    ? ''
    : d.toLocaleDateString(DATE_LOCALE, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
}

function coverImage(value: unknown): { url: string; alt: string } | null {
  if (!value || typeof value !== 'object') return null
  const v = value as { url?: unknown; alt?: unknown }
  return typeof v.url === 'string' && v.url ? { url: v.url, alt: typeof v.alt === 'string' ? v.alt : '' } : null
}

function authorNames(value: unknown): string {
  if (!Array.isArray(value)) return ''
  const names: string[] = []
  for (const a of value) {
    const name = a && typeof a === 'object' ? (a as { name?: unknown }).name : null
    if (typeof name === 'string' && name.trim()) names.push(name.trim())
  }
  return names.join(', ')
}

/** What the post tells search engines, such as "noindex, follow" when its author hid it. None for the default. */
function searchRobots(meta: unknown): string | undefined {
  const value = meta && typeof meta === 'object' ? (meta as { robots?: unknown }).robots : null
  const robots = typeof value === 'string' ? value.trim() : ''
  return robots && robots.replace(/\s+/g, '').toLowerCase() !== 'index,follow' ? robots : undefined
}

/** An image address search engines can fetch from anywhere: a full http or https one. */
function absoluteUrl(url: string | undefined): string | undefined {
  const lower = (url ?? '').toLowerCase()
  return lower.startsWith('https://') || lower.startsWith('http://') ? url : undefined
}

/**
 * The post as search engines read it (schema.org BlogPosting), as the text of a
 * JSON-LD script: its title, publish date, authors and cover image, each only
 * when the post has one. None for a post with no title.
 */
function postJsonLd(post: { [key: string]: unknown }): string | undefined {
  const title = post['title']
  const headline = typeof title === 'string' ? title.trim() : ''
  if (!headline) return undefined
  const data: { [key: string]: unknown } = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline }
  const published = post['publishedAt']
  if (typeof published === 'string' && published && !Number.isNaN(new Date(published).getTime())) {
    data['datePublished'] = published
  }
  const people: { '@type': string; name: string }[] = []
  const authors = post['populatedAuthors']
  if (Array.isArray(authors)) {
    for (const a of authors) {
      const name = a && typeof a === 'object' ? (a as { name?: unknown }).name : null
      if (typeof name === 'string' && name.trim()) people.push({ '@type': 'Person', name: name.trim() })
    }
  }
  if (people.length) data['author'] = people
  const meta = post['meta']
  const shareImage = meta && typeof meta === 'object' ? (meta as { image?: unknown }).image : null
  const image = absoluteUrl(coverImage(post['heroImage'])?.url) ?? absoluteUrl(coverImage(shareImage)?.url)
  if (image) data['image'] = [image]
  // A "<" in a value could end the script tag early.
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

/** The post as text. No such post is the site's own 404. When Vunora cannot answer, the page below says so. */
async function loadPostText(slug: string): Promise<string> {
  const post = await loadPost(slug, { type: FEED })
  if (!post) throw notFound()
  return JSON.stringify(post)
}

function postHead(loaded: unknown) {
  if (typeof loaded !== 'string') return {}
  const post = JSON.parse(loaded) as VunoraPost
  const robots = searchRobots(post['meta'])
  const jsonLd = postJsonLd(post)
  return {
    meta: [
      { title: post.title ?? post.slug },
      ...(post.description ? [{ name: 'description', content: post.description }] : []),
      ...(robots ? [{ name: 'robots', content: robots }] : []),
    ],
    scripts: jsonLd ? [{ type: 'application/ld+json', children: jsonLd }] : [],
  }
}

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore -- Vunora added this route; TanStack Router lists it in routeTree.gen.ts on the next dev or build run.
export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }: { params: { slug: string } }) => loadPostText(params.slug),
  head: ({ loaderData }: { loaderData?: unknown }) => postHead(loaderData),
  errorComponent: VunoraBlogPostUnavailable,
  component: VunoraBlogPostPage,
})

function VunoraBlogPostUnavailable() {
  return (
    <>
      <div className={styles['vunoraBlog']}>
        <div className={"mx-auto max-w-6xl px-5"}>
          <p>This post is not available right now. Please try again in a few minutes.</p>
          <p>
            <a href={BLOG_PATH}>Back to all posts</a>
          </p>
        </div>
      </div>
    </>
  )
}

function VunoraBlogPostPage() {
  const post = JSON.parse(Route.useLoaderData() as unknown as string) as VunoraPost
  const cover = coverImage(post['heroImage'])
  const authors = authorNames(post['populatedAuthors'])
  return (
    <>
      <div className={styles['vunoraBlog']}>
        <div className={"mx-auto max-w-6xl px-5"}>
          <article>
            <h1 className={"mt-3 font-display text-5xl font-extrabold leading-[1.05] sm:text-6xl"}>{post.title ?? post.slug}</h1>
            {postDate(post.publishedAt) ? <time dateTime={String(post.publishedAt)}>{postDate(post.publishedAt)}</time> : null}
            {authors ? <p>By {authors}</p> : null}
            {cover ? <img src={cover.url} alt={cover.alt} /> : null}
            <VunoraRichText value={post['content']} fallback={post.description ? <p>{post.description}</p> : null} />
          </article>
          <p>
            <a href={BLOG_PATH}>Back to all posts</a>
          </p>
        </div>
      </div>
    </>
  )
}
