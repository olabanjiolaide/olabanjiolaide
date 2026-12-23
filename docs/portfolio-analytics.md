# Portfolio analytics

GA4 property: Olabanji Olaide Portfolio (571372097).
Website stream: Portfolio website (16614713428).
Measurement ID: G-G1K783TYM0 (public identifier, not a credential).

Reports: https://analytics.google.com/analytics/web/#/a421777294p571372097/reports/intelligenthome

Tracking starts only after Accept analytics on the production GitHub Pages hostname and portfolio path. Local previews send nothing. The preference panel is above the footer; Analytics preferences reopens it. Decline after acceptance disables measurement, deletes this implementation's first-party GA cookies, and reloads the page. Previously collected data is not deleted by withdrawal.

Optional account sharing and enhanced measurement are disabled. Advertising storage, ad user data, ad personalization, and Google signals are disabled. There is no automatic form, scroll, or outbound-link capture. Custom events: page_view, demo_click (destination filename), cv_click (cv), profile_click (github/linkedin). No form values or demo text are read. Page URLs omit query/hash; referrer is reduced to origin. Normal Google request processing still occurs after opt-in.

Use Reports for users, views and acquisition; Realtime for a current consented test visit. Event reports include demo_click, cv_click and profile_click. Counts are measured browsers/visits, not exact people or all visitors. Consent choices and blockers reduce observed counts; historical visitors before installation cannot be recovered. Setup/QA visits may appear in reports.

Check changes with node --check site/analytics.js and node scripts/check-analytics.cjs. Then verify live: no Google script before consent, decline persists, accept loads the correct tag, page_view is queued once, demo link creates demo_click, preferences allow withdrawal, and narrow-width controls fit.
