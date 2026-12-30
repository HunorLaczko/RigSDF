# RigSDF project page

Source for the RigSDF project page: <https://hunorlaczko.github.io/RigSDF/>

The paper repository is coming soon at <https://github.com/HunorLaczko/RigSDF>.

## Development

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

## Deployment

Pushes to the `website` branch build the static export and deploy it to GitHub
Pages through `.github/workflows/nextjs.yml`. The base path is resolved
automatically in GitHub Actions from `GITHUB_REPOSITORY` (`/RigSDF`).

## License

AGPL-3.0; see [LICENSE](LICENSE).
