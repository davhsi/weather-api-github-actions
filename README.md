# WeatherAppActionsDemo

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.7.

## Development server

To start a local development server, run:

```bash
npm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

Create a local `.env` file before starting the app:

```bash
WEATHER_API_URL=
```

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
npm run build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
npm test -- --watch=false
```

## GitHub Pages deployment

The workflow in `.github/workflows/deploy-pages.yml` runs on pushes to `master` or `main`.

It performs:

- dependency install with `npm ci`
- frontend tests
- Angular production build
- deployment of `dist/weather-app-actions-demo/browser` to GitHub Pages

Add this repository secret before running the workflow:

```bash
WEATHER_API_URL
```

The workflow injects that value into `public/app-config.json` during the build.

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
# weather-api-github-actions
