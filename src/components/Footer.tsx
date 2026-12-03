import { Link, useLocation } from 'react-router-dom'
import Button from './Button'
import Glass from './Glass'

export default function Footer() {
  const { pathname } = useLocation()
  return (
    <footer className="footer">
      {pathname !== '/contact' && (
        <div className="wrap" style={{ paddingTop: 'clamp(40px,6vw,90px)' }}>
          <Glass spot={false} className="cta-band">
            <div>
              <h2 className="metal">Have a problem worth solving?</h2>
              <p className="lede" style={{ marginTop: 18 }}>Tell us what you are trying to build or fix. We will reply with questions, not a sales pitch.</p>
            </div>
            <div className="row">
              <Button to="/contact">Start a project</Button>
              <Button to="/contact" variant="ghost">Business inquiries</Button>
            </div>
          </Glass>
        </div>
      )}
      <div className="wrap footer__top">
        <div className="footer__brand">
          <Link to="/" className="brand" aria-label="Inventral Tech, home"><img src="/inventral-logo-1200.png" className="footer__logo" alt="" width={220} height={147} /></Link>
        </div>
        <nav className="footer__col" aria-label="Company">
          <h4>Company</h4>
          <Link to="/about">About</Link><Link to="/team">Team</Link><Link to="/research">Research &amp; Innovation</Link><Link to="/contact">Contact</Link>
        </nav>
        <nav className="footer__col" aria-label="Work">
          <h4>Work</h4>
          <Link to="/solutions">Solutions</Link><Link to="/products">Products</Link><Link to="/projects">Projects</Link>
        </nav>
        <nav className="footer__col" aria-label="Products">
          <h4>Products</h4>
          <Link to="/smart-rentals">Smart Rentals</Link><Link to="/akan">AKAN</Link>
        </nav>
        <nav className="footer__col" aria-label="Social media">
          <h4>Follow us</h4>
          <a href="https://www.tiktok.com/@inventraltech" target="_blank" rel="noopener noreferrer">TikTok</a>
          <a href="https://www.linkedin.com/company/inventraltech/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://www.facebook.com/inventraltech" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://wa.me/254754787040" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        </nav>
      </div>
      <p className="footer__big" aria-hidden>INVENTRAL</p>
      <div className="wrap footer__base">
        <span>© {new Date().getFullYear()} Inventral Tech</span>
        <span>Founded and led by Iarn Etyang</span>
      </div>
    </footer>
  )
}
