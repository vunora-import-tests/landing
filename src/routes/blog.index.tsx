/* eslint-disable */
// Added by Vunora: your blog list. You can edit this file.
import { createFileRoute } from "@tanstack/react-router"
import { fetchTerms, vunoraLoadPosts, type VunoraPost, type VunoraTerm } from "../lib/vunora"
import styles from "./VunoraBlog.module.css"
import { fetchPage, useFields, useVunoraEditScope } from "../lib/vunora"

const BLOG_PATH = "/blog"
const BLOG_TITLE = "Blog"
const FEED = "post"
const PAGE_SIZE = 12
const FILTERS: { param: string; label: string; taxonomy: string }[] = [{"param":"category","label":"Category","taxonomy":"category"},{"param":"tag","label":"Tag","taxonomy":"tag"}]

type Query = { [key: string]: string | string[] | undefined }

function firstValue(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? ''
}

/** The list's address with these choices, so a filter or page is a plain link. */
function listHref(picked: { [param: string]: string }, page: number): string {
  const parts: string[] = []
  for (const f of FILTERS) {
    const v = picked[f.param]
    if (v) parts.push(encodeURIComponent(f.param) + '=' + encodeURIComponent(v))
  }
  if (page > 1) parts.push('page=' + String(page))
  return parts.length ? BLOG_PATH + '?' + parts.join('&') : BLOG_PATH
}

function readQuery(query: Query): { page: number; picked: { [param: string]: string } } {
  const page = Math.max(1, Math.trunc(Number(firstValue(query['page']))) || 1)
  const picked: { [param: string]: string } = {}
  for (const f of FILTERS) {
    const v = firstValue(query[f.param])
    if (v) picked[f.param] = v
  }
  return { page, picked }
}

const DATE_LOCALE = "es"

function postDate(value: unknown): string {
  if (typeof value !== 'string' || !value) return ''
  const d = new Date(value)
  return Number.isNaN(d.getTime())
    ? ''
    : d.toLocaleDateString(DATE_LOCALE, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
}

type ListData = { posts: VunoraPost[] | null; terms: VunoraTerm[][]; hasOlder: boolean }

/** The address's values as text: the router reads "?page=2" as a number. */
function searchValues(search: unknown): Query {
  const query: Query = {}
  for (const [key, value] of Object.entries((search ?? {}) as { [key: string]: unknown })) {
    const first: unknown = Array.isArray(value) ? value[0] : value
    if (typeof first === 'string' || typeof first === 'number' || typeof first === 'boolean') query[key] = String(first)
  }
  return query
}

async function loadList(query: Query): Promise<string> {
  const { page, picked } = readQuery(query)
  const read = (n: number) =>
    vunoraLoadPosts({ type: FEED, page: n, limit: PAGE_SIZE, filters: picked }).catch(() => null)
  const [posts, next, termLists] = await Promise.all([
    read(page),
    // The next page, read only to know whether "Older posts" leads anywhere.
    read(page + 1),
    Promise.all(FILTERS.map((f) => fetchTerms({ type: FEED, taxonomy: f.taxonomy }))),
  ])
  const data: ListData = {
    posts,
    terms: termLists.map((t) => t.data ?? []),
    hasOlder: posts !== null && next !== null && next.length > 0,
  }
  return JSON.stringify(data)
}

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore -- Vunora added this route; TanStack Router lists it in routeTree.gen.ts on the next dev or build run.
export const Route = createFileRoute("/blog/")({
  loaderDeps: ({ search }: { search: unknown }) => ({ query: searchValues(search) }),
  loader: ({ deps }: { deps: { query: Query } }) => loadList(deps.query),
  head: () => ({ meta: [{ title: BLOG_TITLE }] }),
  component: VunoraBlogListPage,
})

function VunoraBlogListPage() {
  const { data: cmsPage } = fetchPage("blog")
  const f = useFields(cmsPage)
  useVunoraEditScope(cmsPage, "src/routes/blog.index.tsx")
  const { page, picked } = readQuery((Route.useLoaderDeps() as unknown as { query: Query }).query)
  const { posts, terms, hasOlder } = JSON.parse(Route.useLoaderData() as unknown as string) as ListData
  return (
    <>
      <div className={styles['vunoraBlog']}>
        <div className={"mx-auto max-w-6xl px-5"}>
          <h1 className={"mt-3 font-display text-5xl font-extrabold leading-[1.05] sm:text-6xl"}>{f.heading_1 ?? BLOG_TITLE}</h1>
          {FILTERS.map((f, i) =>
            terms[i] && terms[i].length > 0 ? (
              <nav key={f.param} aria-label={f.label}>
                <p>{f.label}</p>
                <ul>
                  <li>
                    <a href={listHref({ ...picked, [f.param]: '' }, 1)} aria-current={picked[f.param] ? undefined : 'page'}>All</a>
                  </li>
                  {terms[i].map((t) => (
                    <li key={t.slug}>
                      <a href={listHref({ ...picked, [f.param]: t.slug }, 1)} aria-current={picked[f.param] === t.slug ? 'page' : undefined}>{t.title}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null,
          )}
          {posts === null ? (
            <p>{f.para_1 ?? 'Posts are not available right now. Please try again in a few minutes.'}</p>
          ) : posts.length === 0 ? (
            <p>{f.para_2 ?? 'No posts yet.'}</p>
          ) : (
            <ul>
              {posts.map((post) => (
                <li key={post.id}>
                  <article>
                    <h2 className={"mt-2 font-display text-3xl font-extrabold sm:text-4xl"}>
                      <a href={BLOG_PATH + '/' + post.slug}>{post.title ?? post.slug}</a>
                    </h2>
                    {postDate(post.publishedAt) ? <time dateTime={String(post.publishedAt)}>{postDate(post.publishedAt)}</time> : null}
                    {post.description ? <p>{post.description}</p> : null}
                  </article>
                </li>
              ))}
            </ul>
          )}
          {page > 1 || hasOlder ? (
            <nav aria-label={f.nav_aria_label_1 ?? 'Pages'}>
              {page > 1 ? <a href={listHref(picked, page - 1)}>{f.link_label_3 ?? 'Newer posts'}</a> : null}
              {hasOlder ? <a href={listHref(picked, page + 1)}>{f.link_label_1 ?? 'Older posts'}</a> : null}
            </nav>
          ) : null}
        </div>
      </div>
    </>
  )
}
