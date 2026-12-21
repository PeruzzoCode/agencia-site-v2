'use client'

import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, ChevronLeft, ChevronRight, Camera, Mail, Menu, MessageCircle, Play, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import { categories, projects, services, studio } from '../content/studio'
import type { Project } from '../content/studio'

const navigation = [
  { href: '#portfolio', text: 'Portfólio' },
  { href: '#processo', text: 'Processo' },
  { href: '#servicos', text: 'Serviços' },
]

function Wordmark() {
  return (
    <a className="wordmark inline-flex items-center" href="#inicio" aria-label="VELORA Studio, início">
      <span className="brand-glyph" aria-hidden="true" />
      <span className="wordmark-name">VELORA<span> STUDIO</span></span>
    </a>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        document.getElementById('menu-toggle')?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="header-inner shell">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map(({ href, text }) => <a key={href} href={href}>{text}</a>)}
        </nav>
        <a className="header-contact" href="#contato">Vamos conversar <ArrowUpRight size={15} aria-hidden="true" /></a>
        <button id="menu-toggle" className="menu-toggle icon-button" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-nav" className="mobile-nav" aria-label="Navegação móvel" hidden={!menuOpen}>
        {[...navigation, { href: '#contato', text: 'Contato' }].map(({ href, text }) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>{text}<ArrowUpRight size={18} aria-hidden="true" /></a>
        ))}
      </nav>
    </header>
  )
}

function useCinematicScroll() {
  const stage = useRef<HTMLElement>(null)
  const progress = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    function update() {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      progress.current?.style.setProperty('--scroll', String(max > 0 ? window.scrollY / max : 0))
      const height = stage.current?.offsetHeight || 1
      const amount = motion.matches ? 0 : Math.max(0, Math.min(window.scrollY / height, 1))
      stage.current?.style.setProperty('--hero-scroll', String(amount))
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    motion.addEventListener('change', schedule)
    const resize = new ResizeObserver(schedule)
    resize.observe(document.body)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener('change', schedule)
      resize.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return { stage, progress }
}

function HeroVideo({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const query = matchMedia('(min-width: 760px) and (prefers-reduced-motion: no-preference)')
    let visible = true
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection

    const sync = () => {
      if (!query.matches || paused || !visible || document.hidden || connection?.saveData) {
        video.pause()
        return
      }
      if (!video.getAttribute('src')) video.src = '/media/hero.mp4'
      void video.play().catch(() => undefined)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    }, { threshold: 0.12 })

    observer.observe(video)
    query.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      video.pause()
      observer.disconnect()
      query.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [paused])

  return <video ref={ref} className="hero-video" poster="/media/hero.webp" preload="none" muted playsInline aria-hidden="true" />
}

function Hero({ stage, onShowreel, paused }: { stage: React.RefObject<HTMLElement | null>; onShowreel: () => void; paused: boolean }) {
  return (
    <section id="inicio" className="hero" ref={stage} aria-labelledby="hero-title">
      <div className="hero-media">
        <picture>
          <source media="(max-width: 759px)" srcSet="/media/hero-mobile.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/hero.webp" alt="" width="1600" height="896" fetchPriority="high" />
        </picture>
        <HeroVideo paused={paused} />
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-inner shell">
        <div className="hero-copy">
          <p className="eyebrow"><span className="orange-tick" /> Estúdio criativo independente</p>
          <h1 id="hero-title">Criativos que<br />capturam<br className="mobile-break" /> atenção<span className="accent">.</span></h1>
          <p className="hero-description">Imagens e vídeos publicitários para marcas que querem se destacar.</p>
          <a className="filled-button" href="#portfolio">Explorar trabalhos <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
        <button type="button" className="showreel" onClick={onShowreel}>
          <span className="play-circle"><Play size={17} fill="currentColor" aria-hidden="true" /></span>
          <span><strong>Ver showreel</strong><span className="mono reel-runtime">00:16</span></span>
        </button>
      </div>
    </section>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className={'project project-' + project.slug}>
      <button className="project-link" type="button" onClick={onOpen} aria-label={'Ver projeto ' + project.name}>
        <span className="project-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.image} alt={project.alt} width="510" height="510" loading="lazy" decoding="async" />
          <span className="project-arrow"><ArrowUpRight size={20} aria-hidden="true" /></span>
        </span>
        <span className="project-caption">
          <strong>{project.name}</strong>
          <span className="mono">{project.category}</span>
        </span>
      </button>
    </article>
  )
}

function Portfolio({ onOpen }: { onOpen: (project: Project) => void }) {
  const [category, setCategory] = useState<string>('Todos')
  const visible = category === 'Todos' ? projects : projects.filter(project => project.category === category)

  return (
    <section id="portfolio" className="portfolio shell" aria-labelledby="portfolio-title">
      <div className="section-heading portfolio-heading">
        <div>
          <p className="eyebrow"><span className="orange-tick" /> Portfólio</p>
          <h2 id="portfolio-title">Trabalhos<br />selecionados<span className="accent">.</span></h2>
        </div>
        <p>Projetos conceituais de fotografia<br className="desktop-only" /> e produção audiovisual.</p>
      </div>
      <div className="filters flex flex-wrap" role="group" aria-label="Filtrar por categoria">
        {['Todos', ...categories].map(item => (
          <button key={item} type="button" aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>
        ))}
      </div>
      <div className="sr-only" aria-live="polite">{visible.length === 1 ? '1 projeto exibido' : visible.length + ' projetos exibidos'}</div>
      <div className={'project-grid' + (category === 'Todos' ? '' : ' filtered-grid')}>
        {visible.map(project => <ProjectCard key={project.slug} project={project} onOpen={() => onOpen(project)} />)}
      </div>
    </section>
  )
}

function Comparison() {
  const [position, setPosition] = useState(46)

  return (
    <section id="processo" className="process-section" aria-labelledby="process-title">
      <div className="shell">
        <div className="section-heading process-heading">
          <div>
            <p className="eyebrow"><span className="orange-tick" /> Antes e depois</p>
            <h2 id="process-title">Da referência<br />à campanha<span className="accent">.</span></h2>
          </div>
          <p>Arraste para comparar a foto de referência com o resultado da direção de arte.</p>
        </div>
        <figure className="comparison" style={{ '--position': position + '%' } as CSSProperties}>
          <picture>
            <source media="(max-width: 759px)" srcSet="/media/depois-mobile.webp" />
            <img className="comparison-image" src="/media/depois.webp" alt="Depois: frasco turquesa cercado por água sob iluminação cinematográfica" width="1280" height="680" loading="lazy" />
          </picture>
          <picture>
            <source media="(max-width: 759px)" srcSet="/media/antes-mobile.webp" />
            <img className="comparison-image before-image" src="/media/antes.webp" alt="Antes: o mesmo frasco sobre uma mesa cinza com iluminação simples" width="1280" height="680" loading="lazy" />
          </picture>
          <span className="comparison-tag before-tag mono" aria-hidden="true">Antes</span>
          <span className="comparison-tag after-tag mono" aria-hidden="true">Depois</span>
          <span className="comparison-line" aria-hidden="true">
            <span className="comparison-handle"><ChevronLeft size={16} /><ChevronRight size={16} /></span>
          </span>
          <input type="range" min="0" max="100" value={position} onChange={event => setPosition(Number(event.target.value))} aria-label="Comparar o antes e o depois" aria-valuetext={position + '% da foto de referência visível'} />
        </figure>
      </div>
    </section>
  )
}

function Services() {
  const [active, setActive] = useState(0)

  return (
    <section id="servicos" className="services shell" aria-labelledby="services-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span className="orange-tick" /> Serviços</p>
          <h2 id="services-title">O que fazemos<span className="accent">.</span></h2>
        </div>
      </div>
      <div className="services-layout">
        <div className="service-list">
          {services.map(({ name, description }, index) => (
            <div className="service" key={name}>
              <h3>
                <button type="button" aria-expanded={index === active} aria-controls={'service-' + index} onClick={() => setActive(active === index ? -1 : index)}>
                  <span>{name}</span>
                  <span className="service-indicator" aria-hidden="true">{index === active ? '−' : '+'}</span>
                </button>
              </h3>
              <div id={'service-' + index} className="service-details" hidden={index !== active}><p>{description}</p></div>
            </div>
          ))}
        </div>
        <div className="service-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={services[Math.max(0, active)].image} src={services[Math.max(0, active)].image} alt="" width="510" height="510" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

function ContactChannel({ href, icon, children }: { href?: string; icon: ReactNode; children: ReactNode }) {
  const content = <>{icon}<span>{children}</span>{href && <ArrowUpRight size={17} aria-hidden="true" />}</>
  return href
    ? <a className="contact-link" href={href}>{content}</a>
    : <span className="contact-link pending-channel">{content}</span>
}

function Contact() {
  const { whatsapp, instagram, email } = studio.contacts

  return (
    <section id="contato" className="contact" aria-labelledby="contact-title">
      <div className="shell">
        <p className="eyebrow"><span className="orange-tick" /> Contato</p>
        <h2 id="contact-title">Vamos criar algo que<br className="desktop-only" /> mereça atenção<span className="accent">.</span></h2>
        <div className="contact-channels flex flex-wrap">
          <ContactChannel href={whatsapp} icon={<MessageCircle size={19} aria-hidden="true" />}>WhatsApp</ContactChannel>
          <ContactChannel href={instagram} icon={<Camera size={19} aria-hidden="true" />}>Instagram</ContactChannel>
          <ContactChannel href={email ? 'mailto:' + email : undefined} icon={<Mail size={19} aria-hidden="true" />}>E-mail</ContactChannel>
        </div>
        {(!whatsapp || !instagram || !email) && <p className="contact-status">Canais de contato em configuração.</p>}
      </div>
    </section>
  )
}

type Viewer = { kind: 'reel' } | { kind: 'project'; project: Project }

function MediaDialog({ view, onClose, onBrowse }: { view: Viewer | null; onClose: () => void; onBrowse: (direction: number) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const isOpen = view !== null
  const project = view?.kind === 'project' ? view.project : null

  useEffect(() => {
    const element = dialog.current
    if (!element || !isOpen) return
    element.showModal()
    closeButton.current?.focus()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = previous
    }
  }, [isOpen])

  function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <dialog ref={dialog} className="media-dialog" aria-labelledby="media-title" onClick={closeOnBackdrop} onCancel={event => { event.preventDefault(); onClose() }}>
      {view && (
        <div className="media-dialog-inner">
          <header className="dialog-header flex items-center justify-between">
            <div>
              <p className="eyebrow">{project ? project.category + ' · Projeto conceitual' : 'VELORA Studio'}</p>
              <h2 id="media-title">{project?.name || 'Showreel'}</h2>
            </div>
            <button ref={closeButton} type="button" className="icon-button" aria-label="Fechar visualização" onClick={onClose}><X aria-hidden="true" /></button>
          </header>
          <video key={project?.slug || 'reel'} className="dialog-video" src={project?.video || '/media/showreel.mp4'} poster={project?.image || '/media/hero.webp'} controls preload="metadata" playsInline muted loop={Boolean(project)} aria-label={project ? 'Filme silencioso de ' + project.name : 'Showreel silencioso da VELORA Studio'} />
          {project && (
            <footer className="dialog-footer">
              <p>{project.description}</p>
              <div className="flex gap-2">
                <button className="icon-button" type="button" aria-label="Projeto anterior" onClick={() => onBrowse(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
                <button className="icon-button" type="button" aria-label="Próximo projeto" onClick={() => onBrowse(1)}><ArrowRight size={20} aria-hidden="true" /></button>
              </div>
            </footer>
          )}
        </div>
      )}
    </dialog>
  )
}

export function StudioSite() {
  const { stage, progress } = useCinematicScroll()
  const [viewer, setViewer] = useState<Viewer | null>(null)

  function browseProjects(direction: number) {
    if (viewer?.kind !== 'project') return
    const index = projects.indexOf(viewer.project)
    const next = (index + direction + projects.length) % projects.length
    setViewer({ kind: 'project', project: projects[next] })
  }

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <div ref={progress} className="scroll-meter" aria-hidden="true" />
      <main id="conteudo">
        <Hero stage={stage} onShowreel={() => setViewer({ kind: 'reel' })} paused={viewer !== null} />
        <Portfolio onOpen={project => setViewer({ kind: 'project', project })} />
        <Comparison />
        <Services />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="shell">
          <Wordmark />
          <small>© {new Date().getFullYear()} VELORA Studio</small>
          <a className="back-top" href="#inicio">Voltar ao topo <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </footer>
      <MediaDialog view={viewer} onClose={() => setViewer(null)} onBrowse={browseProjects} />
    </>
  )
}
