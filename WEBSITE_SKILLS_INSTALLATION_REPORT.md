# Website skills installation report

## Results

| Measure | Total |
|---|---:|
| GitHub repositories screened | 11 |
| Individual skill and workflow candidates screened | 13 |
| Shortlisted for package verification | 2 |
| Approved for installation after package verification | 0 |
| Newly installed | 0 |
| New skill invocations verified in Codex | 0 |
| Existing tracked skill definitions identified | 12 |

The browser search service could retrieve public GitHub pages. The project terminal could not resolve `api.github.com` or `github.com`, so Git could not resolve a source revision and the original packages could not be verified and installed. Both shortlist entries remain pending. Their intended locations are in the [registry](WEBSITE_SKILLS_REGISTRY.md).

## Candidate decisions

The public GitHub snapshots below were reviewed on 13 December 2026. Stars and open issue counts are repository-level snapshots. Exact latest skill commit dates and issue-by-issue checks remain pending where marked for package verification.

| Candidate | Fit | Decision and evidence |
|---|---|---|
| Vercel Web Design Guidelines | Highly Recommended | The published 1.1.0 definition covers framework-independent layout, forms, focus, accessibility, and media. It specifies a bundled reference and a SHA-256 for that reference. Verify the package and reference before installation. Repository README declares MIT. Snapshot showed 285 commits, 35.9k stars, 83 issues. [Owner and README](https://github.com/vercel-labs/agent-skills) · [Skill](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md) |
| Vercel React Best Practices | Not Recommended | React-specific guidance for a static HTML/JS frontend. [Source](https://github.com/vercel-labs/agent-skills) |
| Vercel Deploy to Vercel | Not Recommended | Provider-specific deployment workflow. The project uses Hostinger and has existing deploy scripts. [Source](https://github.com/vercel-labs/agent-skills) |
| Marketing Skills SEO Audit | Highly Recommended | Covers search indexing, pages, and technical SEO. The source references external SEO services. Review the complete package before installation and use repository files and public pages for the initial audit. MIT. Snapshot showed 66k stars and 17 issues. [Owner and README](https://github.com/coreyhaines31/marketingskills) · [Skill](https://github.com/coreyhaines31/marketingskills/blob/main/skills/seo-audit/SKILL.md) · [License](https://github.com/coreyhaines31/marketingskills/blob/main/LICENSE) |
| Anthropic Frontend Design | Optional | Overlaps with the tracked design pack. Preserve the current Avinya design when doing routine maintenance. [Source](https://github.com/anthropics/skills) |
| Anthropic Webapp Testing | Useful | Local browser verification fits the stack. The existing Node suite covers regressions, and browser tooling is a separate runtime dependency. Defer until a browser test task needs it. [Source](https://github.com/anthropics/skills) |
| OpenAI Security Best Practices | Useful | Use as a defensive reference where JavaScript guidance fits. Review PHP and MySQL against the actual adapters and database bindings. Catalog snapshot showed 29.5k stars and 99 issues. [Catalog](https://github.com/openai/skills) · [Skill](https://github.com/openai/skills/blob/main/skills/.curated/security-best-practices/SKILL.md) |
| Microsoft Playwright CLI skill | Useful | Framework-independent browser automation and screenshots require the CLI and a supported browser. Apache-2.0. Snapshot showed 16k stars. Keep this optional for browser QA. [Source](https://github.com/microsoft/playwright-cli) |
| Chrome DevTools performance workflow | Useful | Browser profiling is relevant to frame sequences, layout, and slow requests. Requires a browser and tool configuration. Use only when a profiling task needs it. Snapshot showed 63.5k stars. [Source](https://github.com/ChromeDevTools/chrome-devtools-mcp) |
| Lighthouse performance workflow | Useful | External benchmark tool for Core Web Vitals, accessibility, and SEO. Snapshot showed 31.4k stars and 329 issues. Use against a representative page when accessible. [Source](https://github.com/GoogleChrome/lighthouse) |
| axe-core accessibility workflow | Useful | MPL-2.0 accessibility engine that complements manual keyboard and screen-reader checks. Snapshot showed 8k stars and 434 issues. No project dependency added. [Source](https://github.com/dequelabs/axe-core) |
| Superpowers development workflow | Optional | Broad engineering methodology overlaps with the project routing and standard checks. Skip blanket installation. [Source](https://github.com/obra/superpowers) |
| WordPress development workflow | Not Recommended | Tailored to WordPress blocks, themes, and plugins. No WordPress stack was identified here. Snapshot showed 2.4k stars and 42 issues. [Source](https://github.com/WordPress/agent-skills) |

The eleventh repository is the [Vercel Skills CLI](https://github.com/vercel-labs/skills), reviewed as installation tooling. It documents Codex support and project-scoped installation. The package manifest and existing skill lock remain available for normal repository workflows.

## Local verification

The terminal reported Node v22.23.4 and npm 10.9.9. The build, regression test, and final Git checks were started separately from external skill discovery.
