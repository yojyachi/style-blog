import { Link } from 'react-router-dom'
import { FiInstagram, FiSend, FiMail } from 'react-icons/fi'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="eyebrow">AUREL</p>
          <h3>Quiet luxury for the midnight city.</h3>
          <p className="footer-copy">
            A fictional streetwear journal for readers who value texture, attitude, and contemporary craft.
          </p>
        </div>

        <div>
          <h4>Navigate</h4>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h4>Stay close</h4>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FiInstagram />
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer">
              <FiSend />
            </a>
            <a href="mailto:studio@aurelbrand.com">
              <FiMail />
            </a>
          </div>
          <div className="newsletter-box">
            <input type="email" placeholder="Email address" />
            <button type="button">Join</button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
