# LearnAble Engineering Guide

## Purpose

Welcome to the LearnAble project.

LearnAble is an AI-powered homeschooling platform designed to provide inclusive education for children of all abilities, including those with visual, hearing, cognitive, developmental, and physical disabilities.

This document explains the development workflow, coding standards, GitHub process, and frequently asked questions.

---

# Development Workflow

Every GitHub Issue follows the same workflow.

```
Issue Assigned

↓

Move Issue to "In Progress"

↓

Pull Latest Code

↓

Create Feature Branch

↓

Develop Feature

↓

Test Locally

↓

Commit Changes

↓

Push Branch

↓

Create Pull Request

↓

Move Issue to "Review"

↓

Wait for Approval

↓

Merge into Main
```

Never skip any of these steps.

---

# Before Starting Work

For every new issue:

1. Pull the latest `main` branch.
2. Create a new feature branch.
3. Do not work directly on `main`.
4. Read the issue requirements carefully.
5. Ask questions before starting if anything is unclear.

---

# Branch Naming

Use the following format:

```
feature/LA-002-parent-registration

feature/LA-003-login

feature/LA-004-dashboard
```

For maintenance tasks:

```
chore/LA-001-project-cleanup
```

---

# Coding Standards

Please follow these standards:

- Use TypeScript.
- Use functional React components.
- Write reusable components whenever appropriate.
- Keep components small and easy to understand.
- Remove unused imports and code.
- Use meaningful variable names.
- Avoid duplicate code.
- Follow the existing project structure.

---

# UI Requirements

All pages must:

- Be responsive
- Work on desktop and mobile
- Use accessible labels
- Support keyboard navigation
- Have good color contrast
- Match the existing LearnAble design

---

# Before Committing

Before pushing your code:

Run:

```
npm install

npm run dev

npm run lint

npm run build
```

Fix all errors before creating a Pull Request.

---

# Commit Messages

Use meaningful commit messages.

Examples:

```
Add parent registration page

Implement login validation

Create reusable navigation component

Fix mobile layout issues
```

Avoid messages like:

```
update

fix

changes

test
```

---

# Pull Request Checklist

Before opening a Pull Request, verify:

- Code builds successfully
- ESLint passes
- No TypeScript errors
- No browser console errors
- Mobile layout tested
- Desktop layout tested
- README updated if necessary

---

# Pull Request Description

Include:

- Summary of changes
- Related GitHub Issue
- Testing performed
- Known limitations (if any)

---

# Issue Status

Update the GitHub Project Board:

**Backlog**

↓

**To Do**

↓

**In Progress**

↓

**Review**

↓

**Done**

Move the issue as work progresses.

---

# Deliverables

Every completed issue must include:

1. Pull Request
2. Vercel Preview URL
3. Summary of completed work
4. Testing completed
5. Known issues (if any)

---

# Things You Must Not Do

Do NOT:

- Push directly to `main`
- Merge your own Pull Request
- Commit API keys or secrets
- Modify unrelated files
- Add new libraries without approval
- Change project architecture without approval
- Close GitHub issues yourself

---

# Communication

If you are blocked for more than 30 minutes:

1. Stop working on the blocked task.
2. Comment on the GitHub Issue.
3. Explain:
   - What you tried
   - What is blocking you
   - What help you need

Do not stay blocked without communicating.

---

# Frequently Asked Questions

## Q: Can I push directly to the `main` branch?

No. Always use a feature branch and Pull Request.

---

## Q: Can I merge my own Pull Request?

No. The project owner will review and merge it.

---

## Q: Can I change the UI if I think it looks better?

Minor improvements are welcome, but major design changes require approval.

---

## Q: Can I install a new package?

Only if it is necessary for the assigned issue. Mention the reason in your Pull Request.

---

## Q: What if I find a bug unrelated to my issue?

Leave a comment on the GitHub Issue or create a new issue. Do not fix unrelated problems without approval.

---

## Q: What if the Vercel deployment fails?

Investigate the build logs first.

If the issue cannot be resolved, include:

- Error message
- Cause (if known)
- Suggested fix

---

## Q: What if environment variables are missing?

Do not create fake values.

Inform the project owner which variables are required.

---

## Q: How much code should I change?

Only change what is necessary to complete the assigned issue.

Avoid unnecessary refactoring.

---

## Q: What if the requirements are unclear?

Ask before writing code.

Do not make assumptions about business logic.

---

# Definition of Done

A task is considered complete only when:

- The GitHub Issue requirements are fully implemented.
- The Pull Request is submitted.
- The Vercel Preview works.
- `npm run lint` passes.
- `npm run build` passes.
- No console errors exist.
- The issue has been moved to **Review**.
- The project owner approves the Pull Request.

Only after approval will the task be merged into `main`.