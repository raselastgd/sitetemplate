import React from 'react'

const phrase = 'Worth keeping · '.repeat(8)

export default function LastWord() {
  return (
    <section id="cta-worth-keeping">
      <div aria-hidden="true" className="cta69-marquee-wrap">
        <div className="cta69-marquee-track">
          <span className="cta69-marquee-copy">{phrase}</span>
          <span className="cta69-marquee-copy">{phrase}</span>
        </div>
      </div>
      <div className="cta69-inner">
        <span className="cta69-badge"><span className="cta69-badge-dot" />Last word</span>
        <h2 className="cta69-heading">Let's make something worth keeping.</h2>
        <p className="cta69-note">No decks, no detours: one room, your problem, and a studio that ships.</p>
        <a href="#contact" className="cta69-btn">
          <span>Start the conversation</span>
          <span aria-hidden="true">↗</span>
        </a>
        <p className="cta69-footnote">Booking two new partners for the autumn cycle.</p>
      </div>
    </section>
  )
}
