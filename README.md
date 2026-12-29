# LumenFlow Official Website

Official website for [LumenFlow](https://github.com/HuanMeng-official/LumenFlow), deployed to [https://huanmeng-official.github.io/](https://huanmeng-official.github.io/) via GitHub Pages.

## Stack

- React 19 + TypeScript + Vite 8
- Tailwind CSS v4
- Framer Motion + Lucide Icons
- Oxlint

## Development

```bash
npm install
npm run dev
```

## Verification & Build

```bash
npm run lint
npm run build
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs lint + production build and publishes `./dist` to GitHub Pages. Make sure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.
