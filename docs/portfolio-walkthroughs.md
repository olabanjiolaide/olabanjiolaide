# Public interactive walkthroughs

These pages are separately authored public illustrations. They do not expose or call the private project applications.

- `site/network-scheduler-demo.html`: a small deterministic browser model comparing round robin and longest queue on one shared generated synthetic trace. Controls allow 1–16 users, three traffic/resource scenarios, and synchronized queue scrubbing. It is not a port of the private simulator and does not reproduce its benchmark results. Increasing users holds the shared budgets fixed.
- `site/ml-production-demo.html`: fictional model/version/score/response fixtures demonstrate score-gated promotion, monitoring alerts, explicit rollback reasons, and version attribution. No model inference, registry writes, HTTP requests, or persistent deployment changes occur. Page state clears on reload.

The existing Python project repositories remain private. Local application features and recorded release checks are explained in their separate case studies.

## Checks

From the repository root, with Node.js installed:

```sh
node scripts/check-walkthroughs.cjs
```

This checks 96 scheduling combinations (1–16 users × three scenarios × two policies), deterministic replay, shared-input preservation, packet conservation, token/energy bounds, undefined metrics, a one-slot FIFO example, blocked model promotion, reason requirements, no automatic rollback on alert, and response version attribution after explicit recovery. It tests only the public teaching implementations.

Browser checks cover desktop rendering, embedded narrow viewports around 320/390/768 CSS pixels, actual slider/select/button interactions, queue table row counts, replay scrubbing, promotion refusal, successful promotion, alert injection, rollback, and reset. These are viewport checks, not physical-device or screen-reader testing.

Home/project/GitHub overview links describe these as interactive walkthroughs, not hosted private applications. The sitemap includes both pages. No-JavaScript visitors retain the case-study links and an explanation of the interaction requirement.
