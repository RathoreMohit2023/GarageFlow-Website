import { motion, useReducedMotion } from 'framer-motion';
import {
  AppWindow,
  Apple,
  Globe,
  Monitor,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { platforms, resolvePlatformStatus } from '../data/platforms';

const ICONS = {
  android: Smartphone,
  ios: Apple,
  windows: Monitor,
  macos: AppWindow,
  linux: Terminal,
  browser: Globe,
};

function StatusBadge({ status }) {
  if (status === 'coming-soon') return <span className="badge badge-soon">Coming Soon</span>;
  if (status === 'ready') return <span className="badge badge-ready">Available</span>;
  return <span className="badge badge-pending">Link Soon</span>;
}

function PlatformAction({ platform, status }) {
  if (status === 'coming-soon') {
    return (
      <span className="btn btn-ghost is-disabled platform-cta">Coming Soon</span>
    );
  }

  if (status === 'ready' && platform.url) {
    return (
      <a
        className="btn btn-teal platform-cta"
        href={platform.url}
        target="_blank"
        rel="noreferrer"
      >
        {platform.cta}
      </a>
    );
  }

  if (status === 'ready' && platform.file) {
    const fileName = platform.file.split('/').pop() || 'GarageFlow.deb';
    return (
      <a
        className="btn btn-teal platform-cta"
        href={platform.file}
        download={fileName}
      >
        {platform.cta}
      </a>
    );
  }

  return (
    <span className="btn btn-ghost is-disabled platform-cta" title="URL / file coming soon">
      {platform.cta}
    </span>
  );
}

export default function Platforms() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section platforms" id="platforms">
      <div className="container">
        <p className="section-label">Multi-platform</p>
        <h2 className="section-title">One system. Every device.</h2>
        <p className="section-lead">
          GarageFlow is built for the bay, the counter, and the cloud — on Android, iOS,
          Windows, macOS, Linux, and the browser.
        </p>

        <div className="platforms-grid" id="download">
          {platforms.map((platform, index) => {
            const Icon = ICONS[platform.id] || Globe;
            const status = resolvePlatformStatus(platform);

            return (
              <motion.article
                key={platform.id}
                className="platform-card"
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
              >
                <div className="platform-top">
                  <span className="platform-icon">
                    <Icon size={22} />
                  </span>
                  <StatusBadge status={status} />
                </div>
                <p className="platform-category">{platform.category}</p>
                <h3>{platform.name}</h3>
                <p>{platform.description}</p>
                <PlatformAction platform={platform} status={status} />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
