'use strict';
const fs = require('node:fs');
const path = require('node:path');
const PUBLIC_REPOSITORY = 'olabanjiolaide/support-ticket-ai';
function version(text) {
  const match = text.match(/\bVersion\s+(\d+\.\d+(?:\.\d+)?)\b/i);
  if (!match) throw new Error('Public README has no recognized version; review the watcher.');
  return match[1];
}
async function run({github, context, fetchImpl = fetch, dryRun = true, config}) {
  const settings = config || JSON.parse(fs.readFileSync(path.join(__dirname, '../docs/portfolio-project-watch.json'), 'utf8'));
  if (!Array.isArray(settings.public_projects) || settings.public_projects.some(p => p.repository !== PUBLIC_REPOSITORY || !/^\d+\.\d+(?:\.\d+)?$/.test(p.reviewed_version))) throw new Error('Invalid public watch allowlist.');
  const results = [];
  for (const project of settings.public_projects) {
    // Unauthenticated public requests: no private-repository token or contents are read.
    const response = await fetchImpl('https://raw.githubusercontent.com/' + PUBLIC_REPOSITORY + '/main/README.md', {signal: AbortSignal.timeout(20000)});
    if (!response.ok) throw new Error('Public project README unavailable: HTTP ' + response.status);
    const text = await response.text();
    if (text.length > 100000) throw new Error('Public README exceeds limit.');
    const latest = version(text);
    const marker = '<!-- portfolio-watch:support-ticket-ai:' + latest + ' -->';
    if (latest === project.reviewed_version) { results.push({repository: project.repository, version: latest, status: 'current'}); continue; }
    if (dryRun) { results.push({repository: project.repository, version: latest, status: 'review-needed-dry-run'}); continue; }
    const issues = await github.paginate(github.rest.issues.listForRepo, {...context.repo, state:'all', per_page:100});
    if (issues.some(issue => (issue.body || '').includes(marker))) { results.push({repository:project.repository,version:latest,status:'already-recorded'}); continue; }
    const body = marker + '\nA public README now identifies version ' + latest + '; the portfolio was reviewed at ' + project.reviewed_version + '.\n\nReview the public documentation before changing claims, evidence, screenshots, or demos. Update the homepage, case study and profile README together; then advance docs/portfolio-project-watch.json.\n\nSource: https://github.com/' + PUBLIC_REPOSITORY + '\n\nThis task contains no imported release notes, private source, datasets, or customer text. The watcher never publishes project capabilities automatically.';
    await github.rest.issues.create({...context.repo, title:'Portfolio review: Support Ticket AI v' + latest, body});
    results.push({repository:project.repository,version:latest,status:'review-created'});
  }
  return results;
}
module.exports = {version, run};
