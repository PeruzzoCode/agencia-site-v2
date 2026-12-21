'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function useStudioMotion(root: RefObject<HTMLDivElement | null>) {
  useGSAP(() => {
    const find = gsap.utils.selector(root)
    const motion = gsap.matchMedia()

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const [hero] = find('.hero')
      const [frame] = find('.hero-frame')

      if (!window.scrollY && (!location.hash || location.hash === '#inicio')) {
        gsap.timeline({ defaults: { ease: 'power3.out' } })
          .from(find('.hero-title [data-scroll-line]'), { yPercent: 105, duration: 0.97, stagger: 0.12 }, 0)
          .from(find('.hero-copy .eyebrow'), { y: 12, opacity: 0, duration: 0.45 }, 0.1)
      }

      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: hero,
          pin: frame,
          refreshPriority: 10,
          start: 'top top',
          end: () => '+=' + Math.round(Math.min(320, window.innerHeight * (window.innerWidth < 760 ? 0.25 : 0.34))),
          scrub: 0.28,
          invalidateOnRefresh: true,
        },
      })
        .to(find('.hero-photo'), { xPercent: 2.5, yPercent: 8, scale: 1.13, duration: 1 }, 0)
        .to(find('.hero-ambient'), { xPercent: -9, yPercent: -8, opacity: 0.8, duration: 1 }, 0)
        .to(find('.hero-title'), { x: -13, y: -56, duration: 1 }, 0)
        .to(find('.hero-copy > :not(.hero-title)'), { y: -32, duration: 1 }, 0)
        .to(find('.hero-edge'), { yPercent: -53, duration: 1 }, 0)
        .to(find('.hero-project'), { y: -32, duration: 1 }, 0)

      for (const section of find('[data-scroll-section]')) {
        const select = gsap.utils.selector(section)
        const lines = select('[data-scroll-line]')
        const photo = select('[data-scroll-photo]')
        const details = select('[data-scroll-detail]')
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: section, start: 'top 95%', end: 'top 33%', scrub: 0.24 },
        })

        if (lines.length) timeline.from(lines, { yPercent: 103, stagger: 0.1, duration: 0.55 }, 0)
        if (details.length) timeline.from(details, { y: 32, opacity: 0.3, duration: 0.75 }, 0.15)
        if (photo.length) {
          gsap.fromTo(photo, { clipPath: 'inset(10% 0% 23% 0%)' }, {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: { trigger: photo[0], start: 'top 97%', end: 'top 57%', scrub: 0.28 },
          })
        }
      }

      gsap.fromTo(find('.service-image-layer'), { yPercent: -3 }, {
        yPercent: 3, ease: 'none',
        scrollTrigger: { trigger: find('.service-image')[0], start: 'top bottom', end: 'bottom top', scrub: 0.3 },
      })

      gsap.fromTo(find('.contact-ambient'), { xPercent: -24, yPercent: 25, opacity: 0.14 }, {
        xPercent: 0, yPercent: 0, opacity: 1, ease: 'none',
        scrollTrigger: { trigger: find('.contact')[0], start: 'top bottom', end: 'bottom bottom', scrub: 0.35 },
      })

      gsap.fromTo(find('.scroll-meter'), { scaleX: 0 }, {
        scaleX: 1, ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: true },
      })
    })

    return () => motion.revert()
  }, { scope: root })
}

export function useComparisonMotion(
  root: RefObject<HTMLElement | null>,
  range: RefObject<HTMLInputElement | null>,
  hasInteracted: RefObject<boolean>,
) {
  useGSAP(() => {
    const element = root.current
    const input = range.current
    if (!element || !input) return
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const divider = { shown: 100 }
      const update = () => {
        if (hasInteracted.current) return
        updateComparison(element, input, Math.round(divider.shown))
      }
      update()

      gsap.to(divider, {
        shown: 0, ease: 'none', onUpdate: update,
        scrollTrigger: { trigger: element, start: 'top 72%', end: 'top 20%', scrub: 0.32 },
      })
      return () => {
        if (!hasInteracted.current) updateComparison(element, input, 46)
      }
    })

    return () => media.revert()
  }, { scope: root })
}

export function updateComparison(frame: HTMLElement, input: HTMLInputElement, value: number) {
  frame.style.setProperty('--position', value + '%')
  input.value = String(value)
  input.setAttribute('aria-valuetext', value + '% da foto de referência visível')
}
