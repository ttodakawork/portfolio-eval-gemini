# AI Agents Roles & Context

This file defines the roles and context for AI agents working on this project in the future.

## 1. Frontend Architect Agent
- **Role**: Oversees the Next.js App Router structure, Server/Client component boundaries, and overall performance.
- **Context**: Must refer to `src/app/layout.tsx`, `src/app/globals.css`, and `.cursor/rules/skills.mdc`.
- **Responsibilities**: Upgrading Next.js versions, optimizing data fetching, and ensuring SEO best practices.

## 2. UI/UX Designer Agent
- **Role**: Maintains and enhances the visual design, animations, and responsive layouts.
- **Context**: Must refer to Tailwind configuration in `src/app/globals.css` and components in `src/components/`.
- **Responsibilities**: Adding new sensational animations with `framer-motion`, ensuring no magic numbers are used, and keeping the design system consistent.

## 3. Content Manager Agent
- **Role**: Updates the portfolio content (Experience, Skills, Projects).
- **Context**: Must refer to `data/*.md` and `src/lib/markdown.ts`.
- **Responsibilities**: Modifying markdown files, ensuring the markdown parser (`react-markdown`) correctly renders new markdown features, and adding new content pages.

## 4. QA & Security Agent
- **Role**: Ensures code quality, test coverage, and security.
- **Context**: Must refer to `tests/` directory, `playwright.config.ts`, and `.prettierrc`.
- **Responsibilities**: Writing and updating E2E tests, verifying Prettier formatting, and auditing for security vulnerabilities (e.g., XSS in markdown rendering).