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
  entryPoints: ['src/homepage.jsx'],
  bundle: true,
  format: 'cjs',
  external: ['react'],
  outfile: 'homepage/hero.js',
  publicPath: '/homepage',
  loader: { '.woff2': 'file', '.avif': 'file', '.svg': 'file', '.png': 'file' },
  assetNames: '[name]',
  minify: true,
  write: false,
})
const client = output.outputFiles.find((file) => file.path.endsWith('/hero.js'))
const component = `function loadHeader(require, module) {
  ${client.text}
  return module.exports.default
}`
const Header = runInNewContext(component + '\nloadHeader(require, {})', {
  require: createRequire(import.meta.url),
})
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

// Match the static homepage order. Give the custom cards a stable mount
// point even while the projects component is loading.
const services = 'o.what_we_do?.isEnabled!==!1&&(0,t.jsx)(ew,{onNavigate:n,sectionData:o.what_we_do})'
const projects = 'o.projects?.isEnabled!==!1&&(0,t.jsx)(ey,{sectionData:o.projects})'
const cards = '(0,t.jsx)("agency-bento",{id:"agency-bento-mounted"})'
const orderedContent = replaceOnce(
  content,
  [services, projects].join(','),
  [cards, projects, services].join(','),
)

// The exported page hydrates in a separate Suspense boundary. Only then can
// local.js safely update the existing ASTGD branding below the hero.
const mount =
  '(0,s.useEffect)(()=>{if(r){try{localStorage.setItem("probey_homepage_sections"'
const homeContent = replaceOnce(
  orderedContent,
  mount,
  mount.replace(
    'if(r)',
    'window.dispatchEvent(new Event("astgd:homepage-ready"));if(r)',
  ),
)

await mkdir('homepage', { recursive: true })
for (const file of output.outputFiles) {
  if (file !== client) await writeFile(file.path, file.contents)
}
await writeFile(chunks + '/astgd-home-layout.js', home)
await writeFile(chunks + '/astgd-home-content.js', homeContent)
await writeFile('index.html', updated)
