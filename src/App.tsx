import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createBrowserRouter, Link, Navigate, Outlet, RouterProvider, useLocation, useSearchParams } from 'react-router'
import { taleOfTheFool, taleOfTheFoolPartTwo } from './tale-of-the-fool'

const issues = [
  { title: 'Rahul', tag: 'WELCOME', caption: '#AGuyWho', path: '/' },
  { title: 'Overclocked', tag: 'STATUS', caption: '#DoesMoreThan', path: '/overclocked' },
  { title: 'Story', tag: 'WHAT', caption: '#HeKnows', path: '/blog' },
]

const tracks = [
  { title: 'Down Below', file: 'turun-ke-bawah', category: 'Boom bap' },
  { title: 'Wild Frequency', file: 'frekuensi-liar', category: 'Breakbeat' },
  { title: 'The City Never Sleeps', file: 'kota-tak-tidur', category: 'After hours' },
]

const mono = 'font-mono text-[12px] font-bold uppercase tracking-[.08em]'
const capsule = 'inline-flex min-h-11 items-center justify-center rounded-full px-3 font-mono text-[12px] font-bold uppercase'
const media = `${import.meta.env.BASE_URL}media/`
const githubProfile = 'https://github.com/notcandy001'
const returnToRahul = { slideToRahul: true }

const projects = [
  { label: 'Dots', repo: 'dots' },
  { label: 'SLV Bakers', repo: 'Slv-bakers' },
  { label: 'Contributing', repo: 'Installer', description: 'Contributing to Installer on GitHub' },
  { label: 'Spilly', repo: 'Spilly' },
  { label: 'Lumi', repo: 'lumi' },
  { label: 'Web', repo: 'web' },
  { label: 'Moonveil-web', repo: 'Moonveil-web', url: 'https://github.com/praizeTheFool/Moonveil-web' },
]

const stack = [
  { name: 'Rust', icon: 'rust', url: 'https://www.rust-lang.org/' },
  { name: 'C++', icon: 'cplusplus', url: 'https://isocpp.org/' },
  { name: 'Python', icon: 'python', url: 'https://www.python.org/' },
  { name: 'Figma', icon: 'figma', url: 'https://www.figma.com/' },
  { name: 'Docker', icon: 'docker', url: 'https://www.docker.com/' },
]

function decimalAge() {
  const now = new Date()
  const year = now.getUTCFullYear()
  const birthday = Date.UTC(year, 8, 12)
  const lastBirthdayYear = now.getTime() < birthday ? year - 1 : year
  const last = Date.UTC(lastBirthdayYear, 8, 12)
  const next = Date.UTC(lastBirthdayYear + 1, 8, 12)
  return (lastBirthdayYear - 2006 + (now.getTime() - last) / (next - last)).toFixed(8)
}

function MetricBadge({ value, label, accent = false, compact = false }: { value: ReactNode; label: string; accent?: boolean; compact?: boolean }) {
  return (
    <span className={`flex min-h-11 min-w-0 flex-col items-center justify-center rounded-full border px-1.5 py-0.5 ${accent ? 'border-signal text-signal' : 'border-white/60'}`}>
      <strong className={`font-display leading-none font-black ${compact ? 'text-[15px] tracking-[-.035em] tabular-nums' : 'text-[21px] tracking-[-.06em]'}`}>{value}</strong>
      <span className="text-center font-mono text-[12px] leading-tight font-bold tracking-[-.06em] text-paper">{label}</span>
    </span>
  )
}

function LiveAge() {
  const [{ value: age, previousDigit }, setAge] = useState(() => ({ value: decimalAge(), previousDigit: '' }))
  const [paused, setPaused] = useState(false)
  const { ref, revealed } = useScrollReveal<HTMLButtonElement>()

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      const value = decimalAge()
      setAge((current) => value === current.value ? current : { value, previousDigit: current.value.slice(-1) })
    }, 250)
    return () => window.clearInterval(timer)
  }, [paused])

  return (
    <button ref={ref} type="button" aria-label={`${age} years. ${paused ? 'Resume' : 'Pause'} live counter`} aria-pressed={paused} title={paused ? 'Resume counter' : 'Pause counter'} onClick={() => {
      setAge({ value: paused ? decimalAge() : age, previousDigit: '' })
      setPaused(!paused)
    }} className={`cursor-pointer rounded-full ${revealed ? 'motion-safe:animate-[scroll-rise_540ms_cubic-bezier(.2,.75,.25,1)_680ms_backwards]' : ''}`}>
      <MetricBadge label="Years" compact value={
        <span aria-hidden="true" className="inline-flex items-baseline">
          {age.slice(0, -1)}
          <span key={age} className="relative inline-grid overflow-hidden">
            {revealed && previousDigit && previousDigit !== age.slice(-1) ? (
              <>
                <span className="absolute inset-x-0 top-0 hidden motion-safe:block motion-safe:animate-[digit-roll-out_210ms_ease-out_both]">{previousDigit}</span>
                <span className="motion-safe:animate-[digit-roll-in_210ms_ease-out_both]">{age.slice(-1)}</span>
              </>
            ) : age.slice(-1)}
          </span>
        </span>
      } />
    </button>
  )
}

const scheduledStatus = {
  dnd: { label: 'DND', color: 'text-[#ff796c]', path: 'M8 12h8' },
  idle: { label: 'Idle', color: 'text-[#f5ca67]', path: 'M12 8v4l3 2' },
} as const

const rahulClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

function ClockStatus({ paused }: { paused: boolean }) {
  const [time, setTime] = useState(() => rahulClock.format(Date.now()))
  const hour = Number(time.slice(0, 2))
  const current = hour >= 14 && hour < 22 ? scheduledStatus.idle : scheduledStatus.dnd

  useEffect(() => {
    const timer = window.setInterval(() => setTime(rahulClock.format(Date.now())), 1_000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-full border border-white/60 px-1 font-display text-sm leading-tight font-bold sm:gap-3">
      <time dateTime={time} className="tabular-nums">
        <span className="sr-only">Rahul’s local time: {time}</span>
        <span aria-hidden="true" className={paused ? undefined : 'motion-safe:animate-[clock-fade_2.4s_ease-in-out_infinite]'}>{time}</span>
      </time>
      <span role="status" className={`flex items-center gap-1 ${current.color}`}>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d={current.path} />
        </svg>
        {current.label}
      </span>
    </div>
  )
}

function GitHubCommits() {
  const [count, setCount] = useState<number | null>(null)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function refresh() {
      try {
        const response = await fetch('https://api.github.com/search/commits?q=author%3Anotcandy001&per_page=1', {
          headers: { Accept: 'application/vnd.github+json' },
          signal: controller.signal,
          cache: 'no-cache',
        })
        if (!response.ok) throw new Error('GitHub search unavailable')
        const data = await response.json()
        if (data.incomplete_results || typeof data.total_count !== 'number') throw new Error('Incomplete GitHub count')
        if (!controller.signal.aborted) {
          setCount(data.total_count)
          setUnavailable(false)
        }
      } catch {
        if (!controller.signal.aborted) setUnavailable(true)
      }
    }

    void refresh()
    const timer = window.setInterval(() => { if (!document.hidden) void refresh() }, 300_000)
    return () => {
      controller.abort()
      window.clearInterval(timer)
    }
  }, [])

  return (
    <a href={githubProfile} className="grid rounded-full" title={unavailable ? 'Live count unavailable. View public GitHub profile.' : 'Public commits indexed by GitHub'}>
      <MetricBadge value={count?.toLocaleString('en-US') ?? '—'} label={unavailable ? (count === null ? 'Commits unavailable' : 'Last commit count') : 'Public commits'} accent />
    </a>
  )
}

function Icon({ kind, size = 20 }: { kind: 'arrow' | 'play' | 'pause' | 'plus' | 'check' | 'wave'; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === 'arrow' && <path d="M5 19 19 5M8 5h11v11" />}
      {kind === 'play' && <path d="m9 5 11 7-11 7z" fill="currentColor" stroke="none" />}
      {kind === 'pause' && <path d="M9 5v14m6-14v14" strokeWidth="3" />}
      {kind === 'plus' && <path d="M12 5v14M5 12h14" />}
      {kind === 'check' && <path d="m5 12 4 4L19 6" />}
      {kind === 'wave' && <path d="M2 12h4l3-7 4 14 3-10 2 3h4" />}
    </svg>
  )
}

function PortraitBio({ revealed }: { revealed: boolean }) {
  return (
    <div id="portrait-bio" aria-hidden={!revealed} className={`pointer-events-none absolute inset-x-0 top-1/2 z-10 grid -translate-y-1/2 gap-1 rounded-sm bg-black/90 px-3 py-2 text-center font-display text-sm leading-tight text-paper transition-[opacity,scale,visibility] duration-[950ms] ease-in-out ${revealed ? 'scale-100 opacity-100' : 'invisible scale-95 opacity-0'}`}>
      <p className="font-bold tracking-[-.02em]">I’m Rahul, also known as <span className="text-signal">notcandy001.</span></p>
      <p>Aspiring computer engineer and security researcher.</p>
      <p>I build software and play games.</p>
    </div>
  )
}

function LiquidTitle({ paused, variant }: { paused: boolean; variant: 'rahul' | 'overclocked' | 'story' }) {
  const blackFill = variant !== 'overclocked'
  const isStory = variant === 'story'
  const pauseClass = paused ? '[animation-play-state:paused]' : ''
  const widths = isStory ? [58, 34, 52, 38, 49] : blackFill ? [64, 52, 54, 54, 23] : [42, 30, 31, 22, 29, 15, 32, 29, 31, 31, 33]
  const liquid = blackFill ? ['#383838', '#151515', '#020202'] : ['#931818', '#690e0e', '#3e0707']
  const tracking = blackFill ? 8.5 : 4.6
  const height = isStory ? 95 : blackFill ? 90 : 76
  const maskId = `${variant}-letter-mask`
  const gradientId = `${variant}-liquid`
  let x = (330 - widths.reduce((sum, width) => sum + width, 0) + (widths.length - 1) * tracking) / 2
  const letters = Array.from(isStory ? 'Story' : blackFill ? 'Rahul' : 'Overclocked', (letter, index) => {
    const width = widths[index]
    const glyph = { letter, width, x }
    x += width - tracking
    return glyph
  })

  function lettering(fill: string, stroke?: string) {
    return letters.map(({ letter, width, x }, index) => (
      <text key={index} x={x} y={blackFill ? 73 : 55} textLength={width} lengthAdjust="spacingAndGlyphs" fill={fill} stroke={stroke} strokeWidth={stroke ? (blackFill ? 1.15 : .8) : undefined} className={`motion-safe:animate-[letter-wave_1.65s_ease-in-out_infinite] ${pauseClass}`} style={{ animationDelay: `${index * 100}ms` }}>
        {letter}
      </text>
    ))
  }

  return (
    <svg viewBox={`0 0 330 ${height}`} aria-hidden="true" className="mx-auto block w-full max-w-[330px] overflow-visible lg:max-w-none" fontFamily="Archivo, Arial, sans-serif" fontWeight="900" fontSize={blackFill ? 86 : 54}>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="330" height={height}>
          {lettering('white')}
        </mask>
        <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor={liquid[0]} />
          <stop offset=".52" stopColor={liquid[1]} />
          <stop offset="1" stopColor={liquid[2]} />
        </linearGradient>
      </defs>
      {lettering(blackFill ? '#fff' : '#f9d4cf')}
      <g mask={`url(#${maskId})`}>
        <g transform={blackFill ? 'translate(0 6) scale(1 1.12)' : undefined}>
          <g className={`motion-safe:animate-[liquid-sway_4.8s_ease-in-out_infinite] ${pauseClass}`}>
            <path d="M-90 36q35-13 70 0t70 0 70 0 70 0 70 0 70 0 70 0v55H-90z" fill={blackFill ? '#292929' : '#811313'} />
            <path d="M-90 43q35 12 70 0t70 0 70 0 70 0 70 0 70 0 70 0v48H-90z" fill={`url(#${gradientId})`} />
          </g>
        </g>
      </g>
      {lettering('none', blackFill ? '#fff' : '#ffe0da')}
    </svg>
  )
}

function useScrollReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const section = ref.current
    if (!section || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || entry.intersectionRatio < 0.35) return
      setRevealed(true)
      observer.disconnect()
    }, { threshold: 0.35 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return { ref, revealed }
}

function ProjectLinks() {
  const stackReveal = useScrollReveal()
  const projectsReveal = useScrollReveal()
  const revealClass = 'motion-safe:animate-[scroll-rise_620ms_cubic-bezier(.2,.75,.25,1)_both]'

  return (
    <div className="mx-auto grid max-w-[242px] justify-items-center gap-6 pt-[76px] pb-[72px] text-center lg:max-w-[340px]">
      <section ref={stackReveal.ref} aria-labelledby="stack-heading" className="w-full">
        <h2 id="stack-heading" className={`mb-2 font-display text-[21px] font-black tracking-[-.06em] text-signal ${stackReveal.revealed ? revealClass : ''}`}>Stack</h2>
        <ul className="flex flex-wrap justify-center gap-1.5">
          {stack.map(({ name, icon, url }, index) => (
            <li key={name} className={stackReveal.revealed ? revealClass : undefined} style={{ animationDelay: `${(index + 1) * 65}ms` }}>
              <a href={url} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-white/50 px-2 font-mono text-sm font-bold text-paper hover:border-signal">
                <img src={`${media}stack-${icon}.svg`} width="18" height="18" alt="" onError={({ currentTarget }) => { currentTarget.hidden = true }} />
                {name}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section ref={projectsReveal.ref} aria-labelledby="project-heading" className="w-full max-w-[224px] lg:max-w-none">
        <h2 id="project-heading" className={`mb-2 font-display text-[21px] font-black tracking-[-.06em] text-signal ${projectsReveal.revealed ? revealClass : ''}`}>Projects</h2>
        <ul className="flex flex-wrap justify-center gap-2">
          {projects.map(({ label, repo, description, url }, index) => (
            <li key={repo} className={projectsReveal.revealed ? revealClass : undefined} style={{ animationDelay: `${(index + 1) * 65}ms` }}>
              <a href={url ?? `${githubProfile}/${repo}`} aria-label={description} className={`${capsule} gap-1 bg-signal text-ink hover:bg-paper`}>
                {label}<Icon kind="arrow" size={11} />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function Portrait({ showProjects, floatPaused, onPauseChange }: { showProjects: boolean; floatPaused: boolean; onPauseChange: (paused: boolean) => void }) {
  const [portraitFailed, setPortraitFailed] = useState(false)
  const [textInFront, setTextInFront] = useState(false)
  const [stickerFailed, setStickerFailed] = useState(false)
  function handleStickerError() {
    setStickerFailed(true)
    onPauseChange(true)
  }
  return (
    <div className={`relative isolate mx-auto max-w-[258px] ${showProjects ? 'lg:max-w-[400px]' : 'pt-5 pb-14 lg:max-w-[360px] lg:pb-10'}`}>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="wine-sticker" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values=".145 .486 .049 0 0 .06 .2 .02 0 0 .083 .279 .028 0 0 0 0 0 1 0" />
        </filter>
      </svg>
      {showProjects ? <ProjectLinks /> : (
        <>
          <PortraitBio revealed={textInFront} />
          <div className="relative mx-auto grid aspect-[314/506] w-[56%] place-items-center lg:aspect-square lg:max-w-48">
            <button type="button" aria-label={textInFront ? 'Hide Rahul’s bio' : 'Show Rahul’s bio'} aria-controls="portrait-bio" aria-expanded={textInFront} onClick={() => setTextInFront((front) => !front)} className="relative w-full cursor-pointer">
              <span className={`block aspect-square overflow-hidden border border-signal bg-ink transition-[translate,scale,filter,opacity] duration-[950ms] ease-in-out ${textInFront ? 'translate-y-3 scale-[.62] opacity-35 brightness-[.35]' : 'translate-y-0 scale-100 opacity-100 brightness-100'}`}>
                {portraitFailed ? (
                  <span className="grid h-full place-items-center px-2 text-center font-display">Trez portrait</span>
                ) : (
                  <img src={`${media}trez-portrait-original.png`} width="192" height="192" alt="Pixel-art portrait of Trez wearing a dark scarf" className="size-full object-cover [image-rendering:pixelated]" onError={() => setPortraitFailed(true)} />
                )}
              </span>
            </button>
          </div>
        </>
      )}
      {!stickerFailed && (
        <div aria-hidden="true" className={`pointer-events-none absolute top-2 right-[3%] w-[23%] mix-blend-screen motion-safe:animate-[sticker-float_6s_ease-in-out_-3s_infinite] ${floatPaused ? '[animation-play-state:paused]' : ''}`}>
          <img src={`${media}reference-sticker.webp`} width="158" height="146" alt="" className="relative z-10 w-full rotate-8" style={{ filter: 'url(#wine-sticker)' }} onError={handleStickerError} />
          {!showProjects && (
            <svg viewBox="0 0 40 66" className={`absolute top-[80%] left-[34%] w-[65%] overflow-visible text-signal transition-opacity duration-[950ms] ${textInFront ? 'opacity-0' : 'opacity-100'}`} fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M24 3c12 11 16 25 12 35-4 10-16 14-30 13m0 0 10 8M6 51l11-7" />
            </svg>
          )}
        </div>
      )}
      {!showProjects && (
        <h2 id="poster-title" className="absolute right-0 bottom-[9%] -rotate-9 text-right font-display text-[clamp(1.5rem,7.3vw,2rem)] leading-[.78] font-black tracking-[-.09em]">
          <Link to="/overclocked" className="inline-block min-h-11 hover:text-signal" aria-label="Overclocked forever. Open the Overclocked page">
            Overclocked<br /><span className="text-signal">forever.</span>
          </Link>
        </h2>
      )}
      {stickerFailed ? (
        <span className={`absolute bottom-0 left-1 text-signal ${mono}`} aria-hidden="true">[BLW]</span>
      ) : (
        <button type="button" aria-label="Pause poster animations" aria-pressed={floatPaused} title={floatPaused ? 'Resume floating' : 'Pause floating'} onClick={() => onPauseChange(!floatPaused)} className="absolute bottom-0 left-0 min-h-11 min-w-11 w-[24%] cursor-pointer mix-blend-screen motion-reduce:pointer-events-none motion-reduce:hidden">
          <img src={`${media}reference-sticker.webp`} width="158" height="146" alt="" className={`w-full -rotate-8 motion-safe:animate-[sticker-float_6s_ease-in-out_infinite] ${floatPaused ? '[animation-play-state:paused]' : ''}`} onError={handleStickerError} />
        </button>
      )}
      {!stickerFailed && <img src={`${media}reference-sticker.webp`} width="158" height="146" alt="" className="absolute bottom-0 left-0 hidden w-[24%] -rotate-8 mix-blend-screen motion-reduce:block" onError={handleStickerError} />}
    </div>
  )
}

function formatTime(seconds: number) {
  const whole = Math.floor(seconds)
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}

function StoryEntry() {
  const story = taleOfTheFool

  return (
    <article id="my-story" aria-labelledby="story-title" className="mx-auto mt-7 mb-6 w-[calc(100%_-_2rem)] max-w-[244px] lg:my-8 lg:max-w-sm">
      <Link to={story.path} aria-labelledby="story-title story-cta" className="group block rounded-[16px] border border-signal/65 bg-ink p-3 text-paper transition-[border-color] hover:border-white focus-visible:border-white lg:p-6">
        <div className={`flex items-center justify-between gap-2 border-b border-signal/45 pb-2 ${mono}`} style={{ color: story.accent }}>
          <span>{story.tag} / 001</span>
          <Icon kind="wave" size={18} />
        </div>
        <h2 id="story-title" className="mt-3 font-display text-[24px] leading-tight font-black tracking-[-.07em] lg:text-3xl">{story.title}</h2>
        <p className="mt-1 font-mono text-[12px] font-bold" style={{ color: story.accent }}>By Rahul · <time dateTime={story.date}>{story.dateLabel}</time></p>
        <p className="mt-2 text-sm leading-snug">{story.description}</p>
        <span id="story-cta" className="mt-2 inline-flex items-center gap-1.5 font-mono text-sm font-bold text-signal">
          <span className="decoration-white underline-offset-4 group-hover:underline">Read story</span><Icon kind="arrow" size={15} />
        </span>
      </Link>
    </article>
  )
}

function StoryReadingPage({ nextPart = false }: { nextPart?: boolean }) {
  const story = nextPart ? taleOfTheFoolPartTwo : taleOfTheFool
  const headline = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    document.title = `${story.title}${nextPart ? ' · Part 02' : ''} — Rahul`
    window.scrollTo({ top: 0, behavior: 'instant' })
    headline.current?.focus({ preventScroll: true })
  }, [story.title, nextPart])

  return (
    <div className="min-h-dvh bg-black text-paper">
      <div className="mx-auto w-full max-w-2xl px-3 pb-6 sm:px-6 lg:max-w-3xl lg:pt-4">
        <header className="flex items-center justify-between gap-2 px-1 py-3">
          <Link to="/blog" className="inline-flex min-h-11 items-center gap-1.5 rounded-sm bg-ink px-2.5 font-mono text-sm font-bold text-paper hover:underline">
            <span className="rotate-180"><Icon kind="arrow" size={15} /></span>
            Back to Story
          </Link>
          <Link to="/" state={returnToRahul} aria-label="Trez — back to Rahul" className={`inline-flex min-h-11 min-w-11 items-center rounded-sm text-paper hover:underline ${mono}`}>TREZ / 00{nextPart ? 2 : 1}</Link>
        </header>
        <main className="rounded-[24px] border border-signal/45 bg-ink px-4 pb-7 sm:px-6 lg:px-12 lg:pb-10">
          <article aria-labelledby="reading-title">
            <header className="border-b border-white/20 pt-7 pb-5">
              <p className={mono} style={{ color: story.accent }}>{story.tag} / {nextPart ? 'Part 02' : 'Part 01'}</p>
              <h1 id="reading-title" ref={headline} tabIndex={-1} className="mt-2 font-display text-[clamp(2.25rem,10vw,3.1rem)] leading-[.97] font-black tracking-[-.065em]">{story.title}</h1>
              <p className="mt-3 font-mono text-sm font-bold" style={{ color: story.accent }}>By Rahul · <time dateTime={story.date}>{story.dateLabel}</time></p>
            </header>
            <div className="mt-6 space-y-4 font-display text-[16px] leading-relaxed">
              {story.body.split(/\n\n+/).map((block, index) => {
                if (block === '---') return <hr key={index} className="my-7 border-white/20" />
                if (block.startsWith('## ')) return <h2 key={index} className="text-[22px] leading-tight font-black tracking-[-.035em]" style={{ color: story.accent }}>{block.slice(3)}</h2>
                if (block.startsWith('> ')) {
                  return (
                    <blockquote key={index} className={`rounded-r-lg border-l-2 py-3 pr-3 pl-3.5 whitespace-pre-line ${nextPart ? 'bg-[#251c10]' : 'bg-[#261216]'}`} style={{ borderColor: story.accent }}>
                      {block.replace(/^> /gm, '')}
                    </blockquote>
                  )
                }
                return <p key={index} className="whitespace-pre-line">{block}</p>
              })}
            </div>
            <Link to={nextPart ? taleOfTheFool.path : taleOfTheFool.nextPath} className={`mt-7 inline-flex min-h-11 items-center rounded-full px-4 font-mono text-sm font-bold text-ink ${nextPart ? 'bg-[#d8ae64] hover:bg-paper' : 'bg-signal hover:bg-paper'}`}>
              {nextPart ? '← Back to Part 01' : 'Continue to the next part →'}
            </Link>
          </article>
        </main>
        <footer className="mt-5 flex justify-between gap-2 px-1 font-mono text-sm text-paper">
          <span>© 2026 Rahul</span><span className={mono}>FIELD NOTES</span>
        </footer>
      </div>
    </div>
  )
}

function PosterPage({ issue = 0, focusOnEntry = false }: { issue?: 0 | 1 | 2; focusOnEntry?: boolean }) {
  const overclocked = issue === 1
  const blog = issue === 2
  const [track, setTrack] = useState(0)
  const [saved, setSaved] = useState<number[]>([])
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [duration, setDuration] = useState(0)
  const [audioError, setAudioError] = useState(false)
  const [floatPaused, setFloatPaused] = useState(false)
  const audio = useRef<HTMLAudioElement>(null)
  const headline = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    document.title = issue === 0 ? 'Rahul — Field Record 001' : `${issues[issue].title} — Rahul`
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      if (issue !== 0 || focusOnEntry) headline.current?.focus({ preventScroll: true })
    }
  }, [issue, focusOnEntry])

  function selectTrack(index: number) {
    if (index === track) return
    setTrack(index)
    setElapsed(0)
    setDuration(0)
    setAudioError(false)
    setPlaying(false)
    audio.current?.pause()
  }

  function togglePlayback() {
    const player = audio.current
    if (!player) return
    if (!player.paused) player.pause()
    else {
      setAudioError(false)
      void player.play().catch(() => setAudioError(true))
    }
  }

  return (
    <div className="min-h-dvh bg-black text-paper">
      <div id="kolektif" className="flex min-h-dvh flex-col overflow-x-clip px-3 pt-3 sm:px-6 sm:pt-6 lg:px-10">
        <main className="relative mx-auto w-full max-w-xl flex-1 lg:grid lg:max-w-6xl lg:grid-cols-2 lg:content-start lg:items-center lg:gap-x-10 lg:gap-y-6">
          <header className={`mx-4 mb-9 flex items-center justify-between pt-6 text-signal lg:col-span-2 lg:mb-0 lg:border-b lg:border-signal/35 lg:pt-2 lg:pb-4 ${mono}`}>
            <span>FIELD RECORD / {String(issue + 1).padStart(3, '0')}</span>
            <Link to="/" state={issue === 0 ? undefined : returnToRahul} replace={issue === 0} aria-label="Trez — back to Rahul" className="group -my-[13px] inline-flex min-h-11 min-w-11 items-center justify-end rounded-sm">
              <span className="rounded-sm bg-signal px-1.5 text-black transition-colors group-hover:bg-paper">Trez</span>
            </Link>
          </header>
          <section id="about" aria-label={blog ? 'Story' : 'About Trez'} className="scroll-mt-4 px-4 text-center lg:py-10">
            <div className="relative isolate mx-auto w-full max-w-[19rem] lg:max-w-[26rem]" aria-live="polite">
              <svg viewBox="0 0 110 106" className={`pointer-events-none absolute right-0 w-[44%] text-signal ${overclocked ? '-top-9' : '-top-7'} ${issue === 0 ? '-z-10' : 'z-10'}`} fill="currentColor" aria-hidden="true">
                <path d="m13 42 64-35 28 63-67 31z" fill="none" stroke="currentColor" opacity=".6" />
                <circle cx="13" cy="42" r="2.5" /><circle cx="77" cy="7" r="2.5" /><circle cx="105" cy="70" r="2.5" /><circle cx="38" cy="101" r="2.5" />
              </svg>
              <h1 ref={headline} tabIndex={-1} aria-label={issues[issue].title} className={`pr-[.085em] pl-[.02em] font-display font-bold tracking-[-.102em] ${overclocked ? 'text-[clamp(2.25rem,11vw,3rem)] leading-[1.53]' : 'text-[clamp(3.8rem,18vw,4.95rem)] leading-[.94]'}`}>
                <LiquidTitle variant={blog ? 'story' : overclocked ? 'overclocked' : 'rahul'} paused={floatPaused} />
              </h1>
              <span className={`absolute left-[55%] -translate-x-1/2 rounded-full bg-signal px-2 text-ink ${blog ? 'top-[81%] z-20' : overclocked ? 'top-[57%] z-20' : 'top-[64%]'} ${mono}`}>{issues[issue].tag}</span>
            </div>
            <nav className="relative mx-auto mt-2 flex w-fit" aria-label="Poster pages">
              {issues.map(({ title, path }, i) => (
                <Link key={path} to={path} state={blog && i === 0 ? returnToRahul : undefined} aria-label={`Show poster ${i + 1}: ${title}`} aria-current={issue === i ? 'page' : undefined} className="grid size-11 place-items-center">
                  <span className={`h-2 rounded-full ${issue === i ? 'w-2 bg-paper' : 'w-4 border border-paper/55'}`} />
                </Link>
              ))}
              {blog && (
                <button type="button" aria-label="Pause Story animation" aria-pressed={floatPaused} title={floatPaused ? 'Resume animation' : 'Pause animation'} onClick={() => setFloatPaused((paused) => !paused)} className="absolute top-0 -right-12 grid size-11 cursor-pointer place-items-center rounded-full text-signal motion-reduce:hidden">
                  <Icon kind={floatPaused ? 'play' : 'pause'} size={15} />
                </button>
              )}
            </nav>
            <p className="mt-0.5 font-display text-[19px] leading-none font-black tracking-[-.065em] text-signal lg:text-2xl">{issues[issue].caption}</p>
          </section>

          {blog ? <StoryEntry /> : (
            <section aria-labelledby={overclocked ? undefined : 'poster-title'} aria-label={overclocked ? 'Projects and floating cat stickers' : undefined} className="mt-1 min-w-0 px-4 lg:mt-0">
              <Portrait showProjects={overclocked} floatPaused={floatPaused} onPauseChange={setFloatPaused} />
            </section>
          )}

          {issue === 0 && <>
          <section aria-label="Rahul’s profile" className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 px-4 lg:mt-0 lg:self-start">
            <span className={`text-signal ${mono}`} aria-hidden="true">RH<br /><span className="text-paper">/ IDN</span></span>
            <div>
              <p className={`mb-2 text-right text-signal ${mono}`}>PROFILE / 001</p>
              <div className="grid grid-cols-2 gap-1.5">
                <MetricBadge value="08" label="Projects" accent />
                <LiveAge />
                <GitHubCommits />
                <ClockStatus paused={floatPaused} />
              </div>
            </div>
          </section>

          <section id="rilisan" aria-labelledby="release-title" className="scroll-mt-4 px-4 pt-6 pb-5 lg:pt-0">
            <div className="flex flex-wrap gap-1.5">
              {([['Instagram', 'https://www.instagram.com/'], ['GitHub', githubProfile]] as const).map(([label, href]) => (
                <a href={href} key={href} className={`${capsule} gap-1 bg-signal text-ink hover:bg-paper`}>{label}<Icon kind="arrow" size={11} /></a>
              ))}
              <Link to="/blog" className={`${capsule} gap-1 bg-signal text-ink hover:bg-paper`}>Blog<Icon kind="arrow" size={11} /></Link>
            </div>
            <h2 id="release-title" className="mt-4 mb-1.5 scroll-mt-4 font-display text-[21px] font-black tracking-[-.06em] text-signal">Track index<span className={`ml-2 text-paper ${mono}`}>01—03</span></h2>
            <div className="flex flex-wrap gap-1.5">
              {tracks.map((item, i) => (
                <button key={item.file} type="button" aria-pressed={i === track} onClick={() => selectTrack(i)} className={`${capsule} cursor-pointer border ${i === track ? 'border-signal bg-signal text-ink' : 'border-white/45 text-paper hover:border-paper'}`}>{item.title}</button>
              ))}
              <span className={`${capsule} border border-dashed border-white/35 text-[#c2b8ae]`} aria-live="polite">{tracks[track].category}</span>
            </div>
          </section>
          </>}

        </main>
          <footer id="blog" className="mx-auto w-full max-w-xl scroll-mt-4 px-4 pt-2 pb-6 lg:mt-6 lg:max-w-6xl">
            <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-10 lg:border-t lg:border-signal/35 lg:pt-5">
            <div className={`mb-8 flex items-center justify-between gap-2 lg:mb-0 ${blog ? 'lg:col-span-2' : ''}`}>
              <span className="rounded-full bg-signal px-3 py-0.5 font-display text-[23px] font-black tracking-[-.08em] text-ink">{overclocked ? 'Rahul’s Stack' : 'Rahul’s Blog'}</span>
              <a href="#kolektif" aria-label="Back to top" className="grid size-11 shrink-0 place-items-center rounded-full border border-signal bg-black text-signal hover:text-paper"><span className="-rotate-45"><Icon kind="arrow" /></span></a>
              <span className={`ml-auto text-right text-paper ${mono}`}>FIELD<br />NOTES</span>
            </div>
            {!blog && <>
            <section aria-label="Demo music player" className="ml-auto w-[min(100%,322px)] rounded-[21px] border border-signal bg-black p-3 shadow-[3px_3px_0_#ff1e00] lg:w-full">
              {!overclocked && <Link to={taleOfTheFool.path} className="mb-2 flex min-h-11 items-center justify-between gap-2 border-b border-white/25 text-sm font-bold text-paper hover:underline">{taleOfTheFool.title}<Icon kind="arrow" size={15} /></Link>}
              <div className="flex items-center gap-2.5">
                <div aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-lg bg-signal font-display text-[15px] leading-none font-black tracking-[-.09em] text-ink">[RH]</div>
                <div className="min-w-0 flex-1">
                  <p className={`${mono} text-[#c2b8ae]`}>DEMO AUDIO · 0{track + 1}</p>
                  <h2 className="font-display text-[16px] leading-tight font-black tracking-[-.025em]" aria-live="polite">{tracks[track].title}</h2>
                </div>
                <button type="button" onClick={togglePlayback} aria-label={playing ? 'Pause demo' : 'Play demo'} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-signal text-ink hover:bg-paper focus-visible:outline-paper"><Icon kind={playing ? 'pause' : 'play'} /></button>
                <button type="button" aria-label="Save this demo for this session" aria-pressed={saved.includes(track)} onClick={() => setSaved((items) => items.includes(track) ? items.filter((item) => item !== track) : [...items, track])} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-signal text-ink hover:bg-paper focus-visible:outline-paper"><Icon kind={saved.includes(track) ? 'check' : 'plus'} /></button>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <span className={mono}>{formatTime(elapsed)}</span>
                <input className="h-11 min-w-0 flex-1 cursor-pointer accent-signal disabled:cursor-default" type="range" aria-label="Seek in demo" min="0" max={duration || 1} step=".1" value={elapsed} disabled={!duration} onChange={(event) => { if (audio.current) { audio.current.currentTime = Number(event.target.value); setElapsed(audio.current.currentTime) } }} />
                <span className={mono}>{formatTime(duration)}</span>
              </div>
              <div className="flex min-h-6 flex-wrap items-center justify-between gap-1">
                <span className={`inline-flex items-center gap-1 rounded-full bg-ink px-2 py-1 text-paper ${mono}`}><Icon kind="wave" size={14} /> Demo stream</span>
                <span role="status" className={`${mono} text-[#c2b8ae]`}>{audioError ? 'Audio unavailable' : saved.includes(track) ? 'Saved this session' : 'Trez'}</span>
              </div>
              <audio ref={audio} src={`${media}${tracks[track].file}.mp3`} preload="metadata" onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)} onTimeUpdate={(event) => setElapsed(event.currentTarget.currentTime)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => setAudioError(true)} />
            </section>
            </>}
            </div>
            <div className="mt-5 flex items-end justify-between gap-2">
              <small className="inline-flex items-baseline gap-1.5 whitespace-nowrap font-display leading-none text-paper">
                <span className="text-[16px] font-bold">©</span><span className="text-[14px] font-bold">2026</span><strong className="text-[20px] font-black tracking-[-.06em]">Rahul</strong>
              </small>
              <span className={`${mono} text-right text-paper`}>SOUND FROM<br />THE UNDERGROUND.</span>
            </div>
          </footer>
      </div>
    </div>
  )
}

function HomePage() {
  const [searchParams] = useSearchParams()
  const { state } = useLocation()
  return searchParams.get('poster') === 'wild' ? <Navigate to="/blog" replace /> : <PosterPage focusOnEntry={state?.slideToRahul === true} />
}

function PageTransition() {
  const { pathname } = useLocation()
  const [entry, setEntry] = useState({ pathname, movingRight: false })

  if (entry.pathname !== pathname) {
    setEntry({
      pathname,
      movingRight: pathname === '/' && /^\/blog(?:\/|$)/i.test(entry.pathname),
    })
  }

  return (
    <div className="min-h-dvh overflow-x-clip bg-black">
      <div key={pathname} className={`motion-safe:animate-[page-enter_650ms_cubic-bezier(.32,.65,.28,1)_backwards] ${entry.movingRight ? '[--page-enter-x:clamp(-4.5rem,-9vw,-1.75rem)]' : '[--page-enter-x:clamp(1.75rem,9vw,4.5rem)]'}`}>
        <Outlet />
      </div>
    </div>
  )
}

const router = createBrowserRouter([{
  Component: PageTransition,
  children: [
    { path: '/', Component: HomePage },
    { path: '/overclocked', element: <PosterPage issue={1} /> },
    { path: '/blog', element: <PosterPage issue={2} /> },
    { path: taleOfTheFool.path, Component: StoryReadingPage },
    { path: taleOfTheFool.nextPath, element: <StoryReadingPage nextPart /> },
    { path: '*', element: <Navigate to="/" replace /> },
  ],
}], { basename: import.meta.env.BASE_URL })

export default function App() {
  return <RouterProvider router={router} />
}
