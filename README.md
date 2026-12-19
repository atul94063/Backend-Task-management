# Task Management

## Project Structure

```text
task-management/
├── AGENTS.md              # Root rules, teach-mode, and full-stack overview
├── docs/
│   ├── DECISIONS.md       # ADRs (e.g., why you chose your backend/DB setup)
│   ├── PROGRESS.md        # Session handoff log & milestone checklist
│   ├── DEBUG_LOG.md       # Symptom -> root cause -> fix history
│   └── CONCEPTS.md        # Mental-model notes as you learn
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/      # API calls to backend
│       ├── types/
│       └── package.json
├── backend/
│   └── src/
│       ├── routes/
│       ├── controllers/
│       ├── services/      # Business logic
│       ├── config/
│       ├── server.ts
│       └── package.json
├── README.md
└── .gitignore
```