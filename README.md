# tmpl-javascript-npm-vue

KubeRocketCI template for a single-page web app built with Vue 3, TypeScript and Vite, served by nginx.

## Stack

| Component       | Version                                            |
| --------------- | -------------------------------------------------- |
| Node.js (build) | 24 LTS                                             |
| Vue             | 3                                                  |
| TypeScript      | 6                                                  |
| Vite            | 8                                                  |
| Package manager | npm                                                |
| Tests           | Vitest, Vue Test Utils, V8 coverage                |
| Runtime image   | `nginxinc/nginx-unprivileged:1.31-alpine3.23-slim` |

## Scripts

```bash
npm ci                  # install dependencies
npm run dev             # dev server with HMR
npm run build           # type-check and build to dist/
npm run type-check      # vue-tsc
npm run lint            # ESLint
npm run format:check    # Prettier
npm test                # run the tests
npm run test:coverage   # tests with coverage
```

## Docker

The Dockerfile copies the built `dist/`, so build first. nginx listens on port 8080.

```bash
npm ci && npm run build
docker build -t tmpl-javascript-npm-vue .
docker run --rm -p 8080:8080 tmpl-javascript-npm-vue
```

## License

Apache License 2.0, see [LICENSE](LICENSE).
