import logo from '../assets/Garage-logo.png';
import { contact } from '../data/contact';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="nav-logo">
            <img src={logo} alt="" />
          </span>
          <div>
            <strong>GarageFlow</strong>
            <p>Workshop management made simple.</p>
          </div>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <a href="#features">Features</a>
          <a href="#platforms">Platforms</a>
          <a href="#download">Download</a>
          <a href="#contact">Contact</a>
        </nav>

        <p className="footer-copy">{contact.copyright}</p>
      </div>
    </footer>
  );
}
