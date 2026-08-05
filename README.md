# Nascente — Landing Page

Marketing site for [Nascente](https://github.com/andradeecom/nascente-app), an offline-first Bible app for Portuguese and Spanish speakers. Localized in pt / es / en.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) / React / TypeScript
- Tailwind CSS + shadcn/ui
- pnpm

## Getting started

```bash
pnpm install
pnpm dev       # http://localhost:3000
```

## Project structure

```
src/
  app/[locale]/   # localized routes (pt / es / en)
  components/     # UI components
  i18n/           # dictionaries + locale config
  lib/            # shared utilities
```

## Contributing

To contribute, fork the repo, create a feature branch, and open a pull request against `main`. Direct pushes to `main` are disabled, so all changes (including from maintainers) go through PR review before merging. Please run `pnpm build` locally to confirm the site compiles before opening a PR.

## License

No license file is currently published — the code is shared for transparency, but no reuse rights are granted. Contact the maintainer if you'd like to use it.
