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

## Multi-view public workspaces (January 2027)

The civilian portfolio cards include on-demand interface selectors. Selecting a view loads the corresponding public browser walkthrough inside the portfolio; subsequent switches keep the same page-session state. The full walkthrough remains available by direct link. Closing the preview discards its in-memory state. Embedded previews do not trigger their own analytics page views.

The additional screens reuse public teaching models and authored examples rather than private application code. ML Production Lab separates deployment, response inspection, recovery and activity; Network Scheduler Lab separates aggregate comparison, replay and per-user queues; Edge Sensor Monitor and Wearable Twin Lab separate replay, review and evidence; Real-Time Data Platform separates telemetry and delivery reconciliation; Cloud-Native ML Platform separates prediction review and the simulated release gate; Research Evidence Assistant exposes its existing claim-review and saved-record views. English-only walkthroughs are labeled as such in the French portfolio.

Browser tests exercise visible screens, retained state, responsive layout, deep links and on-demand embedding. These previews do not establish production readiness or add capabilities to the private underlying systems. Existing videos and actual publicly approved screenshots remain unchanged.
