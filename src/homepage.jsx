import React from 'react'
import HeroAndTrustedCustomers from './sections/hero-and-trusted-customers/App.jsx'
import './sections/hero-and-trusted-customers/style.css'
import './homepage.css'

export default function HomepageHeader(navigation) {
  return (
    <div className="hero-and-trusted-customers-root">
      <HeroAndTrustedCustomers {...navigation} />
    </div>
  )
}
