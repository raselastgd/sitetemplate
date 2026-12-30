import products from './products.json';

function Arrow() {
  return <svg viewBox="0 0 256 256" aria-hidden="true"><path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"/></svg>;
}
function Copy({product}) {
  return <div className="copy"><h3>{product.title}</h3><div>{product.description}</div></div>;
}
function ProductLink({product}) {
  return <div className="link-wrap"><a href={product.href}>{product.link}{' '}<Arrow/></a></div>;
}
function ProductCard({product, featured}) {
  const graphic = <div className="graphic"><img src={product.image} alt={product.alt} width={product.width} height={product.height}/></div>;
  return <article className={'card ' + (featured ? 'featured' : 'compact')}>
    {featured ? <><Copy product={product}/>{graphic}<ProductLink product={product}/></> : <>{graphic}<div className="card-content"><Copy product={product}/><ProductLink product={product}/></div></>}
  </article>;
}
export default function App() {
  return <main className="section-frame"><section id="products" aria-label="Pulumi products">
    <div className="featured-grid">{products.slice(0,2).map(product=><ProductCard key={product.title} product={product} featured/>)}</div>
    <div className="compact-grid">{products.slice(2).map(product=><ProductCard key={product.title} product={product}/>)}</div>
  </section></main>;
}
