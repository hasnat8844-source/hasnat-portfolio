import { ArrowUpRight, MoveUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import SocialLinks from './SocialLinks.jsx'

const currentYear = new Date().getFullYear()

const footerLinks = [
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          <div className="footer-intro">
            <Link className="brand" to="/" aria-label="Hasnat home">
              <span className="brand-mark">MH</span>
              <span className="brand-name">Hasnat<span className="brand-period">.</span></span>
            </Link>
            <p>Building intelligent experiences with AI, computer vision, and thoughtful software.</p>
            <SocialLinks className="footer-socials" />
          </div>
          <div className="footer-nav-wrap">
            <h2 className="footer-heading">Explore</h2>
            <div className="footer-nav">
              {footerLinks.map(({ label, to }) => (
                <Link key={to} to={to}>{label}<ArrowUpRight size={13} aria-hidden="true" /></Link>
              ))}
            </div>
          </div>
          <div className="footer-note">
            <span className="eyebrow"><span className="eyebrow-mark" /> AI &amp; COMPUTER VISION</span>
            <p>Have an idea where AI can make a difference?</p>
            <Link className="footer-contact-link" to="/contact">Let&apos;s make it real <ArrowUpRight size={15} /></Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {currentYear} Muhammad Hasnat. All rights reserved.</span>
          <span className="footer-built">Designed with curiosity <span aria-hidden="true">✦</span></span>
          <a className="back-to-top" href="#top" onClick={(event) => {
            event.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}>
            Back to top <MoveUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
