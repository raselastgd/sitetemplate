'use client'

import React, { useEffect, useRef, useState } from 'react'
import { assets } from './content'
import brandLogo from './assets/logo.svg'

const announcements = [
  [
    'Introducing Polymorphic Inference, starting with Together Compiler',
    '/polymorphic-inference',
  ],
  [
    'Introducing Together Post-Training: Better models, faster runs, lower costs',
    '/post-training',
  ],
  [
    'Introducing Together Link: Run open models inside the harness you already use',
    '/link',
  ],
  [
    'The Open Source AI Stack: models, inference, routers, harnesses & tools',
    '/blog',
  ],
  ['GLM-5.3 vs. GLM 5.3 Flash on DeepSWE', '/blog'],
  [
    '⚡ On-demand B200s now available on Together GPU Clusters',
    '/gpu-clusters',
  ],
]
const site = 'https://www.together.ai'
function Button({
  children,
  secondary = false,
  small = false,
  href = site + '/contact-sales',
  plain = false,
}) {
  return (
    <a
      href={href}
      className={`btn ${secondary ? 'secondary' : ''} ${small ? 'small' : ''} ${plain ? 'plain' : ''}`}
    >
      {children}
    </a>
  )
}

export default function App({
  items,
  open,
  setOpen,
  mobile,
  setMobile,
  desktopPanel,
  mobilePanel,
}) {
  // Start with the slide visible in the reference, then follow the source loop.
  const [announcement, setAnnouncement] = useState(4)
  const timer = useRef()
  const nav = useRef(null)
  const menuToggle = useRef(null)
  useEffect(() => {
    const t = setTimeout(
      () => setAnnouncement((announcement + 1) % announcements.length),
      announcement === 0 ? 5000 : 3000,
    )
    return () => clearTimeout(t)
  }, [announcement])
  useEffect(() => {
    const breakpoint = window.matchMedia('(max-width: 1023px)')
    const close = () => {
      setOpen(null)
      setMobile(false)
    }
    const outside = (event) => {
      if (!nav.current?.contains(event.target)) close()
    }
    const escape = (event) => {
      if (event.key !== 'Escape') return
      if (nav.current.contains(document.activeElement)) {
        if (menuToggle.current.getAttribute('aria-expanded') === 'true')
          menuToggle.current.focus()
        else nav.current.querySelector('[aria-expanded="true"]')?.focus()
      }
      close()
    }
    breakpoint.addEventListener('change', close)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      clearTimeout(timer.current)
      breakpoint.removeEventListener('change', close)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [setOpen, setMobile])
  useEffect(() => {
    if (mobile) {
      // The bottom Services shortcut can open this menu from down the page.
      if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'instant' })
      const root = document.documentElement
      const overflow = root.style.overflow
      root.style.overflow = 'hidden'
      nav.current
        .querySelector('#mobile-menu button')
        ?.focus({ preventScroll: true })
      return () => {
        root.style.overflow = overflow
      }
    }
  }, [mobile])
  const enter = (panelId) => {
    clearTimeout(timer.current)
    setOpen(panelId)
  }
  const leave = (event) => {
    if (!mobile && event.pointerType === 'mouse') {
      timer.current = setTimeout(() => setOpen(null), 100)
    }
  }
  return (
    <div className="reconstruction">
      <div className="announcement">
        <a key={announcement} href={site + announcements[announcement][1]}>
          {announcements[announcement][0]} →
        </a>
      </div>
      <nav ref={nav} onPointerLeave={leave} aria-label="Main navigation">
        <div className="nav-main">
          <a href={site} className="brand" aria-label="Together AI">
            <img src={brandLogo} alt="together.ai" />
          </a>
          <div className="nav-links">
            {items.map(({ label, panelId, href }) =>
              panelId ? (
                <button
                  key={panelId}
                  aria-expanded={open === panelId}
                  aria-controls="desktop-menu"
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse') enter(panelId)
                  }}
                  onClick={(event) => {
                    const toggle =
                      event.detail === 0 ||
                      event.nativeEvent.pointerType === 'touch'
                    enter(toggle && open === panelId ? null : panelId)
                  }}
                  onKeyDown={(event) => {
                    if (
                      event.key === 'ArrowDown' ||
                      (open === panelId &&
                        event.key === 'Tab' &&
                        !event.shiftKey)
                    ) {
                      event.preventDefault()
                      enter(panelId)
                      requestAnimationFrame(() =>
                        nav.current
                          ?.querySelector('#desktop-menu :is(button, a)')
                          ?.focus(),
                      )
                    }
                  }}
                >
                  {label}
                  <span
                    className={'chevron ' + (open === panelId ? 'up' : '')}
                  />
                </button>
              ) : (
                <a
                  key={href}
                  href={href}
                  onPointerEnter={() => enter(null)}
                  onFocus={() => enter(null)}
                >
                  {label}
                </a>
              ),
            )}
          </div>
        </div>
        <div className="hinge" />
        <div className="nav-actions">
          <Button small plain>
            Contact sales
          </Button>
          <Button small href="https://api.together.ai/">
            Sign in
          </Button>
          <button
            ref={menuToggle}
            className="hamburger"
            aria-label="Menu"
            aria-expanded={!!mobile}
            aria-controls="mobile-menu"
            onClick={() => {
              setOpen(null)
              setMobile(!mobile)
            }}
          >
            {mobile ? '✕' : '☰'}
          </button>
        </div>
        <div
          id="desktop-menu"
          className="menu-position"
          data-panel={open}
          data-lenis-prevent=""
          onPointerEnter={() => clearTimeout(timer.current)}
        >
          <div className="astgd-menu">{desktopPanel}</div>
        </div>
        <div id="mobile-menu" className="mobile-menu">
          <div className="astgd-menu">{mobilePanel}</div>
        </div>
      </nav>
      <main>
        <section className="hero">
          <div className="hero-top">
            <div className="hero-copy">
              <h1>
                Build what's next
                <br />
                <span>on the AI Native Cloud</span>
              </h1>
              <p>Full-stack AI platform, powered by cutting-edge research.</p>
              <div className="buttons">
                <Button href="https://api.together.ai/">Start building</Button>
                <Button secondary>Contact sales</Button>
              </div>
            </div>
            <picture className="hero-art">
              <source media="(max-width: 767px)" srcSet={assets[1]} />
              <img
                src={assets[0]}
                alt="Abstract blue, purple and orange shapes: optimized training, production inference and cutting-edge research"
              />
            </picture>
          </div>
          <div className="trusted">
            <span>Trusted by</span>
            <div className="marquee">
              {[0, 1, 2].map((n) => (
                <div className="logo-list" key={n} aria-hidden={n > 0}>
                  {assets.slice(2).map((a, i) => (
                    <img
                      key={a}
                      src={a}
                      alt={
                        n === 0
                          ? [
                              'WordPress',
                              'Cognition',
                              'Cursor',
                              'Ollama',
                              'Decagon',
                              'Zoom',
                              'Datadog',
                              'Higgsfield',
                              'Greptile',
                              'Wonderful',
                              'Adaption',
                              'ElevenLabs',
                              'Y Combinator',
                              'SK Telecom',
                              'Mozilla',
                              'Nous',
                              'Salesforce',
                              'DeepMind',
                              'Quora',
                            ][i]
                          : ''
                      }
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
