import React, { useEffect, useState } from 'react'
import categories from './catalog.json'

// The static homepage links to product details on the main ASTGD site.
const site = 'https://www.astgd.com'

function Icon({ name, size = 18, strokeWidth = 2 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round">
      <use href={`/sections/products/icons.svg#${name}`} />
    </svg>
  )
}

function ProductCard({ product }) {
  return (
    <a className="ap-card" href={site + product.path}>
      <div className="ap-meta">
        <span className="ap-icon" data-tone={product.tone}>
          <Icon name={product.icon} size={26} strokeWidth={1.8} />
        </span>
        <span className="ap-platform">{product.platform}</span>
      </div>
      <h3>{product.name}</h3>
      <p lang={product.lang}>{product.tagline}</p>
      <div className="ap-price">
        <span>{product.price}</span>
        <Icon name="arrow-up-right" size={21} />
      </div>
    </a>
  )
}

function ProductPicker() {
  const [selected, setSelected] = useState(categories[0].slug)
  const active = categories.find(group => group.slug === selected)

  return (
    <div className="ap-picker">
      <div className="ap-mobile">
        <Icon name={active.icon} size={20} />
        <select aria-label="Product category" aria-controls="product-results"
          value={selected} onChange={event => setSelected(event.target.value)}>
          {categories.map(({ slug, label, items }) => (
            <option key={slug} value={slug}>{label} ({items.length})</option>
          ))}
        </select>
        <Icon name="chevron-down" size={20} />
      </div>
      <div className="ap-tabs" role="group" aria-label="Product category">
        {categories.map(({ slug, label, icon, items }) => (
          <button key={slug} type="button" aria-pressed={slug === selected}
            aria-controls="product-results" onClick={() => setSelected(slug)}>
            <Icon name={icon} />
            {label}
            <span>{items.length}</span>
          </button>
        ))}
      </div>
      <div id="product-results">
        <p role="status" className="sr-only">{active.label}, {active.items.length} products</p>
        <div key={selected} className="ap-grid" data-count={active.items.length}>
          {active.items.map(product => <ProductCard key={product.path} product={product} />)}
        </div>
      </div>
    </div>
  )
}

export default function Products() {
  // The layout handles anchor navigation before this section mounts.
  useEffect(() => {
    if (['#products', '#case-studies'].includes(location.hash) && window.scrollY === 0) {
      document.getElementById('products')?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  return (
    <section id="products" aria-labelledby="products-title">
      <div className="ap-container">
        <div>
          <p className="ap-kicker">Our products</p>
          <h2 id="products-title">Tools your team will actually love</h2>
          <p className="ap-intro">Purpose-built software to implement future solution for your Business.</p>
        </div>
        <ProductPicker />
        <a className="ap-all" href={site + '/products'}>
          View all products <Icon name="arrow-right" />
        </a>
      </div>
    </section>
  )
}
