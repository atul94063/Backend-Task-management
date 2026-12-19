# DECISIONS.md — Architectural Choices & Trade-offs

> Rule: Record decisions once so future sessions respect them. Mark old ones as `Superseded` instead of deleting them.

## ADR-001: Use PostgreSQL as the Primary Application Database
- **Date:** 2026-12-19
- **Status:** Accepted
- **Context:** The application needs a relational database to manage users, workspaces, projects, tasks, assignments and comments. These entities have relationships and require data consistency.
- **Decision:** Use PostgreSQL as the primary database for transactional application data. Use the existing Node.js `pg` package to communicate with PostgreSQL.
- **Alternatives rejected:**
  - **MongoDB:** A relational database is a better fit for the application's structured relationships and transactional requirements.
  - **MySQL:** A viable alternative, but PostgreSQL has already been selected for this project.
- **Trade-off accepted:** Requires understanding SQL, relationships, joins, constraints and database migrations.

## ADR-002: Use React.js with TypeScript for the Frontend
- **Date:** 2026-12-19
- **Status:** Accepted
- **Context:** The application needs an interactive interface for managing projects, tasks, dashboards and user interactions. Type safety will also help maintain the application as it grows.
- **Decision:** Use React.js with TypeScript for frontend development.
- **Alternatives rejected:**
  - **Plain JavaScript:** Less compile-time type checking and fewer safeguards as the application grows.
  - **Angular:** Not selected because React.js is the chosen frontend technology for this project.
- **Trade-off accepted:** Requires understanding TypeScript types, interfaces and React component typing.

## ADR-003: Use Node.js with Express.js for the Custom Backend
- **Date:** 2026-12-19
- **Status:** Accepted
- **Context:** The application requires REST APIs to handle business logic, communicate with PostgreSQL and serve the React frontend.
- **Decision:** Use Node.js, TypeScript and Express.js for the custom backend. Reuse the existing Express and PostgreSQL dependencies.
- **Alternatives rejected:**
  - **Spring Boot:** A suitable backend framework, but it would introduce a separate Java backend stack when Node.js is already selected.
  - **Fastify:** A viable Node.js alternative, but replacing the existing Express setup is unnecessary.
- **Trade-off accepted:** Requires understanding Express middleware, routing, asynchronous operations and error handling.

## ADR-004: Use Strapi as a Separate Headless CMS
- **Date:** 2026-12-19
- **Status:** Accepted
- **Context:** The application needs manageable content such as FAQs, announcements, help articles and reusable project templates.
- **Decision:** Use a separate Strapi application for CMS-managed content. The custom Node.js backend will continue handling transactional application logic.
- **Alternatives rejected:**
  - **Build a custom CMS inside the React application:** Adds unnecessary administrative functionality to the application.
  - **Store all CMS content directly in the custom backend:** Would require implementing and maintaining additional content-management functionality.
- **Trade-off accepted:** Introduces another application to configure, maintain and integrate. CMS content and transactional data must have clearly defined ownership.

## ADR-005: Use Redis for Application Caching
- **Date:** 2026-12-19
- **Status:** Accepted
- **Context:** Frequently requested project information and dashboard statistics may result in repeated PostgreSQL queries.
- **Decision:** Introduce Redis as a caching layer for frequently accessed data. Use cache expiration (TTL) and invalidate affected entries when underlying data changes.
- **Alternatives rejected:**
  - **Fetch everything directly from PostgreSQL:** Simpler initially, but repeated queries can increase database load.
  - **Use in-memory Node.js caching:** Cache would be local to a single application process and would not be shared across multiple instances.
- **Trade-off accepted:** Adds cache-management complexity. Incorrect invalidation can return stale information. PostgreSQL remains the source of truth.

## ADR-006: Use Nginx as a Reverse Proxy
- **Date:** 2026-12-19
- **Status:** Accepted
- **Context:** The application will have separate frontend, backend and CMS services. A consistent entry point is useful for routing incoming requests.
- **Decision:** Use Nginx to serve frontend assets and route API requests to the appropriate backend service.
- **Alternatives rejected:**
  - **Expose every service independently:** Requires users and clients to interact with multiple service addresses and ports.
  - **Use Node.js as the static file server and reverse proxy:** Possible, but Nginx provides a dedicated solution for this responsibility.
- **Trade-off accepted:** Introduces additional configuration and requires understanding reverse proxying, ports, upstream services and deployment networking.

## ADR-007: Use Zod for Runtime Data Validation
- **Date:** 2026-12-19
- **Status:** Accepted
- **Context:** TypeScript types are not sufficient to validate untrusted data received from HTTP requests because TypeScript checks are removed at runtime.
- **Decision:** Use Zod to validate incoming API request data and frontend form inputs.
- **Alternatives rejected:**
  - **TypeScript interfaces alone:** They do not validate incoming JSON at runtime.
  - **Manual validation:** Can lead to repeated validation logic across endpoints.
- **Trade-off accepted:** Requires maintaining validation schemas. Some schemas may need to be shared or kept consistent between frontend and backend.

## ADR-008: Build the Application Incrementally
- **Date:** 2026-12-19
- **Status:** Accepted
- **Context:** The project is intended as a learning-focused full-stack application. Introducing all technologies simultaneously would make debugging and understanding data flow more difficult.
- **Decision:** Implement the application in milestones:
  1. Core CRUD using React, TypeScript, Node.js, Express and PostgreSQL.
  2. Zod validation and authentication.
  3. Redis caching.
  4. Strapi CMS integration.
  5. Nginx configuration and deployment.
- **Alternatives rejected:**
  - **Implement the complete architecture immediately:** Increases complexity before the core application is working.
  - **Build everything as separate microservices:** Unnecessary for the initial application scope.
- **Trade-off accepted:** Some infrastructure capabilities will be introduced later rather than being available in the first working version.

## ADR-009: Keep PostgreSQL as the Source of Truth
- **Date:** 2026-12-19
- **Status:** Accepted
- **Context:** Introducing Redis and Strapi creates multiple data stores. The application needs clear ownership to prevent conflicting or duplicated business data.
- **Decision:** PostgreSQL owns transactional data such as users, workspaces, projects, tasks and comments. Redis stores temporary cached copies. Strapi owns CMS-managed content.
- **Alternatives rejected:**
  - **Store transactional data in Redis:** Redis is intended for caching, not as the primary source of truth for this application.
  - **Duplicate project and task data in Strapi:** Creates synchronization and consistency problems.
- **Trade-off accepted:** Data may need to be retrieved from multiple services when displaying combined application and CMS content.

---

## Pending Architectural Decisions

The following details have not been finalized and must be evaluated during implementation:

- Authentication strategy and JWT storage.
- PostgreSQL migration strategy.
- Database connection pooling configuration.
- API error-response format.
- Frontend state management approach.
- Redis key naming and invalidation strategy.
- Strapi authentication and API access permissions.
- Production hosting and deployment environment.

Do not treat these pending items as accepted architectural decisions until they are discussed and documented.

---

## Decision Maintenance Rules

1. Create a new ADR when making an important architectural choice.
2. Never silently change an accepted decision.
3. Mark an outdated decision as `Superseded by ADR-XXX`.
4. Explain the reason for changing an existing decision.
5. Avoid recording minor implementation details as architectural decisions.
6. Keep decisions consistent with `AGENTS.md` and `PROGRESS.md`.
