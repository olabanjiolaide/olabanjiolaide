# Portfolio update process

The homepage, case studies and GitHub overview were reviewed against project documentation on 23 December 2026:
- Support Ticket AI v0.54: source-backed local support conversations, issue outcomes, knowledge eligibility and expiry checks, evaluation comparisons, and human handoff.
- Network Scheduler Lab v0.12.0: dynamic clients, heterogeneous profiles, finite buffers/deadlines, and reproducible A/B bundles.
- ML Production Lab v0.3.0: local read-only operator dashboard, workload experiments, and bounded per-process prediction admission.

Existing benchmark results remain labeled as historical evidence. Public walkthroughs remain separate synthetic demonstrations; updating a case study does not add those capabilities to a demo.

## Automatic monitoring

Check portfolio project updates runs at minute 23 each hour, and can be started manually from Actions. Scheduled runs can be delayed; this is not a real-time guarantee. GitHub can disable schedules in public repositories after 60 days without repository activity.

The watcher reads only the public Support Ticket AI README without an authentication token. A changed Version number opens one review issue per detected version. It never copies arbitrary release notes, reads a private repository, or changes published capability claims. Closing a review without updating the baseline intentionally suppresses repeat notices for that same version. A changed version does not by itself establish significance or readiness.

Push runs and manual runs default to dry-run. Schedule runs create review issues. Config and tests live in docs/portfolio-project-watch.json and scripts/check-project-watch.cjs.

## Publishing significant changes

Review a release for user-visible behavior, evidence, limitations, screenshots and demo scope. Update the homepage, case study and README together; advance reviewed_version and reviewed_commit for the public project. Commit to main. The existing GitHub Pages workflow publishes that approved content automatically.

Private project changes must enter through reviewed summaries in this portfolio repository. Do not put private tokens, source, datasets, detailed reports or internal commit histories in this public workflow. The private_projects entries record the versions reviewed manually; they are not polling targets.

For instant cross-repository notifications later, use a separately authorized integration with minimal permissions and a deliberately public-safe release summary. No such integration or credential is configured here.

## Verification

Run node scripts/check-project-watch.cjs. The first push executes a dry-run with live public-version retrieval and the watcher tests. Preserve portfolio analytics scripts, privacy links, existing navigation, identity and degree copy during refreshes.
