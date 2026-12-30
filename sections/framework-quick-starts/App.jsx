const frameworks = [
  { name: 'Next.js', image: 'https://assets.21st.dev/42nd/studio/f25b266f5c7b976d2b5fd4f9119fe80fce4e7ae6d279f911355582879b25546e/assets/next.svg', href: 'https://www.storyblok.com/docs/quickstarts/nextjs' },
  { name: 'Astro', image: 'https://assets.21st.dev/42nd/studio/f25b266f5c7b976d2b5fd4f9119fe80fce4e7ae6d279f911355582879b25546e/assets/astro.svg', href: 'https://www.storyblok.com/docs/quickstarts/astro' },
  { name: 'Nuxt', image: 'https://assets.21st.dev/42nd/studio/f25b266f5c7b976d2b5fd4f9119fe80fce4e7ae6d279f911355582879b25546e/assets/nuxt.svg', href: 'https://www.storyblok.com/docs/quickstarts/nuxt' },
  { name: 'React', image: 'https://assets.21st.dev/42nd/studio/f25b266f5c7b976d2b5fd4f9119fe80fce4e7ae6d279f911355582879b25546e/assets/react.svg', href: 'https://www.storyblok.com/docs/quickstarts/react' },
  { name: 'Vue', image: 'https://assets.21st.dev/42nd/studio/f25b266f5c7b976d2b5fd4f9119fe80fce4e7ae6d279f911355582879b25546e/assets/vue.svg', href: 'https://www.storyblok.com/docs/quickstarts/vue' },
  { name: 'Symfony', image: 'https://assets.21st.dev/42nd/studio/f25b266f5c7b976d2b5fd4f9119fe80fce4e7ae6d279f911355582879b25546e/assets/symfony-logo.svg', href: 'https://www.storyblok.com/docs/quickstarts/symfony' },
  { name: 'Angular', image: 'https://assets.21st.dev/42nd/studio/f25b266f5c7b976d2b5fd4f9119fe80fce4e7ae6d279f911355582879b25546e/assets/angular-logo.svg', href: 'https://www.storyblok.com/docs/quickstarts/angular' },
];

export default function App() {
  return <main className="framework-section" aria-labelledby="framework-heading">
    <div className="heading-container">
      <h2 id="framework-heading">Build a project in your framework in 5 minutes</h2>
      <p>API-first, component-based, dev-approved. Select your framework and jump right in!</p>
    </div>
    <div className="logo-container">
      <div className="grid-scroll">
        <div className="framework-grid">
          {frameworks.map(framework => <div className="framework-item" key={framework.name}>
            <a href={framework.href}>
              <div className="framework-logo"><img src={framework.image} alt="" /></div>
              <p>{framework.name}</p>
            </a>
            <span className="cross" aria-hidden="true" /><span className="cross" aria-hidden="true" />
          </div>)}
        </div>
      </div>
    </div>
  </main>;
}
