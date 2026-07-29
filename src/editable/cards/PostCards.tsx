import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { TaskKey } from '@/lib/site-config'
/* design-contract tokens available via: import { editableDesignContract, editablePalette } from '@/editable/layouts/design-contract' */

// The posting API repeats the same asset across `media[]`, `content.images[]`,
// `content.image`, `content.featuredImage` and `content.logo`. Any surface that
// collects several of those fields must de-duplicate, otherwise one picture is
// rendered as a gallery of identical copies (profile logos shown five times,
// image posts shown four times).
export function dedupeUrls(urls: Array<string | null | undefined>): string[] {
  return Array.from(
    new Set(
      urls
        .map((url) => (typeof url === 'string' ? url.trim() : ''))
        .filter((url) => url.length > 0),
    ),
  )
}

export function getEditablePostImage(post?: SitePost | null) {
  const media = Array.isArray(post?.media) ? post?.media : []
  const mediaUrl = media.find((item) => typeof item?.url === 'string' && item.url)?.url
  const content = post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
  const images = Array.isArray(content.images) ? content.images : []
  const contentImage = images.find((url): url is string => typeof url === 'string' && Boolean(url))
  const logo = typeof content.logo === 'string' ? content.logo : ''
  return mediaUrl || contentImage || logo || '/placeholder.svg?height=900&width=1400'
}

// Reduce any content payload — rich HTML, entity-encoded HTML, or already-plain text — to
// a clean plain-text card summary. Card excerpts must never show raw markup regardless of
// what the content API sends. Two tag-strip passes (before + after entity decode) also catch
// entity-encoded markup like &lt;p&gt;.
export function toPlainText(value: unknown): string {
  if (typeof value !== 'string') return ''
  return value
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function getEditableExcerpt(post?: SitePost | null, limit = 150) {
  const content = post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
  const raw =
    (typeof content.description === 'string' && content.description) ||
    (typeof content.summary === 'string' && content.summary) ||
    (typeof post?.summary === 'string' && post.summary) ||
    (typeof content.body === 'string' && content.body) ||
    (typeof content.excerpt === 'string' && content.excerpt) ||
    ''
  const clean = toPlainText(raw)
  return clean.length > limit ? `${clean.slice(0, limit).trim()}...` : clean
}

export function getEditableCategory(post?: SitePost | null) {
  const content = post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
  return (typeof content.category === 'string' && content.category) || post?.tags?.[0] || 'Featured'
}

export function postHref(task: TaskKey, post: SitePost, route = `/${task}`) {
  return `${route}/${post.slug}`
}

/* Large image card with gradient overlay, white text, category badge, "Read story" button */
export function EditorialFeatureCard({ post, href, label = 'Featured read' }: { post: SitePost; href: string; label?: string }) {
  return (
    <Link href={href} className="group relative block min-w-0 overflow-hidden rounded-lg transition duration-300 hover:shadow-lg">
      <div className="relative min-h-[420px] lg:min-h-[520px]">
        <img src={getEditablePostImage(post)} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="relative z-10 flex h-full min-h-[420px] flex-col justify-end p-6 lg:min-h-[520px] lg:p-8">
          <span className="mb-3 inline-block w-fit rounded bg-[var(--slot4-accent)] px-3 py-1 text-xs font-bold uppercase text-white">
            {label}
          </span>
          <h3 className="max-w-xl text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
            {post.title}
          </h3>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/80">{getEditableExcerpt(post, 160)}</p>
          <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[var(--slot4-page-text)] transition group-hover:bg-[var(--slot4-accent)] group-hover:text-white">
            Read story <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  )
}

/* Clean card with image, category badge, title, excerpt — no star ratings or number badges */
export function RailPostCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className={`group block min-w-0 overflow-hidden rounded-lg border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] transition duration-300 hover:shadow-lg`}>
      <div className="relative aspect-[3/2] overflow-hidden bg-[var(--slot4-media-bg)]">
        <img src={getEditablePostImage(post)} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded bg-[var(--slot4-accent)] px-3 py-1 text-xs font-bold uppercase text-white">
          {getEditableCategory(post)}
        </span>
      </div>
      <div className="p-4">
        <h3 className="line-clamp-2 text-base font-bold leading-snug text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 120)}</p>
      </div>
    </Link>
  )
}

/* Horizontal card with small thumbnail left, title + excerpt right — no number badges */
export function CompactIndexCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className="group flex items-start gap-4 rounded-lg p-2 transition duration-300 hover:bg-[var(--slot4-panel-bg)]">
      <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[var(--slot4-media-bg)]">
        <img src={getEditablePostImage(post)} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">
          {post.title}
        </h3>
        <p className="mt-1 line-clamp-1 text-xs text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 80)}</p>
      </div>
    </Link>
  )
}

/* Horizontal card with image left, title + excerpt + category right */
export function ArticleListCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className="group grid min-w-0 gap-4 overflow-hidden rounded-lg border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-4 transition duration-300 hover:shadow-lg sm:grid-cols-[200px_minmax(0,1fr)]">
      <div className="relative aspect-[16/12] overflow-hidden rounded-lg bg-[var(--slot4-media-bg)] sm:aspect-auto sm:min-h-[160px]">
        <img src={getEditablePostImage(post)} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="min-w-0 py-1">
        <span className="inline-block rounded bg-[var(--slot4-accent)] px-2.5 py-0.5 text-xs font-bold uppercase text-white">
          {getEditableCategory(post)}
        </span>
        <h2 className="mt-2 line-clamp-2 text-lg font-bold leading-snug text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)] sm:text-xl">
          {post.title}
        </h2>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 150)}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--slot4-accent)]">
          Read more <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  )
}
