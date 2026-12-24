# PGx Insight

![PGx Insight home page with a DNA model and sample results](docs/screenshot.jpg)

A demo interface for pharmacogenomic (PGx) reports: pick medications, attach a VCF file, and see
what a drug-gene interaction report looks like.

> **This is a demo, not a clinical tool.** The reports are worked examples drawn from published
> [CPIC](https://cpicpgx.org) guidance. Nothing is computed from an uploaded file — the file stays
> in the browser, is never read or sent anywhere, and no real genotype is ever analysed. Do not use
> it to make decisions about medication.

## What it shows

- Searchable list of 25 medications with known gene interactions
- Example reports for codeine, warfarin, simvastatin, clopidogrel and tamoxifen, each with the gene,
  an illustrative phenotype, a recommendation and the CPIC evidence level
- Risk classification (safe / adjust / avoid), expandable clinical notes, and JSON or text export
- An animated DNA helix and scroll effects, built with three.js and GSAP

## Run it

```bash
npm install
npm run dev        # http://localhost:8080
npm run test       # unit tests
npm run build      # production build in dist/
```

Requires Node.js 20.19+.

## Built with

React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, three.js, GSAP and Lenis.

## Licence

MIT. See [LICENSE](LICENSE).
