# 🧪 Cypress Playground

A tiny task-board app with a **Cypress** end-to-end test suite covering login
validation, task CRUD, filters and `localStorage` persistence — written the way
a QA engineer would test a real feature: stable `data-cy` selectors, custom
commands, and assertions on what the user actually sees.

> **Resumo em português:** um app simples de tarefas com uma suíte de testes
> E2E em Cypress — validação de login, criar/concluir/excluir tarefas, filtros
> e persistência — usando seletores `data-cy` e comandos customizados.

## What's inside

| Path | What it is |
| --- | --- |
| `app/` | The demo app (HTML/CSS/vanilla JS, no build step) |
| `server.js` | Zero-dependency static server (Node.js built-ins only) |
| `cypress/e2e/login.cy.js` | Login validation, sign in/out, session persistence |
| `cypress/e2e/tasks.cy.js` | Empty state, CRUD, filters, persistence, HTML escaping |
| `cypress/support/commands.js` | Custom commands: `cy.login()`, `cy.addTask()` |

## Test coverage highlights

- ❌ Invalid email and short password are rejected with clear messages
- ✅ Valid credentials sign in; the session survives a reload
- 📝 Tasks can be added, completed and deleted, with a live done counter
- 🔎 All / Active / Done filters show exactly the right tasks
- 💾 Tasks persist in `localStorage` across reloads
- 🛡️ HTML in a task title is escaped, never rendered

## How to run

```bash
npm install        # installs Cypress (dev dependency)
npm start          # serves the app at http://localhost:4173
```

Then, in a second terminal:

```bash
npm test           # runs the Cypress suite headlessly
npm run cy:open    # or open the Cypress runner UI
```

## Stack

Cypress · JavaScript · Node.js (built-ins only for the server) · HTML/CSS

---

*Daily practice project by [Kauan Casemiro](https://github.com/KAUZ1NNN),
built with AI assistance as part of a 30-day series of small, functional
projects. Demo login only — no real authentication, no data leaves the browser.*
