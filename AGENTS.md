# Avinya Care Foundation

Read the [website skills registry](WEBSITE_SKILLS_REGISTRY.md) before implementing a change. Match the task to its most relevant row. When a row names a skill already present in this checkout, read its complete `SKILL.md` and any references needed for the task. Use the repository workflow for that task when no installed skill applies.

- Read the [README](README.md) and the affected source and tests. Keep the static HTML, CSS, and JavaScript architecture. Review both the Node and PHP adapters when a change affects behavior they share.
- For admin, forms, donations, bookings, or authentication, verify role checks and failure paths using local fixtures and synthetic data. Keep clinical information and credentials out of test fixtures, logs, and reports.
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
