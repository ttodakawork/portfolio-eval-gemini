# Architecture & Library Selection

## 1. Framework: Next.js 16 (App Router)
- **Reason**: Provides the best performance and developer experience for React applications. App Router allows for Server Components, which reduces the client-side JavaScript bundle and improves initial load times (LCP).
- **Structure**: Pages are located in `src/app/`, utilizing the file-system based routing.

## 2. Language: TypeScript (v5.9.3+)
- **Reason**: Ensures strict type safety, reducing runtime errors and improving maintainability. It is essential for AI-driven development as types provide clear context for AI agents.

## 3. Styling: Tailwind CSS v4
- **Reason**: Utility-first CSS framework that allows for rapid UI development. In v4, configuration is centralized in `globals.css` using the `@theme` directive, eliminating magic numbers and ensuring a consistent design system.

## 4. Animations: Framer Motion
- **Reason**: Chosen to fulfill the "sensational" requirement. It provides declarative and smooth animations for page transitions and micro-interactions, enhancing the UX.

## 5. Content Management: React Markdown
- **Reason**: The portfolio content is driven by external Markdown files (`data/EXPERIENCE.md`, `data/SKILL_SHEET.md`). `react-markdown` parses these files safely and allows custom rendering of HTML elements (e.g., using Tailwind Typography for styling).

## 6. Testing: Playwright
- **Reason**: Provides robust E2E testing across multiple browsers. It ensures that critical user flows (navigation, contact form submission) work as expected.

## 7. Code Quality: Prettier & ESLint
- **Reason**: Maintains a consistent code style across the project, which is crucial for readability and AI-assisted coding.