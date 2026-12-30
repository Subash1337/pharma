# Pharma

[Open the study site](https://subash1337.github.io/pharma/) for TU MBBS first-year IBMS I pharmacology.

Use Node 24. Run `npm ci`, then `npm run dev` for local development. Run `npm run build` for a type-checked GitHub Pages build under `/pharma/`. The live site serves the root of `gh-pages`. Publish only the contents of `dist/` with a .nojekyll file. Updates to main do not automatically redeploy.

[Current status](docs/STATUS.md) · [Roadmap](PLAN.md) · [Interface](docs/INTERFACE.md) · [Catalog](docs/CATALOG.md)

## Content maintenance

The application reads checked-in JSON. To change content, consult [the reviewed inputs](curated/README.md) and [content rules](docs/CONTENT.md). Use Python 3.10+, Poppler and Node to run `python3 scripts/build.py` and `python3 scripts/validate.py`. See [coverage](docs/COVERAGE.md) for source limitations.
