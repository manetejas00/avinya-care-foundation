# Website skills usage guide

1. Read [AGENTS.md](AGENTS.md) and select the matching task in the [registry](WEBSITE_SKILLS_REGISTRY.md).
2. For motion work, open the relevant `.agents/skills/<name>/SKILL.md`, read the full instructions, and follow the references that apply to the page. For other work, start with the repository files and checks listed in the registry.
3. Review the affected source and preserve the existing public flow and API contracts. For example, when changing booking validation, follow the browser form through both adapters and check the validation and healthcare regression tests.
4. Run the checks for the task. Review the result and the working tree before handing the change back.

| Change or verification | Command or check |
|---|---|
| Build or preflight | `npm run build` |
| Repository regression suite | `npm test` |
| Local read-only HTTP behavior | Start a local server on port 31879 as documented in the README, then run `npm run test:http`. Set `TEST_BASE_URL` for a different local port. |
| PHP changes | Run PHP lint and affected tests with the PHP runtime available. Use the existing Node suite to verify shared behavior. |
| Responsive UI or accessibility | Inspect the affected screen in a desktop and mobile viewport. Navigate it by keyboard, check visible focus and zoom, and test reduced motion when animation is involved. |
| Change review | Run `git diff --check` and `git status --short`. Review the affected diff and retain pre-existing edits. |

On PowerShell, use `npm.cmd` if execution policy blocks `npm.ps1`. Treat browser and production integration scripts as separate checks with their own prerequisites. Use synthetic data and local or isolated test environments for workflows that create bookings or send messages.
