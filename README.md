# Portfolio Website

A modern portfolio website built with Vue 3 and Quasar Framework.

## Tech Stack

- **Vue 3** - Progressive JavaScript Framework
- **Quasar** - Vue-powered Framework for SPAs, SSR, PWA, Mobile Apps
- **Vite** - Next Generation Frontend Tooling
- **CSS/SCSS** - Styling with Quasar's CSS framework

## Features

- Responsive design with mobile-first approach
- Smooth animations and transitions
- Dark/light mode ready
- Navigation with Vue Router
- Contact form with validation
- Project showcase with tech stack badges

## Pages

- **Home** - Hero section with introduction and social links
- **About** - Personal information, skills, and experience
- **Projects** - Project showcase with GitHub links
- **Contact** - Contact form and contact information

## Install the dependencies

```bash
pnpm install
# or: yarn/npm/bun install
```

### Start the app in development mode (HMR, error reporting, etc.)

```bash
quasar dev
```

### Format & Lint the files

```bash
pnpm run lint
# or: yarn/npm/bun run lint
```

...or just check formatting & linting:

```bash
pnpm run lint:check
# or: yarn/npm/bun run lint:check
```

### Build the app for production

```bash
quasar build
```

## Project Structure

```
src/
├── assets/           # Static assets (images, fonts, SVGs)
├── components/       # Reusable Vue components
│   ├── PortfolioLayout.vue  # Main layout with navigation
│   └── EssentialLink.vue    # Link component
├── css/              # Global styles
│   ├── app.scss      # Main stylesheet
│   └── quasar.variables.scss  # Custom theme variables
├── pages/            # Page components (one file = one route)
│   ├── Home.vue      # Landing page
│   ├── About.vue     # About page
│   ├── Projects.vue  # Projects showcase
│   ├── Contact.vue   # Contact page
│   └── not-found.vue # 404 page
├── router/           # Vue Router configuration
└── boot/             # Quasar boot files
```

## Customize the configuration

See [Configuring quasar.config.js](https://v2.quasar.dev/quasar-cli-vite/quasar-config-file).

## License

MIT
