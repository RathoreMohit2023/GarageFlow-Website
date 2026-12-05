import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Phone, User } from 'lucide-react';
import { contact } from '../data/contact';

const items = [
  {
    icon: User,
    label: 'Name',
    value: contact.name,
  },
  {
    icon: Mail,
    label: 'Email',
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: contact.phoneDisplay,
    href: `tel:${contact.phone}`,
  },
];

export default function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section contact" id="contact">
      <div className="container contact-layout">
        <div>
          <p className="section-label">Contact</p>
          <h2 className="section-title">Let&apos;s talk GarageFlow</h2>
          <p className="section-lead">
            Questions about the product, demos, or deployment? Reach out directly —
            happy to help workshops get set up.
          </p>
        </div>

        <motion.div
          className="contact-card"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
        >
          {items.map((item) => {
            const Icon = item.icon;
            const ValueTag = item.href ? 'a' : 'span';
            return (
              <div key={item.label} className="contact-row">
                <span className="contact-icon">
                  <Icon size={18} />
                </span>
                <div>
                  <small>{item.label}</small>
                  <ValueTag href={item.href}>{item.value}</ValueTag>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
