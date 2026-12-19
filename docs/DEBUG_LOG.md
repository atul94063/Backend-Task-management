## `DEBUG_LOG.md`
This builds full-stack tracing instincts. Instead of just letting the AI patch an error, record the path from symptom to root cause.

```markdown
# DEBUG_LOG.md — Root-Cause History

> Rule: Log every non-obvious bug so you (and the AI) never repeat the same mistake twice.

## [YYYY-MM-DD] — [Short Bug Title]
- **Layer(s) involved:** [UI / API / Auth / DB / Config]
- **Symptom:** [Exact error message or unexpected behaviour]
- **Root cause:** [Why it actually happened—trace past the surface error]
- **Fix applied:** [What changed and in which file(s)]
- **How to spot it next time:** [1-line clue or check to run first]