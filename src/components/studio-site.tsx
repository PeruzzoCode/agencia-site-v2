'use client'

import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, ChevronLeft, ChevronRight, Camera, Mail, Menu, MessageCircle, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { projects, services, studio } from '../content/studio'
import type { Project } from '../content/studio'
import { FlipGallery } from '@/components/ui/flip-gallery'
import { updateComparison, useComparisonMotion, useStudioMotion } from './studio-motion'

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

function MaskedLine({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={className ? 'motion-line ' + className : 'motion-line'}><span data-scroll-line>{children}</span></span>
}

function Hero({ onOpen }: { onOpen: () => void }) {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero-frame">
        <div className="hero-media">
          <picture className="hero-photo">
            <source media="(max-width: 759px)" srcSet="/media/hero-mobile.webp" />
            <img src="/media/hero.webp" alt="" width="1600" height="900" fetchPriority="high" />
          </picture>
        </div>
        <div className="hero-ambient" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-edge" aria-hidden="true" />
        <div className="hero-inner shell">
          <div className="hero-copy">
            <p className="eyebrow"><span className="orange-tick" /> Estúdio criativo independente</p>
            <h1 className="hero-title" id="hero-title"><MaskedLine>Criativos que</MaskedLine>{' '}<MaskedLine>capturam atenção<span className="accent">.</span></MaskedLine></h1>
            <p className="hero-description">Imagens e vídeos publicitários para marcas que querem se destacar.</p>
            <div><a className="filled-button" href="#portfolio">Explorar trabalhos <ArrowDown size={17} aria-hidden="true" /></a></div>
          </div>
          <button type="button" className="hero-project" onClick={onOpen} aria-label="Ver conceito NOIR">
            <span className="hero-project-icon"><ArrowUpRight size={19} aria-hidden="true" /></span>
            <span><strong>NOIR</strong><span className="mono hero-project-label">Projeto conceitual</span></span>
          </button>
        </div>
      </div>
    </section>
  )
}

const galleryItems = projects.map(project => ({
  id: project.slug,
  title: project.name,
  note: project.category,
  src: project.image,
  alt: project.alt,
}))

function Portfolio({ onOpen, suspended }: { onOpen: (project: Project) => void; suspended: boolean }) {
  return (
    <section id="portfolio" className="portfolio shell" data-scroll-section aria-labelledby="portfolio-title">
      <div className="section-heading portfolio-heading">
        <div>
          <p className="eyebrow"><span className="orange-tick" /> Portfólio</p>
          <h2 id="portfolio-title"><MaskedLine>Trabalhos</MaskedLine>{' '}<MaskedLine>selecionados<span className="accent">.</span></MaskedLine></h2>
        </div>
        <p data-scroll-detail>Projetos conceituais de fotografia<br className="desktop-only" /> e produção audiovisual.</p>
      </div>
      <div data-scroll-photo>
        <FlipGallery
          items={galleryItems}
          suspended={suspended}
          onOpen={item => {
            const project = projects.find(candidate => candidate.slug === item.id)
            if (project) onOpen(project)
          }}
        />
      </div>
    </section>
  )
}

function Comparison() {
  const frame = useRef<HTMLElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const interacted = useRef(false)
  useComparisonMotion(frame, input, interacted)

  return (
    <section id="processo" className="process-section" data-scroll-section aria-labelledby="process-title">
      <div className="shell">
        <div className="section-heading process-heading">
          <div>
            <p className="eyebrow"><span className="orange-tick" /> Antes e depois</p>
            <h2 id="process-title"><MaskedLine>Da referência</MaskedLine>{' '}<MaskedLine>à campanha<span className="accent">.</span></MaskedLine></h2>
          </div>
          <p data-scroll-detail>Arraste para comparar a foto de referência com o resultado da direção de arte.</p>
        </div>
        <figure className="comparison" ref={frame}>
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
          <span className="comparison-line" aria-hidden="true" />
          <span className="comparison-handle" aria-hidden="true"><ChevronLeft size={16} /><ChevronRight size={16} /></span>
          <input
            ref={input}
            type="range"
            min="0"
            max="100"
            defaultValue="46"
            aria-label="Comparar o antes e o depois"
            aria-valuetext="46% da foto de referência visível"
            onPointerDown={() => { interacted.current = true }}
            onChange={event => {
              interacted.current = true
              if (frame.current) updateComparison(frame.current, event.currentTarget, Number(event.currentTarget.value))
            }}
          />
        </figure>
      </div>
    </section>
  )
}

function Services() {
  const [active, setActive] = useState(0)
  const [image, setImage] = useState(0)

  return (
    <section id="servicos" className="services shell" data-scroll-section aria-labelledby="services-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span className="orange-tick" /> Serviços</p>
          <h2 id="services-title"><MaskedLine>O que fazemos<span className="accent">.</span></MaskedLine></h2>
        </div>
      </div>
      <div className="services-layout">
        <div className="service-list">
          {services.map(({ name, description }, index) => (
            <div className="service" key={name}>
              <h3>
                <button type="button" aria-expanded={index === active} aria-controls={'service-' + index} onClick={() => {
                  setActive(active === index ? -1 : index)
                  setImage(index)
                }}>
                  <span>{name}</span>
                  <span className="service-indicator" aria-hidden="true">{index === active ? '−' : '+'}</span>
                </button>
              </h3>
              <div id={'service-' + index} className="service-details" data-expanded={index === active} aria-hidden={index !== active}><div><p>{description}</p></div></div>
            </div>
          ))}
        </div>
        <div className="service-image" data-scroll-photo aria-hidden="true">
          {services.map((service, index) => (
            <img className="service-image-layer" key={service.name} data-active={index === image} src={service.image} alt="" width="510" height="510" loading="lazy" />
          ))}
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
    <section id="contato" className="contact" data-scroll-section aria-labelledby="contact-title">
      <div className="contact-ambient" aria-hidden="true" />
      <div className="shell">
        <p className="eyebrow"><span className="orange-tick" /> Contato</p>
        <h2 id="contact-title"><MaskedLine>Vamos criar algo que</MaskedLine>{' '}<MaskedLine>mereça atenção<span className="accent">.</span></MaskedLine></h2>
        <div className="contact-channels flex flex-wrap" data-scroll-detail>
          <ContactChannel href={whatsapp} icon={<MessageCircle size={19} aria-hidden="true" />}>WhatsApp</ContactChannel>
          <ContactChannel href={instagram} icon={<Camera size={19} aria-hidden="true" />}>Instagram</ContactChannel>
          <ContactChannel href={email ? 'mailto:' + email : undefined} icon={<Mail size={19} aria-hidden="true" />}>E-mail</ContactChannel>
        </div>
        {(!whatsapp || !instagram || !email) && <p className="contact-status">Canais de contato em configuração.</p>}
      </div>
    </section>
  )
}

function ProjectDialog({ project, onClose, onBrowse }: { project: Project | null; onClose: () => void; onBrowse: (direction: number) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const isOpen = project !== null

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
      {project && (
        <div className="media-dialog-inner">
          <header className="dialog-header flex items-center justify-between">
            <div>
              <p className="eyebrow">{project.category} · Projeto conceitual</p>
              <h2 id="media-title">{project.name}</h2>
            </div>
            <button ref={closeButton} type="button" className="icon-button" aria-label="Fechar visualização" onClick={onClose}><X aria-hidden="true" /></button>
          </header>
          <img className="dialog-image" src={project.image} alt={project.alt} width="510" height="510" />
          <footer className="dialog-footer">
            <p>{project.description}</p>
            <div className="flex gap-2">
              <button className="icon-button" type="button" aria-label="Projeto anterior" onClick={() => onBrowse(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
              <button className="icon-button" type="button" aria-label="Próximo projeto" onClick={() => onBrowse(1)}><ArrowRight size={20} aria-hidden="true" /></button>
            </div>
          </footer>
        </div>
      )}
    </dialog>
  )
}

export function StudioSite() {
  const root = useRef<HTMLDivElement>(null)
  const [viewer, setViewer] = useState<Project | null>(null)
  useStudioMotion(root)

  function browseProjects(direction: number) {
    if (!viewer) return
    const index = projects.indexOf(viewer)
    const next = (index + direction + projects.length) % projects.length
    setViewer(projects[next])
  }

  return (
    <div ref={root}>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <div className="scroll-meter" aria-hidden="true" />
      <main id="conteudo">
        <Hero onOpen={() => setViewer(projects[0])} />
        <Portfolio onOpen={setViewer} suspended={viewer !== null} />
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
      <ProjectDialog project={viewer} onClose={() => setViewer(null)} onBrowse={browseProjects} />
    </div>
  )
}
