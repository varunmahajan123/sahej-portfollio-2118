import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WordReveal, FadeUp, Rule } from '../lib/anim'

/* ─────────────────────────────────────────────────────────────
   Real client work. Every asset lives in /assets/work/opt/ as
   pre-compressed WebP (with JPEG fallback) or muted, faststart
   H.264 previews — originals stay out of the bundle.
   - type 'image': <picture> with 480/960w WebP srcset
   - type 'video': poster-only until hover (desktop) / tap (touch)
   - type 'pdf':   cover tile linking to the deck
   ───────────────────────────────────────────────────────────── */
const A = '/assets/work/opt'

const projects = [
  // Reels
  { id: 1, title: 'Sports Day film — march-past & event highlights', category: 'Reels', type: 'video', src: `${A}/reel-sportsday.mp4`, poster: `${A}/poster-sportsday.jpg`, size: 'tall' },
  { id: 2, title: 'Navratri dandiya reel — school festive series', category: 'Reels', type: 'video', src: `${A}/reel-festive.mp4`, poster: `${A}/poster-festive.jpg`, size: 'tall' },
  { id: 3, title: 'Admissions Open — animated announcement reel', category: 'Reels', type: 'video', src: `${A}/reel-admissions.mp4`, poster: `${A}/poster-final.jpg`, size: 'tall' },
  { id: 4, title: 'Campus life reel — kindergarten activity day', category: 'Reels', type: 'video', src: `${A}/reel-campus.mp4`, poster: `${A}/poster-heading.jpg`, size: 'tall' },
  { id: 5, title: 'Event recap motion post — Doon International School', category: 'Reels', type: 'video', src: `${A}/reel-doon-square.mp4`, poster: `${A}/poster-square.jpg`, size: 'square' },
  { id: 6, title: 'Cinematic logo outro — brand end-card animation', category: 'Reels', type: 'video', src: `${A}/reel-endcard.mp4`, poster: `${A}/poster-endcard-960.jpg`, size: 'square' },
  // Static designs
  { id: 7, title: 'Dandiya Night — festive event invitation', category: 'Static Designs', type: 'image', base: `${A}/dandiya-invite`, size: 'tall' },
  { id: 8, title: 'Class X results — congratulations post', category: 'Static Designs', type: 'image', base: `${A}/class-x-results`, size: 'square' },
  { id: 9, title: 'Admissions campaign story — Narayana e-Techno School', category: 'Static Designs', type: 'image', base: `${A}/narayana-admissions`, size: 'tall' },
  { id: 10, title: 'Article promo post — SPARC, Hansraj College', category: 'Static Designs', type: 'image', base: `${A}/sparc-actuarial`, size: 'square' },
  { id: 11, title: "Mothers' Day celebration — invitation creative", category: 'Static Designs', type: 'image', base: `${A}/mothers-day`, size: 'tall' },
  { id: 12, title: 'Dandiya Night glimpses — Instagram story', category: 'Static Designs', type: 'image', base: `${A}/dandiya-glimpses`, size: 'tall' },
  { id: 13, title: "Teachers' Day invite — Doon International School", category: 'Static Designs', type: 'image', base: `${A}/teachers-day`, size: 'square' },
  // Presentation designs
  { id: 14, title: 'Zepto retention strategy — marketing case deck', category: 'Presentation Designs', type: 'pdf', base: `${A}/deck-quirko`, href: `${A}/deck-zepto-marketing.pdf`, size: 'wide' },
  { id: 15, title: 'SafeStatement pitch deck — Eclipse 6.0 hackathon', category: 'Presentation Designs', type: 'pdf', base: `${A}/deck-wizards`, href: `${A}/deck-safestatement.pdf`, size: 'wide' },
]

/* Tabs derive from real content, so a category with no assets
   (e.g. Website Designs, for now) simply never renders a tab. */
const filters = ['All', ...['Reels', 'Static Designs', 'Website Designs', 'Presentation Designs']
  .filter((c) => projects.some((p) => p.category === c))]

const sizeClass = {
  tall: 'sm:row-span-2 aspect-[3/4]',
  wide: 'sm:col-span-2 aspect-[16/10]',
  square: 'aspect-[4/3]',
}

/* One preview at a time: playing a card pauses whichever played last */
let currentVideo = null

function ResponsiveImg({ base, alt }) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${base}-480.webp 480w, ${base}-960.webp 960w`}
        sizes="(min-width: 640px) 45vw, 92vw"
      />
      <img
        src={`${base}-960.jpg`}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
      />
    </picture>
  )
}

function VideoPreview({ project }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)

  const play = () => {
    const v = ref.current
    if (!v) return
    if (currentVideo && currentVideo !== v) currentVideo.pause()
    currentVideo = v
    v.play().then(() => setPlaying(true)).catch(() => {})
  }
  const stop = () => {
    ref.current?.pause()
    setPlaying(false)
  }

  /* Off-screen safety net: a tapped video pauses once scrolled away */
  useEffect(() => {
    if (!playing || !ref.current) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) stop()
      },
      { threshold: 0.2 },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [playing])

  const hoverable = () => window.matchMedia('(hover: hover)').matches

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => hoverable() && play()}
      onMouseLeave={() => hoverable() && stop()}
      onClick={() => {
        if (hoverable()) return
        playing ? stop() : play()
      }}
    >
      {/* preload="none" + poster: zero video bytes until intent */}
      <video
        ref={ref}
        src={project.src}
        poster={project.poster}
        preload="none"
        muted
        loop
        playsInline
        onPause={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
      />
      <span
        aria-hidden="true"
        className={`absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-white/10 backdrop-blur-sm transition-all duration-500 group-hover:scale-110 ${playing ? 'opacity-0' : 'opacity-100'}`}
      >
        <span className="ml-1 inline-block border-y-[7px] border-l-[11px] border-y-transparent border-l-white/90" />
      </span>
    </div>
  )
}

/* ── Desktop Card (unchanged) ───────────────────────────────── */
function Card({ project }) {
  const isReel = project.type === 'video'
  const isPdf = project.type === 'pdf'
  const Wrapper = isPdf ? 'a' : 'div'
  const wrapperProps = isPdf
    ? { href: project.href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${project.title} (opens PDF)` }
    : {}

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 170, damping: 24 }}
      data-cursor={isReel ? 'Play' : 'View'}
      className={`tile-pattern group relative overflow-hidden rounded-2xl border border-wisteria/20 bg-plum-950 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-wisteria/50 hover:shadow-[0_28px_70px_-18px_rgba(192,38,211,0.45)] ${sizeClass[project.size]}`}
    >
      <Wrapper {...wrapperProps} className="absolute inset-0 block">
        {project.type === 'image' && <ResponsiveImg base={project.base} alt={project.title} />}
        {isPdf && <ResponsiveImg base={project.base} alt={project.title} />}
        {isReel && <VideoPreview project={project} />}

        {/* Legibility scrim + meta; title lifts on hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum-950/85 via-transparent to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 transition-transform duration-500 group-hover:-translate-y-1 sm:p-5">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-eyebrow text-mauve">
              {project.category}
              {isPdf && ' · PDF'}
            </p>
            <h3 className="mt-1.5 font-display text-base font-medium leading-snug text-parchment sm:text-lg">
              {project.title}
            </h3>
          </div>
          <span
            aria-hidden="true"
            className="mb-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-wisteria/40 text-lilac opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:bg-lilac group-hover:text-plum-950"
          >
            ↗
          </span>
        </div>
      </Wrapper>
    </motion.article>
  )
}

/* ── Mobile Carousel Card (glassmorphism) ───────────────────── */
function CarouselCard({ project, isActive }) {
  const isReel = project.type === 'video'
  const isPdf = project.type === 'pdf'
  const Wrapper = isPdf ? 'a' : 'div'
  const wrapperProps = isPdf
    ? { href: project.href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${project.title} (opens PDF)` }
    : {}

  /* Short title for carousel scanability */
  const shortTitle = project.title.length > 45
    ? project.title.slice(0, 42) + '…'
    : project.title

  return (
    <article
      className={`work-carousel-card glass-card group relative overflow-hidden rounded-2xl transition-all duration-500 ${
        isActive ? 'scale-100 opacity-100' : 'scale-[0.93] opacity-60'
      }`}
      data-carousel-card
    >
      <Wrapper {...wrapperProps} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-t-2xl">
          {project.type === 'image' && <ResponsiveImg base={project.base} alt={project.title} />}
          {isPdf && <ResponsiveImg base={project.base} alt={project.title} />}
          {isReel && <VideoPreview project={project} />}

          {/* Scrim */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum-950/90 via-plum-950/20 to-transparent" />
        </div>

        {/* Caption bar */}
        <div className="px-4 py-3">
          <p className="text-[0.6rem] font-semibold uppercase tracking-eyebrow text-mauve">
            {project.category}
            {isPdf && ' · PDF'}
          </p>
          <h3 className="mt-1 font-display text-sm font-medium leading-snug text-parchment">
            {shortTitle}
          </h3>
        </div>
      </Wrapper>
    </article>
  )
}

/* ── Dot Indicator ──────────────────────────────────────────── */
function DotIndicator({ total, activeIndex }) {
  return (
    <div className="carousel-dots" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`carousel-dot ${i === activeIndex ? 'active' : ''}`}
        />
      ))}
    </div>
  )
}

/* ── Mobile Carousel (horizontal swipe, scroll-snap) ────────── */
function MobileCarousel({ items }) {
  const scrollRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  /* IntersectionObserver to detect which card is centered */
  const setupObserver = useCallback(() => {
    const el = scrollRef.current
    if (!el) return () => {}

    const cards = el.querySelectorAll('[data-carousel-card]')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Array.from(cards).indexOf(entry.target)
            if (idx >= 0) setActiveIndex(idx)
          }
        })
      },
      {
        root: el,
        rootMargin: '0px -40%',
        threshold: 0,
      },
    )
    cards.forEach((card) => io.observe(card))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const cleanup = setupObserver()
    return cleanup
  }, [setupObserver, items])

  return (
    <div>
      <div ref={scrollRef} className="work-carousel">
        {items.map((p, i) => (
          <CarouselCard key={p.id} project={p} isActive={i === activeIndex} />
        ))}
      </div>
      <DotIndicator total={items.length} activeIndex={activeIndex} />
    </div>
  )
}

/* ── Filter Tabs (shared between mobile & desktop) ──────────── */
function FilterTabs({ filters: f, active, setActive }) {
  return (
    <div
      role="tablist"
      aria-label="Filter work by type"
      className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-wrap lg:px-0"
    >
      {f.map((tab) => (
        <button
          key={tab}
          role="tab"
          aria-selected={active === tab}
          onClick={() => setActive(tab)}
          className={`min-h-[44px] shrink-0 rounded-full border px-5 text-sm font-medium transition-colors ${
            active === tab
              ? 'border-lilac bg-lilac text-plum-950'
              : 'border-wisteria/30 text-parchment-dim hover:border-wisteria hover:text-parchment'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}

export default function Work() {
  const [active, setActive] = useState('All')
  const visible = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="work" className="mx-auto max-w-page px-5 py-20 sm:px-8 sm:py-28 lg:px-5">
      {/* Desktop: the heading column pins while the gallery scrolls past —
          the section's cinematic beat. Mobile: natural vertical flow. */}
      <div className="items-start gap-12 lg:grid lg:grid-cols-[1fr_1.55fr]">
        <div className="mb-8 lg:sticky lg:top-24 lg:mb-0">
          <p className="eyebrow mb-5">Selected work</p>
          <WordReveal
            as="h2"
            className="max-w-2xl font-display text-3xl font-medium leading-tight tracking-headline sm:text-5xl"
          >
            The work speaks in <em className="italic text-lilac">scrolls stopped</em> and
            decks that close.
          </WordReveal>
          <Rule className="mt-7 w-3/4" />

          {/* Filters — 44px+ targets; grid re-flows with a spring, no hard cut */}
          <div className="mt-7">
            <FilterTabs filters={filters} active={active} setActive={setActive} />
          </div>

          <FadeUp as="p" className="mt-8 hidden max-w-xs text-sm leading-relaxed text-parchment-faint lg:block">
            {visible.length} projects · reels, festive campaigns, event creatives, and
            competition decks for schools, brands, and student teams.
          </FadeUp>
        </div>

        {/* ── Mobile: horizontal glass carousel ── */}
        <div className="lg:hidden -mx-5 sm:-mx-8">
          <MobileCarousel items={visible} />
        </div>

        {/* ── Desktop: masonry grid (unchanged) ── */}
        <motion.div layout className="hidden lg:grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <Card key={p.id} project={p} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
