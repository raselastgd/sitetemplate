const testimonial = {
  quote: '"Pulumi helped our team to ship a new product faster. We needed one tool to set up and manage multi-cloud, multi-region Kubernetes clusters that infrastructure and applications teams could use collaboratively."',
  name: 'Justin Fitzhugh',
  title: 'VP of Cloud Platform Engineering',
};

export default function App() {
  return (
    <main className="section-frame">
      <section id="testimonial" aria-label="Snowflake customer testimonial">
        <div className="testimonial-content">
          <div className="quote-column">
            <blockquote>{testimonial.quote}</blockquote>
          </div>
          <div className="attribution">
            <img className="customer-logo" src="https://assets.21st.dev/42nd/studio/86ca288b4d736da3dc62cf4de86348fd7b6a6b413265c18a2803af204707ca88/snowflake.svg" alt="Snowflake logo" width="180" height="44" />
            <p className="customer-name">{testimonial.name}</p>
            <p className="customer-title">{testimonial.title}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
