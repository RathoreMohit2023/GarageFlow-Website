# GarageFlow Website

Marketing site for **GarageFlow** — workshop management made simple.

Built with React + Vite, Framer Motion, and React Three Fiber.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Update download / app links

Edit `src/data/platforms.js`:

| Platform | Field | Example |
|----------|--------|---------|
| Android | `url` | Play Store or APK link |
| Browser | `url` | Hosted web app URL |
| Linux | `file` | `/downloads/garageflow.deb` (place file in `public/downloads/`) |

When a URL or file is set, the UI switches from **Link Soon** to **Available** automatically. iOS / Windows / macOS stay on **Coming Soon** until you change their `status`.

## Contact

Configured in `src/data/contact.js`.
