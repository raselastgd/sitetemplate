const assets = {
  languages: 'https://assets.21st.dev/42nd/studio/d9ca8be675f06f43741aa53eac49337ef13db41d4e60c2b339725fa2b6caf8ce/assets/languages-card-image.40d04947938b6e724b2fe7afff326c8fe759a28305a9f21c19ba01c0f513d5d0.svg',
  security: 'https://assets.21st.dev/42nd/studio/d9ca8be675f06f43741aa53eac49337ef13db41d4e60c2b339725fa2b6caf8ce/assets/secure-card-image.a17883bef5b0df6991353f18558eecc8ab9459a6404e08bbe3bac4b23f15303a.svg',
  agents: 'https://assets.21st.dev/42nd/studio/d9ca8be675f06f43741aa53eac49337ef13db41d4e60c2b339725fa2b6caf8ce/assets/ai-card-image.5786c21c54465e4b7a1ecec1a4b84a43ab1521152c2c81b0c55989691ebdc4a5.svg'
};
const cards = [
  {image: assets.languages, alt: 'Programming language logos', title: 'Use your language of choice', text: 'Build infrastructure with modern languages like TypeScript, Python, Go, .NET, and more —\u00a0or config languages like YAML and HCL.'},
  {image: assets.security, alt: 'Security shield illustration', title: 'Keep it secure at every step', text: 'Meet compliance requirements with encrypted secrets, dynamic credentials, policy as code, and full audit trails. Pulumi is SOC 2 Type II certified.'},
  {image: assets.agents, alt: 'AI for infrastructure illustration', title: 'Bring full context to agents', text: 'Use our open-source skills with any coding agent — or use Pulumi Neo — to automate workflows with best practices and full organizational context.'}
];
export default function App() {
  return <main className="section-frame"><section id="platform" aria-labelledby="platform-heading">
    <div className="intro">
      <div className="heading-column"><h2 id="platform-heading">The <strong>infrastructure platform</strong> for humans and agents</h2></div>
      <div className="description-column">
        <div className="description"><p>Coding agents have reset the pace at which we build software. Pulumi brings that same agent-driven velocity to infrastructure.</p><p>Open source and powered by languages agents know well, Pulumi is <strong>infrastructure as software</strong> that gives humans and agents the tools they need to build and scale infrastructure —&nbsp;safely.</p></div>
        <div className="link-row"><a href="https://www.pulumi.com/product/">Explore the platform{' ' }<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"/></svg></a></div>
      </div>
    </div>
    <div className="cards">{cards.map(card=><article key={card.title}><div className="illustration"><img src={card.image} alt={card.alt}/></div><h4>{card.title}</h4><div className="card-description">{card.text}</div></article>)}</div>
  </section></main>;
}
