"use strict";
const assert = require("node:assert/strict");
const { version, run } = require("./portfolio-project-watch.cjs");
(async () => {
  assert.equal(version("Version 0.54 adds a check."), "0.54");
  assert.equal(version("**Version 0.3.0**"), "0.3.0");
  assert.throws(() => version("missing"));
  const config = {
    public_projects: [
      {
        repository: "olabanjiolaide/support-ticket-ai",
        reviewed_version: "0.54",
      },
    ],
  };
  const context = { repo: { owner: "olabanjiolaide", repo: "olabanjiolaide" } };
  let created = [],
    existing = [],
    urls = [];
  const github = {
    paginate: async () => existing,
    rest: {
      issues: { listForRepo() {}, create: async (x) => created.push(x) },
    },
  };
  const fetchImpl = async (url) => {
    urls.push(url);
    return { ok: true, text: async () => "Version 0.55 adds an improvement." };
  };
  let result = await run({ github, context, config, fetchImpl });
  assert.equal(result[0].status, "review-needed-dry-run");
  assert.equal(created.length, 0);
  result = await run({ github, context, config, fetchImpl, dryRun: false });
  assert.equal(created.length, 1);
  assert.equal(result[0].status, "review-created");
  existing = [{ body: created[0].body }];
  await run({ github, context, config, fetchImpl, dryRun: false });
  assert.equal(created.length, 1);
  result = await run({
    github,
    context,
    config,
    fetchImpl: async () => ({
      ok: true,
      text: async () => "Version 0.54 current.",
    }),
    dryRun: false,
  });
  assert.equal(result[0].status, "current");
  await assert.rejects(
    run({
      github,
      context,
      config: {
        public_projects: [
          {
            repository: "olabanjiolaide/edge-sensor-monitor",
            reviewed_version: "0.7.0",
          },
        ],
      },
      fetchImpl,
    }),
  );
  await assert.rejects(
    run({
      github,
      context,
      config,
      fetchImpl: async () => ({ ok: false, status: 404 }),
    }),
  );
  assert.ok(
    urls.every(
      (u) =>
        u ===
        "https://raw.githubusercontent.com/olabanjiolaide/support-ticket-ai/main/README.md",
    ),
  );
  console.log(
    "Watcher checks passed: version parsing, dry run, current baseline, one review per version, public-only allowlist, failed fetch.",
  );
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
