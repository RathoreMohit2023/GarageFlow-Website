import { lazy, Suspense } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import logo from '../assets/Garage-logo.png';

const Hero3D = lazy(() => import('./Hero3D'));

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero" id="top">
      <div className="hero-stage">
        {reduceMotion ? (
          <div className="hero3d hero3d-static" />
        ) : (
          <Suspense fallback={<div className="hero3d hero3d-static" />}>
            <Hero3D />
          </Suspense>
        )}
      </div>

      <div className="container hero-content">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-brand-mark">
            <span className="hero-logo-ring">
              <span className="hero-logo-inner">
                <img src={logo} alt="GarageFlow logo" />
              </span>
            </span>
            <div>
              <p className="hero-kicker">
                <Sparkles size={14} /> Multi-platform workshop OS
              </p>
              <h1 className="hero-brand">GarageFlow</h1>
            </div>
          </div>

          <h2 className="hero-headline">Workshop management made simple</h2>
          <p className="hero-sub">
            Run repair orders, parts, payments, and your team from one modern system —
            available on mobile, desktop, and browser.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#features">
              Explore Features <ArrowRight size={17} />
            </a>
            <a className="btn btn-ghost" href="#download">
              Get the App
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
