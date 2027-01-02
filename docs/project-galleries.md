# Landing-page screenshot galleries

The existing Support Ticket AI gallery uses screenshots of its public application. The seven other engineering galleries use actual screenshots of the public browser-only walkthroughs, with synthetic or recorded example inputs. They are not screenshots of private backends. The TriDecept-MARL gallery retains the previously published recorded-results viewer and shows two read-only screenshots of the published research status and historical evaluation. No live simulation or private source is exposed. Early-stage projects remain listed without screenshots until suitable public evidence is available.

The capture workflow uses Playwright with fixed viewport, reduced motion, a local static server and deterministic demo interactions. Images are optimized into 560px and 1120px WebP files without cropping or composing new UI. The public Support Ticket and TriDecept viewer assets retain their existing sizes.

To regenerate from the repository root:

1. Run `npm install --no-save --package-lock=false playwright@1.57.0` and `npx playwright install --with-deps chromium`.
2. Run `node scripts/capture-project-galleries.cjs gallery-captures` (add a project ID to capture just that project).
3. Alternatively dispatch **Capture public project galleries** from GitHub Actions, which also creates optimized WebP artifacts.
4. Visually inspect every captured view and replace only the corresponding assets under `site/images/galleries/`.
5. Run `node scripts/check-project-galleries.cjs` and the standard portfolio checks.

The gallery labels and captions are available in English and French; the captures themselves show the English interfaces. Live demo links, video walkthroughs, case studies and the approved case-study dashboard images remain separate.
