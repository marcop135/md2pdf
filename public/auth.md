# Authentication

Markdown to PDF does **not** require authentication.

- No user accounts
- No API keys
- No OAuth or OpenID Connect
- No hosted MCP server

Use Playwright, Playwriter or another browser driver to call `window.md2pdf` in the editor. See [the quick start](/for-agents.html), [browser instructions](/llms.txt) and [skills index](/.well-known/agent-skills/index.json).

The [OpenAPI document](/openapi.json) describes public GET requests, not a conversion endpoint. The [ARD catalog](/.well-known/ard.json) and [AI catalog](/.well-known/ai-catalog.json) list the same resources.
