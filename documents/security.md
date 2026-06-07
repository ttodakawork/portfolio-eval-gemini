# Security Measures

## 1. Data Sanitization and XSS Prevention
- **Markdown Rendering**: By using `react-markdown`, we safely parse markdown content. `react-markdown` does not use `dangerouslySetInnerHTML` under the hood, mitigating Cross-Site Scripting (XSS) attacks.
- **Form Inputs**: The contact form uses standard HTML5 validation. In a real-world backend scenario, inputs would be further sanitized on the server side before processing or storing.

## 2. Privacy Protection
- **Anonymization**: As per the requirements for a public repository, all personal information and real company names have been replaced with generic placeholders (e.g., "Project A", "開発者 A").
- **No Secrets in Repo**: The repository does not contain any `.env` files with sensitive API keys or credentials.

## 3. Dependency Management
- All dependencies are managed via `npm` and `package.json`. Regular audits (`npm audit`) should be performed by the QA Agent to ensure no vulnerable packages are used.

## 4. Framework Security
- Utilizing Next.js Server Components ensures that sensitive logic or data fetching mechanisms are not exposed to the client-side bundle.