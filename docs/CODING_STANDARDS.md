# Coding Standards

## General

- Use TypeScript.
- Prefer functional React components.
- Keep components small and focused.
- Use descriptive names.
- Remove unused code.

---

## File Naming

Components

- PascalCase

Example

- Navbar.tsx
- StudentCard.tsx

Utilities

- camelCase

Example

- formatDate.ts
- validateEmail.ts

---

## Folder Structure

- app/
- components/
- lib/
- services/
- types/
- public/

Avoid creating unnecessary folders.

---

## Imports

- Group external imports first.
- Then internal imports.
- Remove unused imports.

---

## Styling

- Tailwind CSS only.
- Avoid inline styles unless necessary.
- Reuse existing design patterns.

---

## Accessibility

Every page must include:

- Semantic HTML
- Labels for inputs
- Keyboard accessibility
- Alt text for images
- Good color contrast

---

## Code Quality

Before every Pull Request:

- npm run lint
- npm run build

Both must pass successfully.