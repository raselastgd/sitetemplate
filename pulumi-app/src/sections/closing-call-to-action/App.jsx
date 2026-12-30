export function ClosingCallToAction() {
  return (
    <section className="closing-cta" aria-labelledby="closing-title">
      <div className="cta-container">
        <h2 id="closing-title">The infrastructure as code platform for any cloud.</h2>
        <div className="cta-actions">
          <a className="cta-button cta-contact" href="https://www.pulumi.com/contact/">Contact us</a>
          <a className="cta-button cta-start" href="https://app.pulumi.com/signup">Get started</a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return <main><ClosingCallToAction /></main>;
}
