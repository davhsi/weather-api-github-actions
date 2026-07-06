# Angular Weather Application

Simple Angular weather dashboard that calls a public REST API and displays forecast records in a responsive table. The app is built and deployed automatically to GitHub Pages using GitHub Actions.

## Project Description

The application loads weather forecast data from:

```text
https://sampleapi20260706g3-bvdacte9b0dvhudv.canadacentral-01.azurewebsites.net/Weatherforecast
```

It displays:

- Date
- Temperature (C)
- Temperature (F)
- Summary

The UI includes loading and error states, total forecast count, a refresh button, and row highlighting when `TemperatureC > 30`.

## Angular Version

Angular CLI: `21.2.7`

Angular packages: `21.2.x`

## Installation Steps

Install dependencies:

```bash
npm ci
```

Run locally:

```bash
npm start
```

Open:

```text
http://localhost:4200/
```

Run tests:

```bash
npm test -- --watch=false
```

Build for production:

```bash
npm run build
```

## Deployment

GitHub Actions workflow:

```text
.github/workflows/deploy-pages.yml
```

The workflow runs on every push to `main`, installs dependencies, runs tests, builds the Angular app, and deploys the build output to GitHub Pages.

## Deployment URL

```text
https://davhsi.github.io/weather-api-github-actions/
```

## Repository

```text
https://github.com/davhsi/weather-api-github-actions
```
