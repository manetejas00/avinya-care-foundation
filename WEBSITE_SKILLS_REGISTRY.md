# Website development skills registry

## Existing project skills

The following are already tracked under `.agents/skills/<name>/SKILL.md`. This table records their presence and intended routing. Upstream provenance and end-to-end invocation of the existing pack are outside the verified install count in the [report](WEBSITE_SKILLS_INSTALLATION_REPORT.md).

| Skill | Category | Use on this project |
|---|---|---|
| `animate` | Frontend motion | Design or implement browser animation after confirming the requested effect. |
| `animation-vocabulary` | Motion design | Describe animation intent and select established motion patterns. |
| `emil-design-eng` | UI/UX | Consult for interface craft and motion review where applicable to browser HTML and CSS. |
| `find-animation-opportunities` | UI/UX | Identify purposeful motion in an existing flow when requested. |
| `improve-animations` | Motion design | Diagnose and improve an existing animation. |
| `review-animations` | QA | Review easing, timing, interaction, and reduced motion. |
| `apple-design`, `ask-sonner`, `pick-ui-library`, `prototype` | Design references | Consult only if the requested design or tool matches the skill. |
| `animate-expo`, `write-swift` | Native apps | Relevant to Expo or Swift work. |

## Routing by task

| Task | Skill or repository workflow |
|---|---|
| Frontend, responsive UI, UI/UX | Start with the affected HTML, shared components, CSS, and browser JS. For GSAP, choose the relevant existing motion skill. Review the page on mobile and desktop. |
| Accessibility | Check landmarks, headings, names, labels, keyboard and focus behavior, contrast, zoom, and reduced motion. Use automated results as a starting point for manual checks. |
| Performance and media | Inspect network and rendering costs for images, video, GSAP, and frame sequences. Check the gallery audit and use a browser trace or Lighthouse when available. |
| SEO, local SEO, AEO, GEO | Review crawl controls, canonical URLs, metadata, visible copy, structured data, sitemap, and page-level consistency. Verify published organization details when in scope. |
| Backend and integrations | Follow the Node and PHP adapters and their tests. Check shared status codes, validation, authorization, and response shapes. |
| Database and storage | Read the PHP database and migration helpers and the relevant Node data service. Verify schema and storage changes using an isolated database or fixture. |
| Security and admin | Perform defensive review of authentication, role checks, input validation, file handling, and error output. Use existing regression tests and synthetic data for verification. |
| Testing and QA | Use `npm test` for the standard suite. Use the read-only HTTP suite against a local server, and a browser for visual, keyboard, and interaction verification. |
| Git, CI, release, and rollback | Read `.github/workflows/` and the Hostinger deployment guide. Verify the diff and required checks before an authorized release. |
| Documentation and architecture | Use `README.md`, route handlers, tests, and existing deployment or domain docs as sources. Update only the docs affected by the task. |

## Shortlist for installation review

| Upstream skill | Category and trigger | Compatibility | Intended path | Status |
|---|---|---|---|---|
| [Vercel Web Design Guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | Accessibility, UX, and UI review | Static HTML, CSS, and JS | `.agents/skills/web-design-guidelines/` | MIT. Pending package verification and installation. |
| [Marketing Skills SEO Audit](https://github.com/coreyhaines31/marketingskills/tree/main/skills/seo-audit) | Technical SEO, indexing, and site audits | Public static pages | `.agents/skills/seo-audit/` | MIT. Pending package verification and installation. |

License and maintenance evidence for external candidates is tracked in the [installation report](WEBSITE_SKILLS_INSTALLATION_REPORT.md).
