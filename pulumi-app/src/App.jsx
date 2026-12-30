import HeaderNavigation from "./sections/header-navigation/App.jsx"
import "./sections/header-navigation/style.css"
import Hero from "./sections/hero/App.jsx"
import "./sections/hero/style.css"
import TrustedCompanyLogos from "./sections/trusted-company-logos/App.jsx"
import "./sections/trusted-company-logos/style.css"
import TheInfrastructurePlatform from "./sections/the-infrastructure-platform/App.jsx"
import "./sections/the-infrastructure-platform/style.css"
import SnowflakeTestimonial from "./sections/snowflake-testimonial/App.jsx"
import "./sections/snowflake-testimonial/style.css"
import DonTJustWriteIacCompose from "./sections/don-t-just-write-iac-compose/App.jsx"
import "./sections/don-t-just-write-iac-compose/style.css"
import CustomerStories from "./sections/customer-stories/App.jsx"
import "./sections/customer-stories/style.css"
import NewsAndWorkshops from "./sections/news-and-workshops/App.jsx"
import "./sections/news-and-workshops/style.css"
import OpenSourceCommunity from "./sections/open-source-community/App.jsx"
import "./sections/open-source-community/style.css"
import ClosingCallToAction from "./sections/closing-call-to-action/App.jsx"
import "./sections/closing-call-to-action/style.css"
import Footer from "./sections/footer/App.jsx"
import "./sections/footer/style.css"

export default () => (
  <div style={{ margin: 0, padding: 0 }}>
    <div className="header-navigation-root" style={{ isolation: "isolate" }}><HeaderNavigation /></div>
    <div className="hero-root" style={{ isolation: "isolate" }}><Hero /></div>
    <div className="trusted-company-logos-root" style={{ isolation: "isolate" }}><TrustedCompanyLogos /></div>
    <div className="the-infrastructure-platform-root" style={{ isolation: "isolate" }}><TheInfrastructurePlatform /></div>
    <div className="snowflake-testimonial-root" style={{ isolation: "isolate" }}><SnowflakeTestimonial /></div>
    <div className="don-t-just-write-iac-compose-root" style={{ isolation: "isolate" }}><DonTJustWriteIacCompose /></div>
    <div className="customer-stories-root" style={{ isolation: "isolate" }}><CustomerStories /></div>
    <div className="news-and-workshops-root" style={{ isolation: "isolate" }}><NewsAndWorkshops /></div>
    <div className="open-source-community-root" style={{ isolation: "isolate" }}><OpenSourceCommunity /></div>
    <div className="closing-call-to-action-root" style={{ isolation: "isolate" }}><ClosingCallToAction /></div>
    <div className="footer-root" style={{ isolation: "isolate" }}><Footer /></div>
  </div>
)
