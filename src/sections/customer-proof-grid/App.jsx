'use client'

import React from 'react'
import framerLogo from './assets/framer.svg'
import jornVanDijkPhoto from './assets/jorn-van-dijk.jpg'
import vercelLogo from './assets/vercel.svg'
import guillermoRauchPhoto from './assets/guillermo-rauch.jpeg'
import clerkLogo from './assets/clerk.svg'
import nickParsonsPhoto from './assets/nick-parsons.jpeg'
import calLogo from './assets/cal.svg'
import peerRichelsenPhoto from './assets/peer-richelsen.jpeg'
import twilioLogo from './assets/twilio.svg'
import bufferLogo from './assets/buffer.svg'
import polymarketLogo from './assets/polymarket.svg'
import toniesLogo from './assets/tonies.svg'
import superhumanLogo from './assets/superhuman.svg'
import supabaseLogo from './assets/supabase.svg'
import jobberLogo from './assets/jobber.svg'
import superlistLogo from './assets/superlist.svg'

const customers = {
  framer: {
    name: 'Framer',
    logo: framerLogo,
    portrait: jornVanDijkPhoto,
    person: 'Jorn van Dijk',
    title: 'CEO, Framer',
    accent: '#025dc7',
    partner: 'dub.co/customers/framer',
    link: 'framer.link',
    quote: (
      <>
        Dub is simply put the <strong>best way to track links and measure attribution</strong>. It's
        easy, clean, and just works – while all the alternatives look bloated, complicated, and
        dated.
      </>
    ),
  },
  vercel: {
    name: 'Vercel',
    logo: vercelLogo,
    portrait: guillermoRauchPhoto,
    person: 'Guillermo Rauch',
    title: 'CEO, Vercel',
    accent: '#000',
    partner: 'partners.dub.co/v0',
    link: 'vercel.fyi',
    quote: (
      <>
        Stripe for payments, Vercel for deployments, <strong>Dub for links</strong>. As the cloud
        evolves, we abstract out common needs into reusable, high-performance infrastructure.
        Excited about Dub filling this foundational missing piece of the puzzle.
      </>
    ),
  },
  clerk: {
    name: 'Clerk',
    logo: clerkLogo,
    portrait: nickParsonsPhoto,
    person: 'Nick Parsons',
    title: 'Director of Marketing, Clerk',
    accent: '#00AEEF',
    link: 'go.clerk.com',
    quote: (
      <>
        <strong>Dub has been a breath of fresh air</strong> in the link management space – with
        everything we needed and no unnecessary feature bloat.
      </>
    ),
  },
  cal: {
    name: 'Cal.com',
    logo: calLogo,
    portrait: peerRichelsenPhoto,
    person: 'Peer Richelsen',
    title: 'Co-founder, Cal.com',
    accent: '#000',
    partner: 'cal.com/affiliate-program',
    link: 'go.cal.com',
    quote: (
      <>
        We've been active users of Dub since day one! Not only is the product immensely useful,{' '}
        <strong>it's also built with an obsessive focus on UX</strong> – something that a lot of the
        incumbents in the space lack.
      </>
    ),
  },
}
function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 7h10v10M7 17 17 7" />
    </svg>
  )
}
function ProductIcon({ partner }) {
  return (
    <span className={'product-icon ' + (partner ? 'partners' : 'links')}>
      <svg viewBox={partner ? '0 0 32 32' : '0 0 11 10'} aria-hidden="true">
        {partner ? (
          <g fill="currentColor">
            <circle cx="27" cy="16" r="5" />
            <circle cx="5" cy="16" r="5" />
            <circle cx="16" cy="27" r="5" />
            <circle cx="16" cy="5" r="5" />
          </g>
        ) : (
          <path
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="3.333"
            d="M5.5 5.667v-4M5.5 5.667l-3.333 2M5.5 5.667l3.333 2"
          />
        )}
      </svg>
    </span>
  )
}
function ProductLink({ url, partner }) {
  return (
    <a
      className="product-link"
      href={'https://' + url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={(partner ? 'Dub Partners: ' : 'Dub Links: ') + url}
    >
      <ProductIcon partner={partner} />
      <span className="link-label">
        <span className="label-default">Dub {partner ? 'Partners' : 'Links'}</span>
        <span className="label-url">
          <span>{url}</span>
          <Arrow />
        </span>
      </span>
    </a>
  )
}
function Testimonial({ id }) {
  const c = customers[id]
  return (
    <article className={'testimonial ' + id} style={{ '--accent': c.accent }}>
      <div className="gradient" />
      <div className="testimonial-content">
        <div className="brand">
          <img loading="lazy" src={c.logo} alt={c.name} />
        </div>
        <p>{c.quote}</p>
        <div className="card-bottom">
          <div className="products" style={{ minWidth: c.partner ? 128 : 112 }}>
            {c.partner && <ProductLink url={c.partner} partner />}
            <ProductLink url={c.link} />
          </div>
          <div className="person">
            <div>
              <div className="person-name">{c.person}</div>
              <div className="person-title">{c.title}</div>
            </div>
            <img loading="lazy" src={c.portrait} alt={c.person} />
          </div>
        </div>
      </div>
    </article>
  )
}
function LogoCard({ name, src, url, small }) {
  return (
    <div className="logo-card">
      <img loading="lazy" className={small ? 'small' : ''} src={src} alt={name} />
      <a className="logo-link" href={'https://' + url} target="_blank" rel="noopener noreferrer">
        {url}
        <span>
          <Arrow />
        </span>
      </a>
    </div>
  )
}
export default function App() {
  return (
    <section id="customer-proof" className="customer-proof" aria-label="Customer proof grid">
      <div className="proof-grid">
        <LogoCard name="twilio" src={twilioLogo} url="twil.io" />
        <LogoCard name="buffer" src={bufferLogo} url="buff.ly" />
        <Testimonial id="framer" />
        <Testimonial id="vercel" />
        <LogoCard name="polymarket" src={polymarketLogo} url="poly.market" />
        <LogoCard name="tonies" src={toniesLogo} url="toni.es" />
        <LogoCard name="superhuman" src={superhumanLogo} url="try.sprh.mn" small />
        <LogoCard name="supabase" src={supabaseLogo} url="supabase.link" />
        <Testimonial id="clerk" />
        <Testimonial id="cal" />
        <LogoCard name="jobber" src={jobberLogo} url="jbbr.pro" small />
        <LogoCard name="superlist" src={superlistLogo} url="superli.st" />
      </div>
    </section>
  )
}
