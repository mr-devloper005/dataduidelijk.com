import Link from 'next/link'
import {
  Bookmark, Building2, FileText, Image as ImageIcon,
  Megaphone, UserRound,
} from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { getEditablePostImage, postHref, toPlainText } from '@/editable/cards/PostCards'
import { EditableHeroCollage } from '@/editable/sections/EditableHeroCollage'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const taskIcon: Record<TaskKey, typeof FileText> = {
  article: FileText,
  listing: Building2,
  classified: Megaphone,
  image: ImageIcon,
  sbm: Bookmark,
  pdf: FileText,
  profile: UserRound,
}

function taskLabel(task: TaskKey) {
  return SITE_CONFIG.tasks.find((item) => item.key === task)?.label || task
}

function getExcerpt(post?: SitePost | null, limit = 130) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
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

function categoryOf(post?: SitePost | null) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  return (typeof content.category === 'string' && content.category) || post?.tags?.[0] || ''
}

const container = 'mx-auto w-full max-w-[var(--editable-container)] px-4 sm:px-6 lg:px-8'

/* ----------------------------- Helper: post images ----------------------------- */
function latestPostImages(posts: SitePost[], max = 8) {
  const seen = new Set<string>()
  const out: string[] = []
  for (const post of posts) {
    const img = getEditablePostImage(post)
    if (!img || img.includes('placeholder') || seen.has(img)) continue
    seen.add(img)
    out.push(img)
    if (out.length >= max) break
  }
  return out
}

function dedupePosts(posts: SitePost[]) {
  const seen = new Set<string>()
  const out: SitePost[] = []
  for (const post of posts) {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push(post)
  }
  return out
}

/* Helper: format date for display */
function formatDate(post: SitePost) {
  const raw = post.publishedAt || post.createdAt
  if (!raw) return ''
  try {
    return new Date(raw).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  } catch {
    return ''
  }
}

/* Helper: get author name */
function authorOf(post: SitePost) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  return (typeof content.author === 'string' && content.author) || 'Staff Writer'
}

/* ============================================================
   Overlay Post Card — used in the hero grid
   Shows image with gradient overlay, category badge, title, date, author
   ============================================================ */
function OverlayPostCard({ post, href, size = 'small' }: { post: SitePost; href: string; size?: 'large' | 'small' }) {
  const category = categoryOf(post) || 'Featured'
  const image = getEditablePostImage(post)
  const isLarge = size === 'large'
  return (
    <Link href={href} className="group relative block h-full overflow-hidden rounded-lg transition duration-300 hover:shadow-lg">
      <div className={`relative h-full ${isLarge ? 'min-h-[420px] lg:min-h-[520px]' : 'min-h-[200px] lg:min-h-[250px]'}`}>
        <img src={image} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className={`relative z-10 flex h-full flex-col justify-end ${isLarge ? 'p-6 lg:p-8' : 'p-4'}`}>
          <span className="mb-2 inline-block w-fit rounded bg-[var(--slot4-accent)] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
            {category}
          </span>
          <h3 className={`font-bold leading-tight text-white ${isLarge ? 'text-xl sm:text-2xl lg:text-3xl' : 'text-sm sm:text-base'}`}>
            {post.title}
          </h3>
          <div className={`mt-1.5 flex items-center gap-2 ${isLarge ? 'text-sm' : 'text-xs'} text-white/70`}>
            <span>{formatDate(post)}</span>
            {formatDate(post) && <span>-</span>}
            <span>{authorOf(post)}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

/* ============================================================
   Category Section Block — one category with featured post + horizontal cards
   ============================================================ */
function CategoryBlock({ title, posts, primaryTask, primaryRoute }: { title: string; posts: SitePost[]; primaryTask: TaskKey; primaryRoute: string }) {
  const featured = posts[0]
  const rest = posts.slice(1, 5)
  if (!featured) return null
  return (
    <div className="min-w-0">
      {/* Category header */}
      <div className="mb-5 flex items-center justify-between">
        <span className="rounded bg-[var(--slot4-accent)] px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
          {title}
        </span>
        <Link href={primaryRoute} className="text-sm font-semibold text-[var(--slot4-muted-text)] transition hover:text-[var(--slot4-accent)]">
          VIEW ALL
        </Link>
      </div>
      {/* Featured post */}
      <Link href={postHref(primaryTask, featured, primaryRoute)} className="group relative block overflow-hidden rounded-lg transition duration-300 hover:shadow-lg">
        <div className="relative aspect-[16/10] overflow-hidden bg-[var(--slot4-media-bg)]">
          <img src={getEditablePostImage(featured)} alt={featured.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <span className="mb-2 inline-block rounded bg-[var(--slot4-accent)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
              {categoryOf(featured) || title}
            </span>
            <h3 className="text-lg font-bold leading-tight text-white sm:text-xl">{featured.title}</h3>
            <div className="mt-1.5 flex items-center gap-2 text-xs text-white/70">
              <span>{formatDate(featured)}</span>
              {formatDate(featured) && <span>-</span>}
              <span>{authorOf(featured)}</span>
            </div>
          </div>
        </div>
      </Link>
      {/* Horizontal list cards */}
      <div className="mt-4 space-y-3">
        {rest.map((post) => (
          <Link key={post.id || post.slug} href={postHref(primaryTask, post, primaryRoute)} className="group flex items-start gap-3 rounded-lg p-1.5 transition duration-300 hover:bg-[var(--slot4-panel-bg)]">
            <div className="relative h-[70px] w-[90px] shrink-0 overflow-hidden rounded-md bg-[var(--slot4-media-bg)]">
              <img src={getEditablePostImage(post)} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
            </div>
            <div className="min-w-0 flex-1 py-0.5">
              <h4 className="line-clamp-2 text-sm font-bold leading-snug text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">
                {post.title}
              </h4>
              <span className="mt-1 block text-xs text-[var(--slot4-muted-text)]">{formatDate(post)}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

/* ============================================================
   Category Pair Row — two categories side by side
   ============================================================ */
function CategoryPairRow({ leftTitle, leftPosts, rightTitle, rightPosts, primaryTask, primaryRoute, bgClass = '' }: {
  leftTitle: string
  leftPosts: SitePost[]
  rightTitle: string
  rightPosts: SitePost[]
  primaryTask: TaskKey
  primaryRoute: string
  bgClass?: string
}) {
  if (!leftPosts.length && !rightPosts.length) return null
  return (
    <section className={bgClass}>
      <div className={`py-12 sm:py-14 ${container}`}>
        <div className="grid gap-10 lg:grid-cols-2">
          {leftPosts.length > 0 && (
            <CategoryBlock title={leftTitle} posts={leftPosts} primaryTask={primaryTask} primaryRoute={primaryRoute} />
          )}
          {rightPosts.length > 0 && (
            <CategoryBlock title={rightTitle} posts={rightPosts} primaryTask={primaryTask} primaryRoute={primaryRoute} />
          )}
        </div>
      </div>
    </section>
  )
}

/* ===================================================================
   1. HERO — ArticlePole-style featured grid
   5 posts: 1 large (left ~60%) + 4 small in 2x2 grid (right ~40%)
   =================================================================== */
export function EditableHomeHero({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const heroImages = latestPostImages(pool)
  const heroPosts = pool.slice(0, 5)

  const large = heroPosts[0]
  const smallPosts = heroPosts.slice(1, 5)

  if (!large) {
    // Fallback: show the collage when no posts are available
    return (
      <section className="relative h-[400px]">
        <EditableHeroCollage images={heroImages} />
      </section>
    )
  }

  return (
    <section className="bg-[var(--slot4-page-bg)]">
      <div className={`py-6 sm:py-8 ${container}`}>
        <div className="grid gap-3 lg:grid-cols-[1.5fr_1fr]">
          {/* Large featured post — left */}
          <OverlayPostCard post={large} href={postHref(primaryTask, large, primaryRoute)} size="large" />
          {/* 2x2 grid of smaller posts — right */}
          <div className="grid grid-cols-2 gap-3">
            {smallPosts.map((post) => (
              <OverlayPostCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} size="small" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===================================================================
   2. STORY RAIL — First category pair section
   =================================================================== */
export function EditableStoryRail({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const categories = SITE_CONFIG.tasks.filter((task) => task.enabled)
  const leftLabel = categories[0]?.label || taskLabel(primaryTask)
  const rightLabel = categories[1]?.label || 'Trending'

  // Split posts into two groups for the two category columns
  const leftPosts = pool.slice(5, 10)
  const rightPosts = pool.slice(10, 15)

  if (!leftPosts.length && !rightPosts.length) return null

  return (
    <CategoryPairRow
      leftTitle={leftLabel}
      leftPosts={leftPosts}
      rightTitle={rightLabel}
      rightPosts={rightPosts}
      primaryTask={primaryTask}
      primaryRoute={primaryRoute}
      bgClass="bg-[var(--slot4-surface-bg)]"
    />
  )
}

/* ===================================================================
   3. MAGAZINE SPLIT — Editors' Choice sidebar + category pair
   =================================================================== */
function EditorsChoiceSidebar({ posts, primaryTask, primaryRoute }: { posts: SitePost[]; primaryTask: TaskKey; primaryRoute: string }) {
  if (!posts.length) return null
  return (
    <div className="rounded-lg border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-5">
      <h3 className="mb-5 border-b border-[var(--editable-border)] pb-3 text-sm font-bold uppercase tracking-[0.12em] text-[var(--slot4-page-text)]">
        Editors Choice
      </h3>
      <div className="space-y-4">
        {posts.map((post) => (
          <Link key={post.id || post.slug} href={postHref(primaryTask, post, primaryRoute)} className="group flex items-start gap-3">
            <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-md bg-[var(--slot4-media-bg)]">
              <img src={getEditablePostImage(post)} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="line-clamp-2 text-sm font-bold leading-snug text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">
                {post.title}
              </h4>
              <span className="mt-1 block text-xs text-[var(--slot4-muted-text)]">{formatDate(post)}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const categories = SITE_CONFIG.tasks.filter((task) => task.enabled)

  const leftLabel = categories[2]?.label || 'Explore'
  const rightLabel = categories[3]?.label || 'Discover'

  const leftPosts = pool.slice(15, 20)
  const rightPosts = pool.slice(20, 25)
  const editorsPicks = pool.slice(25, 31)

  if (!leftPosts.length && !rightPosts.length && !editorsPicks.length) return null

  return (
    <section className="bg-[var(--slot4-warm)]">
      <div className={`py-12 sm:py-14 ${container}`}>
        <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
          {/* Main content: category pair */}
          <div className="grid gap-10 md:grid-cols-2">
            {leftPosts.length > 0 && (
              <CategoryBlock title={leftLabel} posts={leftPosts} primaryTask={primaryTask} primaryRoute={primaryRoute} />
            )}
            {rightPosts.length > 0 && (
              <CategoryBlock title={rightLabel} posts={rightPosts} primaryTask={primaryTask} primaryRoute={primaryRoute} />
            )}
          </div>
          {/* Editors' Choice sidebar */}
          <EditorsChoiceSidebar posts={editorsPicks} primaryTask={primaryTask} primaryRoute={primaryRoute} />
        </div>
      </div>
    </section>
  )
}

/* ===================================================================
   4. TIME COLLECTIONS — More category pair sections
   =================================================================== */
export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const sections =
    timeSections.length > 0
      ? timeSections
      : ([
          { key: 'spotlight', posts: posts.slice(0, 8), href: primaryRoute },
          { key: 'browse', posts: posts.slice(8, 16), href: primaryRoute },
          { key: 'index', posts: posts.slice(16, 24), href: primaryRoute },
        ] as Pick<HomeTimeSection, 'key' | 'posts' | 'href'>[])

  const visible = sections.filter((section) => section.posts.length)
  if (!visible.length) return null

  // Build category pairs from visible sections
  const pairLabels = [
    ['Latest', 'Popular'],
    ['Top Picks', 'New Arrivals'],
    ['Must Read', 'Editor Picks'],
  ]

  return (
    <>
      {visible.map((section, index) => {
        const labels = pairLabels[index] || ['More', 'Explore']
        const half = Math.ceil(section.posts.length / 2)
        const leftPosts = section.posts.slice(0, half)
        const rightPosts = section.posts.slice(half)
        return (
          <CategoryPairRow
            key={section.key}
            leftTitle={labels[0]}
            leftPosts={leftPosts}
            rightTitle={labels[1]}
            rightPosts={rightPosts}
            primaryTask={primaryTask}
            primaryRoute={primaryRoute}
            bgClass={index % 2 === 0 ? 'bg-[var(--slot4-surface-bg)]' : 'bg-[var(--slot4-warm)]'}
          />
        )
      })}
    </>
  )
}

/* ===================================================================
   5. CTA BAND — Clean call to action
   =================================================================== */
export function EditableHomeCta() {
  return (
    <section id="get-app" className="scroll-mt-24 bg-[var(--slot4-accent)]">
      <div className={`flex flex-col items-center gap-6 py-16 text-center sm:py-20 ${container}`}>
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-[-0.01em] text-white sm:text-4xl">
          Got something worth sharing?
        </h2>
        <p className="max-w-xl text-base text-white/90 sm:text-lg">
          Add your business, post a listing, or share a story — and reach the {SITE_CONFIG.name} community.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/create" className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3 text-sm font-bold text-[var(--slot4-accent)] transition hover:brightness-95">
            Create a post
          </Link>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg border border-white/60 px-7 py-3 text-sm font-bold text-white transition hover:bg-white/10">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  )
}
