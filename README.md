# William Abreu personal website

A static, prerendered React landing page built with TypeScript, Vike, and Vite.

## Requirements

- Node.js 26.x

## Local development

```sh
npm install
npm run dev
```

## Build and preview

```sh
npm run typecheck
npm run build
npm run preview
```

Vike prerenders the page during the build. The Vercel adapter writes the deployment output to `.vercel/output` and keeps prerendered files under `dist/client` as build artifacts.

## Google Analytics 4

Set `VITE_GA_MEASUREMENT_ID` to the GA4 web stream measurement ID. For local development, add it to a `.env` file. In Vercel, add it as an environment variable for the deployments where analytics should run. The value is embedded at build time and is public; do not store secrets in `VITE_` variables.

When configured, the page records GA4 page views and sends a `linkedin_click` event when a visitor follows the LinkedIn link. If the variable is missing, Google Analytics is not loaded.

## Vercel

Import the Git repository into Vercel and use `npm run build` as the build command. The Vercel adapter creates `.vercel/output`; do not override it with `dist/client` as the output directory. Set the `VITE_GA_MEASUREMENT_ID` environment variable in the Vercel project settings before building production deployments.
