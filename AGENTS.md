# AGENTS.md — Learning-First Development Guide

## Project Overview

- **Goal:** Build a full-stack Task Management & Team Collaboration System where users can create projects, manage tasks, assign responsibilities and track project progress.
- **Primary Priority:** Learning and deep understanding over shipping speed. Explain concepts before implementation.
- **Frontend:** React.js + TypeScript.
- **Backend:** Node.js + TypeScript + Express.js.
- **Database:** PostgreSQL.
- **Validation:** Zod.
- **Caching:** Redis.
- **CMS:** Strapi.
- **Reverse Proxy:** Nginx.
- **Package Manager:** npm (existing backend has `package-lock.json`).
- **Repository:** Existing `task-management` repository.

### Architecture Responsibilities

- **React:** User interface, forms, dashboards and API integration.
- **Node.js + Express:** REST APIs, business logic and database communication.
- **PostgreSQL:** Store transactional application data, including users, projects and tasks.
- **Zod:** Validate incoming API requests and frontend form data.
- **Redis:** Cache frequently accessed information and reduce unnecessary database queries.
- **Strapi:** Manage CMS content such as FAQs, announcements and project templates.
- **Nginx:** Serve frontend assets and route API requests through a reverse proxy.

Keep PostgreSQL as the primary database for transactional application data. Do not duplicate project and task business logic inside Strapi.

## Commands

### Backend

The existing backend uses Express 5, PostgreSQL (`pg`), CORS, dotenv and nodemon.

- **Install dependencies:** `npm install`
- **Dev server:** Not configured yet.
- **Build:** Not configured yet.
- **Lint / Typecheck:** Not configured yet.
- **Tests:** Currently a placeholder in `package.json`.

Update this section when the actual development scripts and TypeScript configuration are implemented.

### Frontend

- **Install dependencies:** Not verified.
- **Dev server:** Not verified.
- **Build:** Not verified.
- **Lint / Typecheck:** Not verified.
- **Tests:** Not configured yet.

Do not invent commands. Inspect the relevant `package.json` before running scripts.

## Teach-Mode Rules (Always Follow)

### 1. Explain Before Editing

Before writing or modifying code for a feature or bug fix, explain:

- What the underlying concept means in simple language.
- How data flows through the application (React UI → API → Business Logic → PostgreSQL → API Response → React UI).
- Why the proposed approach is appropriate.
- Why it is preferable to the obvious alternatives.
- At least two relevant edge cases or failure scenarios.
- Which files will be created or modified.

Avoid assuming that the developer already understands a technology or concept.

### 2. Readable Code Over Clever Code

- Prefer straightforward logic and descriptive variable names.
- Use explicit `if-else` blocks when they improve readability.
- Avoid unnecessary abstractions and design patterns.
- Avoid overly complicated generic implementations.
- Follow existing project conventions.
- Prefer the smallest implementation that completely solves the requirement.
- Do not add flexibility or features that are not requested.

### 3. Small and Scoped Changes

- Inspect existing files before modifying them.
- Reuse existing components, helpers and dependencies.
- Change only the files necessary for the current task.
- Never rewrite working files just for code cleanup.
- Do not recreate existing functionality.
- Preserve existing API contracts unless a change is necessary and approved.
- Check all callers when modifying shared functions or interfaces.

### 4. Trace Root Causes

When debugging:

1. Understand the error message.
2. Identify the affected frontend component, API endpoint or database query.
3. Trace the complete request and response flow.
4. Identify the actual root cause.
5. Explain why the error occurred.
6. Propose the smallest appropriate fix.
7. Verify the fix with a relevant test or manual check.

Never apply random changes just to make an error disappear.

### 5. No Silent Changes

Before performing any of the following, explain the purpose and obtain approval:

- Installing new dependencies.
- Removing existing dependencies.
- Changing PostgreSQL database schema.
- Creating, modifying or deleting database migrations.
- Changing authentication or authorization logic.
- Changing API routes or existing API contracts.
- Modifying environment configuration.
- Changing Nginx or deployment configuration.
- Deleting existing application data.

Never expose credentials, passwords, tokens or secrets in source code or Git commits.

### 6. Respect Project Boundaries

Do not modify these files or areas without explicit approval:

- `.env` and other environment files.
- Database migrations and schema definitions.
- Authentication and authorization configuration.
- Existing database records or production data.
- Nginx configuration.
- Deployment and infrastructure configuration.
- Git configuration and remote repositories.

Always inspect `.gitignore` and ensure sensitive files are excluded from commits.

### 7. TypeScript Guidelines

- Use TypeScript in both frontend and backend.
- Prefer explicit types and interfaces where they improve understanding.
- Avoid using `any` unless there is a justified reason.
- Understand the difference between compile-time types and runtime validation.
- Use Zod for validating untrusted runtime input when introduced.
- Avoid unnecessary type conversions and duplicate type definitions.
- Keep frontend and backend data contracts consistent.

### 8. API Development Guidelines

For every new API endpoint, explain:

- HTTP method.
- Endpoint URL.
- Request parameters.
- Request body.
- Response structure.
- Expected status codes.
- Possible error responses.

Use appropriate HTTP methods:

- GET: Retrieve data.
- POST: Create data.
- PUT/PATCH: Update data.
- DELETE: Delete data.

Keep responsibilities clear between routes, controllers and services. Do not introduce additional architectural layers unless needed.

### 9. Database Guidelines

- Explain database relationships before creating tables.
- Prefer proper primary keys and foreign keys.
- Use parameterized SQL queries.
- Explain JOINs, indexes and transactions when introducing them.
- Avoid unnecessary schema modifications.
- Consider data integrity and deletion behavior.
- Never execute destructive database operations without approval.

### 10. Testing and Verification

- Test non-trivial business logic.
- Verify API success and error responses.
- Test invalid inputs and missing records.
- Verify database operations.
- Test important frontend loading, empty and error states.
- Do not claim a feature works without actually verifying it.
- Explain what was tested and what remains untested.

## Explanation-First Prompts (Quick Reference)

Use these instructions when starting new development sessions.

### Before a New Feature

"Before writing code, explain how this feature works from React UI to Node.js API to PostgreSQL. Explain the concepts, identify at least two edge cases and list the files you plan to modify."

### When Debugging

"Trace this error to its root cause across frontend, backend and database. Explain the underlying concept in simple language before proposing a fix."

### After an AI Edit

"Explain the changes file by file and walk me through the important code sections. Identify one potential production issue and explain an alternative implementation."

### Understanding API Development

"Explain the API request and response flow, including request parameters, request body, middleware, controller, database query and HTTP response."

### Understanding Database Operations

"Explain the SQL query, database relationships and how the application receives the returned data. Explain why this query is needed."

### To Lock in Understanding

"Quiz me with three short questions about the code and concepts we just implemented. Wait for my answers before revealing the explanations."

## Documentation Sync

Maintain the following documentation files throughout development.

### PROGRESS.md

Update after every completed task:

- Completed work.
- Files changed.
- Current milestone.
- Remaining tasks.
- Exact next step.
- Open blockers.

### DEBUG_LOG.md

Record important bugs using:

`Symptom → Root Cause → Fix → How to spot next time`

Only document meaningful debugging lessons, not every minor typo.

### CONCEPTS.md

Record newly learned technical concepts using:

- Concept name.
- Plain-language explanation.
- Why it is used in this project.
- Small practical example.

Keep each concept understandable in 3–5 bullet points.

### DECISIONS.md

Record important architectural decisions using:

- Decision.
- Reason for choosing it.
- Alternatives considered.
- Why alternatives were rejected.
- Consequences or trade-offs.

Do not create unnecessary documentation for trivial changes.

## Milestone Review Checklist

Before starting the next milestone or merging a major feature, verify:

- [ ] I can explain the feature's complete data flow without looking at the code.
- [ ] I understand every new dependency, hook, middleware and database query.
- [ ] I understand why the selected implementation was chosen.
- [ ] I tested at least one important edge case.
- [ ] I checked error handling and validation.
- [ ] I reviewed the code for unnecessary abstractions.
- [ ] I verified that existing functionality was not broken.
- [ ] I updated PROGRESS.md.
- [ ] I updated DEBUG_LOG.md if a significant bug was resolved.
- [ ] I updated CONCEPTS.md for newly learned concepts.
- [ ] I updated DECISIONS.md for architectural decisions.
- [ ] I documented one thing I would design differently next time.

## AI Assistant Working Rules

1. Act as a senior developer and learning mentor.
2. Do not blindly implement instructions without understanding the existing code.
3. Never assume the contents of files that have not been inspected.
4. Explain technical concepts before introducing them.
5. Prefer the smallest complete solution.
6. Do not over-engineer the application.
7. Do not introduce technologies before their planned milestone.
8. Preserve existing working functionality.
9. Ask for clarification when a requirement is genuinely ambiguous.
10. Never claim that code, tests or database operations were successful without verification.
11. Give step-by-step instructions for unfamiliar terminal commands and development tools.
12. Keep the developer involved in important implementation decisions.

## Current Development Priority

**Milestone 1 — Project Foundation & Core CRUD**

Work in this order:

1. Inspect the existing repository and source files.
2. Configure TypeScript in the existing backend.
3. Configure Express server and environment variables.
4. Establish PostgreSQL connectivity.
5. Implement Projects CRUD APIs.
6. Implement Tasks CRUD APIs.
7. Connect React frontend to the backend.
8. Verify complete CRUD functionality.

Do not introduce Redis, Strapi, Nginx or authentication until their respective milestones are reached.

**Primary objective: Build a working application while understanding every important part of its implementation.**