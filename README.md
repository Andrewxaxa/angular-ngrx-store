# AngularSignalStore

A small Angular 20 example project that demonstrates using Angular Signals as a simple application store pattern. This repo contains a minimal app scaffolded with the Angular CLI and includes guidance for development, testing, and building.

## Table of contents

- [Project overview](#project-overview)
- [Prerequisites](#prerequisites)
- [Getting started](#getting-started)
- [Development workflow](#development-workflow)
- [Architecture notes](#architecture-notes)
- [Building for production](#building-for-production)
- [Testing](#testing)
- [Linting & formatting](#linting--formatting)
- [Contributing](#contributing)
- [Resources](#resources)
- [License](#license)

## Project overview

This project demonstrates an Angular app that uses Signals to implement a small client-side store. It's intended as a learning / starter template for experimenting with reactive state management using Angular's Signals API while keeping the app structure simple.

## Prerequisites

- Node.js (>= 18 recommended)
- npm (>= 9) or yarn
- Angular CLI (optional for global commands): npm install -g @angular/cli

Confirm versions:

```bash
node -v
npm -v
ng version
```

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
ng serve
```

Open http://localhost:4200/ in your browser. The app will reload when you change any source files.

## Development workflow

- Generate components/services with the Angular CLI:

```bash
ng generate component name
ng generate service name
```

- Use a feature branch and open a PR for changes.
- Keep commits small and focused.

## Architecture notes

- This project uses Angular 20+ and the Signals API to demonstrate a lightweight store pattern:
  - Signals provide reactive primitives (signal, computed, effect) that can be composed into simple stores.
  - Use dedicated services (e.g., StoreService) to encapsulate state logic and expose signals to components.
  - Prefer immutability for public state updates and keep side-effects inside effects or services.
- Folder layout (example)
  - src/app/
    - components/ — UI components
    - services/ — services and store implementations
    - pages/ — top-level routes/views
- Keep the store API minimal: read-only signals for consumers and exposed methods for mutations.

## Building for production

To build the project for production:

```bash
ng build --configuration production
```

Artifacts will be stored in the `dist/` directory.

## Testing

- Run unit tests with Karma:

```bash
ng test
```

- For end-to-end tests (if configured), run:

```bash
ng e2e
```

## Linting & formatting

- Run linting (if configured in the workspace):

```bash
npm run lint
```

- Apply formatting tools (Prettier, ESLint) as configured by the repo.

## Contributing

Contributions are welcome. Suggested steps:

1. Fork the repository.
2. Create a branch: `git checkout -b feat/your-feature`
3. Commit changes with clear messages.
4. Open a Pull Request and describe your changes.

## Resources

- Angular: https://angular.io
- Angular CLI: https://github.com/angular/angular-cli
- Angular Signals documentation: https://angular.io/guide/signals
- Blog posts and examples on using Signals as a store can be found via the Angular docs and community posts.

## License

Specify your license here (e.g., MIT). If none, add one or contact the project owner.

<!-- End of README -->
