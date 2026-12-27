import ExternalLink from './ExternalLink.jsx'
import { GITHUB, YOUTUBE } from '../data/links.js'

export default function Footer() {
  return (
    <footer className="bordered">
      <div className="footer">
        <div className="logo logo-sm">
          <span className="logo-500">500</span>
          <span className="logo-lab">LAB</span>
        </div>
        <div className="footer-links">
          <ExternalLink href={YOUTUBE}>YouTube</ExternalLink>
          <ExternalLink href={GITHUB}>GitHub</ExternalLink>
        </div>
        <span className="copyright">© 2026 500 Lab</span>
      </div>
    </footer>
  )
}
