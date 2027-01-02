import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { runInNewContext } from 'node:vm'
import { build } from 'esbuild'
import React from 'react'
import { renderToString } from 'react-dom/server'

// This site is a static Next export. Reuse the exported layout's React instance
// for the homepage and leave the original layout in place for every other URL.
const chunks = '_next/static/chunks'
const layout = await readFile(chunks + '/0pijf73cn6t2f.js', 'utf8')
const content = await readFile(chunks + '/146zm8ax_pk_f.js', 'utf8')
const page = await readFile('index.html', 'utf8')
if (!page.includes('$RC("B:0","S:0")') || !page.includes('self.__next_f.push([1,') ||
    !page.trimEnd().endsWith('</html>')) {
  throw new Error('Incomplete homepage export. Restore the full index.html before building.')
}
const output = await build({
  entryPoints: {
    hero: 'src/homepage.jsx',
    products: 'sections/products/App.jsx',
    'customer-proof-grid': 'src/sections/customer-proof-grid/main.jsx',
    'last-word': 'src/sections/last-word.jsx',
  },
  bundle: true,
  format: 'cjs',
  external: ['react'],
  outdir: 'homepage',
  publicPath: '/homepage',
  loader: {
    '.woff2': 'file', '.avif': 'file', '.svg': 'file', '.png': 'file',
    '.jpg': 'file', '.jpeg': 'file',
  },
  assetNames: '[name]',
  minify: true,
  write: false,
})
// Share the exact same component between the static export and its client chunk.
function componentBundle(entry, loader) {
  const client = output.outputFiles.find((file) => file.path.endsWith('/' + entry + '.js'))
  const source = `function ${loader}(require, module) {
  ${client.text}
  return module.exports.default
}`
  const Component = runInNewContext(source + '\n' + loader + '(require, {})', {
    require: createRequire(import.meta.url),
  })
  return { source, Component }
}
const { source: component, Component: Header } = componentBundle('hero', 'loadHeader')
const { source: productSource, Component: Products } = componentBundle('products', 'loadProducts')
const { source: proofSource, Component: CustomerProofGrid } = componentBundle(
  'customer-proof-grid', 'loadCustomerProofGrid',
)
const { source: lastWordSource, Component: LastWord } = componentBundle('last-word', 'loadLastWord')
// The menu is owned by the original layout. Render the same trigger labels
// in the static HTML as the layout supplies when React takes over.
const menuSource = layout.match(/let ej=(\[.*?\]),eS=/)?.[1]
if (!menuSource) throw new Error('Missing ASTGD navigation items')
const items = runInNewContext(menuSource)

// React 19 adds resource hints before the root. Keep just the rendered section.
const markup = renderToString(React.createElement(Header, { items })).replace(
  /^(?:<link [^>]*>)+/,
  '',
)

function replaceOnce(text, pattern, replacement) {
  const match = typeof pattern === 'string' ? pattern : pattern.exec(text)?.[0]
  if (
    !match ||
    text.indexOf(match) < 0 ||
    text.indexOf(match) !== text.lastIndexOf(match)
  )
    throw new Error('Expected exactly one export marker: ' + pattern)
  return text.replace(match, () => replacement)
}

let home = replaceOnce(
  layout,
  'e.s(["default",0,function({children:e})',
  `${component}\nconst HomepageHeader=loadHeader(()=>i.default,{});e.s(["default",0,function({children:e})`,
)
// Keep the exported header controller, including its data loaders, category
// selection, animations and mobile accordion. Replace only its outer header.
const originalHeader = layout.match(
  /\(0,t\.jsxs\)\("header",.*?(?=\}let eK=)/,
)?.[0]
const desktopPanel = originalHeader?.match(
  /\(0,t\.jsx\)\(d\.f,\{children:_&&.*?"mega-menu-panel"\)\}\)/,
)?.[0]
const mobilePanel = originalHeader?.match(
  /(\(0,t\.jsx\)\(d\.f,\{children:c&&.*)\]\}\)$/,
)?.[1]
if (!desktopPanel || !mobilePanel) throw new Error('Missing ASTGD menu panels')
home = replaceOnce(
  home,
  originalHeader,
  `(0,t.jsx)(HomepageHeader,{
  items:ej,open:r,setOpen:o,mobile:c,setMobile:m,
  desktopPanel:${desktopPanel},mobilePanel:${mobilePanel}
})`,
)
// These titles would otherwise generate paths missing from this export.
// Both versions of the Solutions menu read the same slug field.
const solutionSlugs = {
  'Omnichannel Support Hub': 'ai-customer-support',
  'Role-Based Access & SSO Gateway': 'rolebased-access-sso-gateway',
  'Ride-Hailing Dispatch Clone': 'ridehailing-dispatch-clone',
  'Multi-Vendor Ecommerce Kit': 'multivendor-ecommerce-kit',
}
for (const [title, slug] of Object.entries(solutionSlugs)) {
  const item = `name:"${title}"`
  home = replaceOnce(home, item, `${item},slug:"${slug}"`)
}
// The original splash screen animates into the old navigation logo.
home = replaceOnce(
  home,
  '[u,p]=(0,i.useState)(()=>"/"===n)',
  '[u,p]=(0,i.useState)(!1)',
)
home = replaceOnce(
  home,
  /\(0,i\.useEffect\)\(\(\)=>\{if\("\/"!==n\)return void p\(!1\);.*?\},\[\]\),/,
  '',
)
// The exported layout schedules a lead popup, chatbot and cookie banner
// together. Skip them here so they never intercept the local preview.
home = replaceOnce(
  home,
  /\(0,i\.useEffect\)\(\(\)=>\{let e=null,t=null,i=\(\)=>f\(!0\),n=window;.*?\},\[\]\),/,
  '',
)
// The custom orbit hero lives outside the exported React header.
const updated = page.includes('id="oh-widget"') ? page : replaceOnce(
  page,
  /<div class="hero-and-trusted-customers-root">[\s\S]*?<\/div>(?=<!--\$\?-->)/,
  markup,
)

// Render the same product catalog in the static HTML and the homepage client.
const withProductMarkup = replaceOnce(
  updated,
  /(?<=<\/agency-bento>)<section\b[\s\S]*?<\/section>(?=<section[^>]*id="what-we-do")/,
  renderToString(React.createElement(Products)),
)
const homepage = replaceOnce(
  withProductMarkup,
  /<div class="customer-proof-grid-root">[\s\S]*?<\/section><\/div>(?:<section id="cta-worth-keeping">[\s\S]*?<\/section>)?/,
  renderToString(React.createElement(CustomerProofGrid)) + renderToString(React.createElement(LastWord)),
)
// Advance one full service card after a reading pause. Reuse the carousel's
// existing arrow animation, pointer pause, reduced motion and loop boundary.
const withCarousel = replaceOnce(
  content,
  'let p=i=>{if(s=requestAnimationFrame(p),!c||h<=0)return;let d=Math.min((i-a)/1e3,.05);a=i,l>=0&&Math.abs(e.scrollLeft-l)>2&&(n.current=e.scrollLeft);let x=n.current;if(o.current||t||(x+=45*d),Math.abs(r.current)>.5){let e=r.current*Math.min(1,6*d);x+=e,r.current-=e}else r.current=0;',
  `let idle=0;
  let p=i=>{
    s=requestAnimationFrame(p);
    if(!c||h<=0) return;
    const dt=Math.min((i-a)/1000,0.05);
    a=i;
    const manual=l>=0&&Math.abs(e.scrollLeft-l)>2;
    if(manual) n.current=e.scrollLeft;
    let x=n.current;
    const paused=manual||o.current||t||r.current||e.matches(':focus-within');
    idle=paused?0:idle+dt;
    if(idle>=5) {
      const step=h/u.length;
      r.current=(Math.round(x/step)+1)*step-x;
      idle=0;
    }
    if(r.current) {
      const advance=Math.abs(r.current)<0.5?r.current:r.current*Math.min(1,9*dt);
      x+=advance;
      r.current-=advance;
    }
    `,
)
const withProducts = replaceOnce(
  withCarousel,
  'let ey=(0,a.default)(()=>e.A(760145),{loadableGenerated:{modules:[58752]}})',
  `${proofSource}\nconst CustomerProofGrid=loadCustomerProofGrid(()=>s,{});
  ${lastWordSource}\nconst LastWord=loadLastWord(()=>s,{});
  ${productSource}\nlet ey=loadProducts(()=>s,{})`,
)

// Match the static homepage order.
const services = 'o.what_we_do?.isEnabled!==!1&&(0,t.jsx)(ew,{onNavigate:n,sectionData:o.what_we_do})'
const projects = 'o.projects?.isEnabled!==!1&&(0,t.jsx)(ey,{sectionData:o.projects})'
const cards = '(0,t.jsx)("agency-bento",{id:"agency-bento-mounted"})'
const orderedContent = replaceOnce(
  withProducts,
  [services, projects].join(','),
  [cards, '(0,t.jsx)(ey,{})', services].join(','),
)
// Keep the closing call to action last inside the streamed homepage, just before the footer.
const faq = 'o.faq?.isEnabled!==!1&&(0,t.jsx)(eZ,{onNavigate:n,category:"General",sectionData:o.faq,initialData:i})'
const withClosingSections = replaceOnce(
  orderedContent, faq, `${faq},(0,t.jsx)(CustomerProofGrid,{}),(0,t.jsx)(LastWord,{})`,
)

// The exported page hydrates in a separate Suspense boundary. Only then can
// local.js safely update the existing ASTGD branding below the hero.
const mount =
  '(0,s.useEffect)(()=>{if(r){try{localStorage.setItem("probey_homepage_sections"'
const homeContent = replaceOnce(
  withClosingSections,
  mount,
  mount.replace(
    'if(r)',
    'window.dispatchEvent(new Event("astgd:homepage-ready"));if(r)',
  ),
)

await mkdir('homepage', { recursive: true })
for (const file of output.outputFiles) {
  if (!file.path.endsWith('.js')) await writeFile(file.path, file.contents)
}
await writeFile(chunks + '/astgd-home-layout.js', home)
await writeFile(chunks + '/astgd-home-content.js', homeContent)
await writeFile('index.html', homepage)
