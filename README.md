# DogTrips QA Suite — Pyramid-Driven Quality

Software Quality · Ordinary Project · Period 202660 · Group 1 · **Team 08**

| Member | Main contribution |
|---|---|
| Tomás Altamirano | Strategy, test plans, unit, API and UI automation |
| Isaac Padilla | Exploratory testing — Charter 1 (login, sessions, roles) |
| Stephanie Bayona | Exploratory testing — Charter 2 (onboarding flow) |

## System under test

**DogTrips** is a platform for dog walks and excursions: an owner requests a *Meet & Greet*, an admin approves it, and only then can the owner sign up, buy packages and manage pets.

| Layer | Stack | Local | Deployed |
|---|---|---|---|
| Front end | React 19 + Vite 7 | http://localhost:5173 | https://dogtrips.netlify.app |
| REST API | Node + Express 5 + JWT | http://localhost:5000 | https://backend-dogtrips-1.onrender.com |
| Database | MongoDB Atlas (Mongoose 9) | — | — |

SUT repositories: [backend_dogTrips](https://github.com/tomas-altamiranot/backend_dogTrips) · [frontend_dogTrips](https://github.com/tomas-altamiranot/frontend_dogTrips)

## Repository structure

```
README.md
docs/            Project_Document.pdf, Test_Plans.xlsx, Presentation.pdf, test-plans/*.md
unit-jest/       Jest project: src/ (modules under test), __tests__/{smoke,regression,fixtures}
api-postman/     Postman collection, environments, data/weights.csv, newman-report/
ui-cypress/      Cypress project: cypress/e2e/{smoke,regression,known-defects}, cypress/pages (POM)
exploratory/     Charters, session notes and bug reports
evidence/        Screenshots of the test runs
```

## Prerequisites

- Node.js 20+ (tested with v24.13.0) and npm
- For API and UI tests, the SUT running locally:
  ```bash
  # back end (needs its own .env with MONGO_URI and JWT_SECRET)
  cd backend_dogTrips && npm install && npm start          # http://localhost:5000
  # front end (.env with VITE_API_URL=http://localhost:5000)
  cd frontend_dogTrips && npm install && npm run dev       # http://localhost:5173
  ```
- Test account credentials are **not** in this repository. Copy the example files and fill them in:
  - `api-postman/.env.example` → `api-postman/.env`
  - `ui-cypress/cypress.env.example.json` → `ui-cypress/cypress.env.json`

## Unit tests (Jest)

```bash
cd unit-jest
npm install
npm test                  # all suites
npm run test:smoke
npm run test:regression
npm run test:coverage     # coverage report (threshold 70% statements)
```

## API tests (Postman + Newman)

```bash
cd api-postman
npm install
npm run test:smoke        # folder "01 Smoke"
npm run test:regression   # folder "02 Regression" (POISED)
npm run test:data         # folder "03 Data-driven (CSV weight)" with -d data/weights.csv
npm run test:defects      # folder "04 Known defects" (fails on purpose: one check per open defect)
```

`run-newman.js` is equivalent to:
```bash
newman run DogTrips_API.postman_collection.json -e environments/local.postman_environment.json \
  --folder "01 Smoke" --env-var adminPassword=<...> -r cli,htmlextra
```
HTML reports are written to `newman-report/`. Pass `render` as a second argument (`node run-newman.js smoke render`) to target the deployed API.

To use the collection in Postman: import the collection and `environments/local.postman_environment.json`, then set `adminPassword` and `clientPassword` in the environment's *Current value*.

## UI tests (Cypress)

```bash
cd ui-cypress
npm install
npm run test:smoke        # headless
npm run test:regression
npm run test:defects      # fails on purpose: one test per open UI defect
npm run cy:open           # interactive mode
npm run netlify:smoke     # same suite against the deployed site
```

## Known defects

Eight open defects were found (DEF-01, DEF-02 … DEF-06, DEF-UI-01, DEF-UI-02). They are documented in the *Defects* sheet of `docs/Test_Plans.xlsx` and in `docs/test-plans/Defects.md`.

## AI usage

Generative AI was used in this project as described in the AI Usage Declaration (Section 9 of `docs/Project_Document.pdf`).
