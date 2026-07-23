# LearnAble Architecture

## Purpose

This document describes the overall architecture of the LearnAble platform.

The goal is to keep the application modular, maintainable, and scalable.

---

## Technology Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Vercel
- Supabase (planned)
- OpenAI (planned)

---

## Current Architecture

Frontend

- Next.js
- React
- Tailwind CSS

Backend

- Next.js API Routes (future)

Authentication

- Supabase Auth (planned)

Database

- Supabase PostgreSQL (planned)

Hosting

- Vercel

---

## High-Level Modules

- Landing Website
- Authentication
- Parent Dashboard
- Student Management
- Learning Content
- AI Tutor
- Progress Tracking
- Accessibility Tools
- Administration

Each module should remain independent whenever possible.

---

## Design Principles

- Reusable components
- Modular architecture
- Separation of concerns
- Accessibility first
- Mobile first
- Security by default

---

## Architecture Rule

Engineers must not introduce new architectural patterns or frameworks without approval.