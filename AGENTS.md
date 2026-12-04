# Repository guidance for coding agents

## Design system is mandatory

Before implementing, editing, or reviewing any user interface, read `DESIGN.md` in full. Treat its tokens and rationale as the shared visual baseline for this repository.

- Keep Claude Code and Codex aligned: do not maintain separate visual rules in tool-specific files.
- Inspect the existing page, shared components, and styles before proposing a change.
- Reuse existing components and design tokens. If a required token is missing, propose a deliberate addition instead of inventing a one-off value.
- Do not silently change brand colors, typography, layout conventions, or component behavior.
- Product-specific themes must be explicitly scoped and documented; do not apply another product's palette globally.
- Preserve existing functionality, responsive behavior, accessibility, SEO metadata, analytics, and content unless the task explicitly asks to change them.
- Keep changes within the requested scope. Do not refactor unrelated routes or backend logic.
- After UI changes, run the relevant lint/build checks and inspect the affected desktop and mobile layouts. Report what was and was not verified.

## Working rules

Prefer small, reviewable changes. Do not deploy, merge, alter production data, or modify secrets unless explicitly requested.
