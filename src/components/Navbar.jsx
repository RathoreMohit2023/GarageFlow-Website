import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/Garage-logo.png';
import { platforms, resolvePlatformStatus } from '../data/platforms';

const links = [
  { href: '#features', label: 'Features' },
  { href: '#platforms', label: 'Platforms' },
  { href: '#download', label: 'Download' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const browser = platforms.find((p) => p.id === 'browser');
  const browserReady = browser && resolvePlatformStatus(browser) === 'ready';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="nav-brand" onClick={() => setOpen(false)}>
          <span className="nav-logo">
            <img src={logo} alt="" />
          </span>
          <span>
            <strong>GarageFlow</strong>
            <small>Workshop Management</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        {browserReady ? (
          <a className="btn btn-primary nav-cta" href={browser.url} target="_blank" rel="noreferrer">
            Open in Browser
          </a>
        ) : (
          <span className="btn btn-ghost nav-cta is-disabled" title="Browser link coming soon">
            Open in Browser
          </span>
        )}

        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open ? (
        <div className="nav-mobile">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          {browserReady ? (
            <a className="btn btn-primary" href={browser.url} target="_blank" rel="noreferrer">
              Open in Browser
            </a>
          ) : (
            <span className="btn btn-ghost is-disabled">Open in Browser — soon</span>
          )}
        </div>
      ) : null}
    </header>
  );
}
