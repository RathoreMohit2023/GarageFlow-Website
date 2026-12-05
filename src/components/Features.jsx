import { motion, useReducedMotion } from 'framer-motion';
import { features } from '../data/features';

export default function Features() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section features" id="features">
      <div className="container">
        <p className="section-label">Capabilities</p>
        <h2 className="section-title">Everything your garage needs to flow</h2>
        <p className="section-lead">
          GarageFlow covers the full workshop loop — from walk-in jobs and parts approvals
          to payments, reports, and team permissions.
        </p>

        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.id}
                className="feature-card"
                style={{ '--feature-accent': feature.accent }}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <span className="feature-icon">
                  <Icon size={22} />
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
