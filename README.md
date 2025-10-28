# Cypress Simple POM

This repository contains a small Cypress test project using a Page Object Model (POM) under `cypress/pages`. The application under test was created with Lovable and is available online `https://pamper-paws-planner.lovable.app/`.

## Prerequisites
- Node.js and npm installed (LTS recommended). Verify with:

```cmd
node -v
npm -v
```

## Install dependencies
From the project root (where `package.json` lives):

```cmd
npm install
```

(You can use `npm ci` if you have a `package-lock.json` and want a clean, reproducible install.)

## Run Cypress (interactive)
To open the Cypress Test Runner (interactive GUI):

```cmd
npx cypress open
```

This will launch the Cypress desktop app where you can click a spec to run it in a browser.

## Run Cypress (headless)
To run tests in headless mode (CI friendly):

```cmd
npx cypress run
```

Run a single spec file:

```cmd
npx cypress run --spec "cypress/e2e/appointments_booking.cy.js"
```

Run with a specific browser (example: Chrome):

```cmd
npx cypress run --browser chrome
```

## Add convenience npm scripts
The project already includes npm scripts in `package.json` so you can run Cypress with short commands.

Current scripts added to the project:

```json
"scripts": {
  "cypress:open": "cypress open",
  "cypress:run": "cypress run",
  "run:spec": "cypress run --spec \"cypress/e2e/appointments_booking.cy.js\"",
  "test": "npm run cypress:run"
}
```

Use them from the project root (Windows `cmd.exe`):

```cmd
npm install
npm run cypress:open    # open interactive Test Runner
npm run cypress:run     # run all specs headless
npm run run:spec        # run the single spec: cypress/e2e/appointments_booking.cy.js
npm test                # alias for running headless
```

## Notes & Troubleshooting
- If `npx cypress open` fails, ensure Node version is supported by the Cypress version in `devDependencies`.
- On Windows, if you encounter permission or path issues, try running the command prompt as Administrator.
- If a test cannot find elements, confirm selectors (e.g., `data-cy` attributes) exist in the app and that the app is reachable (use `cy.visit('/')` with correct baseUrl/config).

## Project layout (high level)
- `cypress/e2e/` - test specs
- `cypress/pages/` - page objects used in tests
- `cypress/fixtures/` - test data
- `cypress/support/` - custom commands and support configuration
