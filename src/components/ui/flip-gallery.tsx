'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import { ArrowLeft, ArrowRight, Maximize2, Pause, Play } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { CSSProperties } from 'react'

gsap.registerPlugin(Flip, useGSAP)

export type FlipItem = {
  id: string
  src: string
  alt: string
  title: string
  note?: string
}

type Props = {
  items: FlipItem[]
  interval?: number
  duration?: number
  suspended?: boolean
  onOpen?: (item: FlipItem) => void
}

const RING = 2 * Math.PI * 15
const motionPreference = '(prefers-reduced-motion: reduce)'

function subscribeToMotion(notify: () => void) {
  const query = matchMedia(motionPreference)
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}

type Placement = { active: number; slots: number[] }

export function FlipGallery(props: Props) {
  if (!props.items.length) return null
  return <Gallery key={JSON.stringify(props.items.map(item => item.id))} {...props} />
}

function Gallery({ items, interval = 5.5, duration = 0.86, suspended = false, onOpen }: Props) {
  const root = useRef<HTMLElement>(null)
  const caption = useRef<HTMLDivElement>(null)
  const ring = useRef<SVGCircleElement>(null)
  const frames = useRef<Array<HTMLDivElement | null>>([])
  const timer = useRef<gsap.core.Tween | null>(null)
  const previousLayout = useRef<ReturnType<typeof Flip.getState> | null>(null)
  const flight = useRef(false)
  const queued = useRef<number | null>(null)
  const [view, setView] = useState<Placement>(() => ({ active: 0, slots: items.slice(1).map((_, index) => index + 1) }))
  const current = useRef(view)
  const [label, setLabel] = useState(0)
  const [paused, setPaused] = useState(false)
  const [resumeWhileFocused, setResumeWhileFocused] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const reduced = useSyncExternalStore(subscribeToMotion, () => matchMedia(motionPreference).matches, () => false)
  const { active, slots } = view
  const count = items.length
  const rotating = count > 1 && interval > 0 && !reduced
  const held = paused || (!resumeWhileFocused && (hasFocus || hovered)) || !visible || !pageVisible || suspended
  const item = items[label]

  const show = useCallback((target: number) => {
    const to = ((target % count) + count) % count
    if (flight.current) {
      queued.current = to
      return
    }
    const from = current.current.active
    if (to === from) return

    const next = { active: to, slots: current.current.slots.map(index => index === to ? from : index) }
    current.current = next
    if (!matchMedia(motionPreference).matches) {
      const moving = [frames.current[from], frames.current[to]].filter(node => node !== null)
      previousLayout.current = Flip.getState(moving)
      flight.current = true
    } else {
      setLabel(to)
    }
    setView(next)
  }, [count])

  useGSAP(() => {
    const layout = previousLayout.current
    if (!layout) return
    previousLayout.current = null

    const incoming = frames.current[active]
    gsap.set(incoming, { zIndex: 3 })
    const swap = Flip.from(layout, {
      absolute: true,
      scale: false,
      duration,
      ease: 'power3.inOut',
      onComplete: () => {
        gsap.set(incoming, { clearProps: 'zIndex' })
        flight.current = false
        const next = queued.current
        queued.current = null
        if (next !== null) requestAnimationFrame(() => show(next))
      },
    })

    const words = caption.current?.querySelectorAll('[data-caption-line]')
    const titleTransition = gsap.timeline()
      .to(words ?? [], { yPercent: -107, duration: duration * 0.32, stagger: 0.02, ease: 'power2.in' })
      .call(() => setLabel(active))
      .fromTo(words ?? [], { yPercent: 107 }, { yPercent: 0, duration: duration * 0.46, stagger: 0.025, ease: 'power3.out', immediateRender: false }, duration * 0.39)

    const finishOnLayoutChange = () => {
      titleTransition.progress(1)
      swap.progress(1)
    }
    window.addEventListener('resize', finishOnLayoutChange)
    const query = matchMedia(motionPreference)
    query.addEventListener('change', finishOnLayoutChange)
    return () => {
      window.removeEventListener('resize', finishOnLayoutChange)
      query.removeEventListener('change', finishOnLayoutChange)
    }
  }, { scope: root, dependencies: [active, duration, show], revertOnUpdate: true })

  useGSAP(() => {
    if (!ring.current || !rotating) return
    timer.current = gsap.fromTo(ring.current,
      { strokeDashoffset: RING },
      { strokeDashoffset: 0, paused: true, duration: interval, delay: active === 0 ? 0 : duration, ease: 'none', onComplete: () => show(active + 1) },
    )
    return () => { timer.current = null }
  }, { scope: root, dependencies: [active, duration, interval, rotating, show], revertOnUpdate: true })

  useEffect(() => {
    timer.current?.paused(held)
  }, [active, duration, held, interval, rotating])

  function togglePlayback() {
    setResumeWhileFocused(paused)
    setPaused(!paused)
  }

  useEffect(() => {
    if (!root.current || !rotating) return
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 })
    watcher.observe(root.current)
    const updateVisibility = () => setPageVisible(!document.hidden)
    updateVisibility()
    document.addEventListener('visibilitychange', updateVisibility)
    return () => {
      watcher.disconnect()
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [rotating])

  const columns = Math.min(5, slots.length) || 1
  const slotStyle = (slot: number) => ({
    '--desktop-row': slot + 1,
    '--mobile-row': Math.floor(slot / columns) + 2,
    '--mobile-column': (slot % columns) + 1,
  }) as CSSProperties

  return (
    <section
      ref={root}
      className="flip-gallery"
      style={{ '--slot-count': Math.max(1, slots.length), '--thumb-columns': columns } as CSSProperties}
      aria-roledescription="carrossel"
      aria-label="Projetos conceituais"
      onPointerEnter={event => { if (event.pointerType !== 'touch') setHovered(true) }}
      onPointerLeave={() => {
        setHovered(false)
        if (!hasFocus) setResumeWhileFocused(false)
      }}
      onFocus={event => { if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(true) }}
      onBlur={event => {
        if (event.currentTarget.contains(event.relatedTarget)) return
        setHasFocus(false)
        if (!hovered) setResumeWhileFocused(false)
      }}
      onKeyDown={event => {
        if (count < 2 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
        event.preventDefault()
        show(current.current.active + (event.key === 'ArrowRight' ? 1 : -1))
      }}
    >
      <div className="flip-viewer flip-main">
        <div className="flip-caption" ref={caption}>
          <p className="mono"><span data-caption-line>{item.note}</span></p>
          <h3><span data-caption-line>{item.title}</span></h3>
        </div>
        {onOpen && (
          <button className="icon-button flip-expand" type="button" aria-label={'Ampliar foto de ' + items[active].title} onClick={() => onOpen(items[active])}>
            <Maximize2 size={18} aria-hidden="true" />
          </button>
        )}
      </div>

      {items.map((image, index) => (
        <div
          key={image.id}
          className={'flip-frame ' + (index === active ? 'flip-main' : 'flip-thumb')}
          style={index === active ? undefined : slotStyle(slots.indexOf(index))}
          data-frame={image.id}
          aria-hidden="true"
        >
          <div ref={node => { frames.current[index] = node }} className="flip-picture" style={{ '--artwork': 'url("' + image.src + '")' } as CSSProperties}>
            <img src={image.src} alt="" width="510" height="510" loading="lazy" decoding="async" />
          </div>
        </div>
      ))}

      {slots.map((index, slot) => (
        <button key={slot} className="flip-slot flip-thumb" style={slotStyle(slot)} type="button" aria-label={'Selecionar ' + items[index].title} onClick={() => show(index)}>
          <span className="flip-slot-label">
            <strong>{items[index].title}</strong>
            <span className="mono">{items[index].note}</span>
          </span>
        </button>
      ))}

      {count > 1 && (
        <div className="flip-controls">
          <p className="mono flip-count" aria-hidden="true">{String(active + 1).padStart(2, '0')} <span>/</span> {String(count).padStart(2, '0')}</p>
          <div className="flip-buttons">
            <button className="icon-button" type="button" aria-label="Imagem anterior" onClick={() => show(current.current.active - 1)}><ArrowLeft size={18} aria-hidden="true" /></button>
            {rotating && (
              <button className="icon-button flip-timer" type="button" aria-label={paused ? 'Retomar rotação automática' : 'Pausar rotação automática'} onClick={togglePlayback}>
                <svg viewBox="0 0 36 36" aria-hidden="true">
                  <circle cx="18" cy="18" r="15" className="flip-ring-track" />
                  <circle ref={ring} cx="18" cy="18" r="15" className="flip-ring-progress" strokeDasharray={RING} strokeDashoffset={RING} />
                </svg>
                {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
              </button>
            )}
            <button className="icon-button" type="button" aria-label="Próxima imagem" onClick={() => show(current.current.active + 1)}><ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        </div>
      )}
      <p className="sr-only" aria-live={rotating && !held ? 'off' : 'polite'}>{item.title}, {label + 1} de {count}. {item.alt}</p>
    </section>
  )
}
