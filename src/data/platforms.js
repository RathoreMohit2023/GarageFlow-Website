/**
 * Drop URLs / files here when ready:
 * - android.url  → Play Store or APK link
 * - browser.url  → hosted web app link
 * - linux.file   → path under /downloads (e.g. '/downloads/garageflow.deb')
 */
export const platforms = [
  {
    id: 'android',
    name: 'Android',
    category: 'Mobile',
    description: 'Run GarageFlow on the shop floor with native mobile workflows.',
    status: 'ready',
    url: 'https://appetize.io/app/b_mxuf4ja4mpg7voz5g4rm22sxxe',
    cta: 'Get on Android',
  },
  {
    id: 'ios',
    name: 'iOS',
    category: 'Mobile',
    description: 'iPhone and iPad app for workshop teams on the go.',
    status: 'coming-soon',
    url: null,
    cta: 'Coming Soon',
  },
  {
    id: 'windows',
    name: 'Windows',
    category: 'Desktop',
    description: 'Full workshop management for Windows desktops and counters.',
    status: 'coming-soon',
    url: null,
    cta: 'Coming Soon',
  },
  {
    id: 'macos',
    name: 'macOS',
    category: 'Desktop',
    description: 'Native desktop experience for Mac-based workshops.',
    status: 'coming-soon',
    url: null,
    cta: 'Coming Soon',
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'Desktop',
    description: 'Install with a .deb package for Debian/Ubuntu systems.',
    status: 'ready',
    file: '/downloads/GarageFlow-1.0.0.deb',
    cta: 'Download .deb',
  },
  {
    id: 'browser',
    name: 'Browser',
    category: 'Web',
    description: 'Use GarageFlow from any modern browser — no install required.',
    status: 'ready',
    url: 'https://garageflow-desktop.netlify.app/',
    cta: 'Open in Browser',
  },
];

export function resolvePlatformStatus(platform) {
  if (platform.status === 'coming-soon') return 'coming-soon';
  if (platform.url || platform.file) return 'ready';
  return 'pending';
}
