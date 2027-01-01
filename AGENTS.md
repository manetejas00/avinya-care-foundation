# Avinya Care Foundation

Read the [website skills registry](WEBSITE_SKILLS_REGISTRY.md) before implementing a change. Match the task to its most relevant row. When a row names a skill already present in this checkout, read its complete `SKILL.md` and any references needed for the task. Use the repository workflow for that task when no installed skill applies.

- Read the [README](README.md) and the affected source and tests. Maintain the Next.js App Router static-export frontend, Tailwind CSS light design system, and PHP/Node API adapters. There are no standalone legacy HTML source pages or public booking forms.
- Public enquiries use WhatsApp directly; only the donation form and the owner-gated free membership Google Form are permitted public forms. For admin, donations, WhatsApp links, camp enquiries, or authentication, verify role checks and failure paths using local fixtures and synthetic data. Keep clinical information and credentials out of test fixtures, logs, and reports.
- Run the relevant local checks from the [usage guide](WEBSITE_SKILLS_USAGE_GUIDE.md). Inspect the diff and working tree for accidental changes and record any checks you could not run.
- Use the existing GitHub Actions and Hostinger deployment procedures for release tasks. Deploy or run tests that send real messages or alter live data only when authorized for that action.

## Multi-Agent Organization (master prompt §50–95)

This project uses the OpenCode V2 multi-agent organization defined in the master prompt (sections 50–95):
- 281 discoverable agents in `.opencode/agents/` (`website-cto` primary, 28 department leads, 252 specialists).
- Reusable workflows in `.opencode/skills/`, with 27+ project/vendor skills already installed and preserved.
- Central task register in `.opencode/workflow/`; documentation in `docs/agent-system/`.
- `website-cto` is the default agent and sole final quality authority; it activates only relevant departments per request.
- For every substantial section assign researcher (A), implementer (B), independent reviewer (C), tester (D), and department lead (E).
- Follow the independent review loop; no success claim without evidence; preserve existing user files.
- Config changes apply live; `/reload` forces a full reload. See `docs/agent-system/verification-procedures.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
