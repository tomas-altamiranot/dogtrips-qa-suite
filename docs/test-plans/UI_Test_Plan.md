# UI Test Plan — DogTrips

Cypress 16 · Page Object Model in `cypress/pages` · `data-cy` selectors · fixtures, custom commands and a factory · `cy.intercept()` as spy and stub. Known defects DEF-UI-01 and DEF-UI-02 are in `cypress/e2e/known-defects`.

## Smoke

| ID | Title | Case type | Technique | Preconditions & test data | Steps / Request | Expected result | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| UI-SM-01 | Home page loads with its navigation | Positive | EP | Front end running | cy.visit("/") | Services, Meet & Greet and Login links visible | High | Pass |
| UI-SM-02 | Client with valid credentials reaches the dashboard | Positive | EP | Client credentials via cy.env() | LoginPage.loginAs(email, password) | POST login 200, URL /client-dashboard, greeting "Hola" | High | Pass |
| UI-SM-03 | Wrong credentials show an error message | Negative | EP | Client email + wrong password | LoginPage.loginAs(email, "incorrecta-123") | 401, alert "Credenciales incorrectas", stays on /login | High | Pass |
| UI-SM-04 | Private route without a session redirects to login | Negative | State Transition | No session | cy.visit("/client-dashboard") | Redirects to /login | High | Pass |

## Regression

| ID | Title | Case type | Technique | Preconditions & test data | Steps / Request | Expected result | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| UI-RG-01 | Admin reaches the admin dashboard with all tabs | Positive | Decision Table (role x route) | Admin credentials | Login as admin | /admin-dashboard, title and 5 tabs visible | High | Pass |
| UI-RG-02 | Client cannot open the admin dashboard | Negative | Decision Table | cy.loginByApi("client") | cy.visit("/admin-dashboard") | Redirects to / | High | Pass |
| UI-RG-03 | Empty fields do not submit the form | Edge | BVA | Login page | Click Entrar with empty fields | Input invalid, 0 requests (@login.all) | Medium | Pass |
| UI-RG-04 | Invalid email format is blocked | Negative | EP | "correo-sin-arroba" | Fill and submit | Browser validation message, 0 requests | Medium | Pass |
| UI-RG-05 | Invalid login (data-driven, 3 fixture rows) | Negative | EP | fixtures/invalidLogins.json | Login per row | 401 and the row message | High | Pass |
| UI-RG-06 | Network failure shows an error | Negative | Error guessing | cy.intercept login with forceNetworkError | Login with valid credentials | Alert "Error de red..." | Medium | Pass |
| UI-RG-07 | Logout from the navbar clears the token | Positive | State Transition | cy.loginByApi("client") | Click Cerrar Sesión (navbar), revisit /client-dashboard | Login link visible, token removed, redirect to /login | High | Pass |
| UI-RG-08 | Meet & Greet submission (data-driven, 3 fixture rows) | Positive | EP | fixtures/prospects.json + buildProspect factory; POST stubbed 201 | Fill and submit per row | Correct request body, success message, form cleared | High | Pass |
| UI-RG-09 | Server error shows its message | Negative | Error guessing | POST /api/contactos stubbed 500 | Fill and submit | Error alert with the server message, no success | Medium | Pass |
| UI-RG-10 | A missing required field blocks submission | Negative | Selection (some) | buildProspect({mascotaRaza: ""}) | Fill and submit | valueMissing, 0 requests | Medium | Pass |
| UI-RG-11 | 255-character owner name is accepted | Edge | BVA | Owner name of 255 chars; POST stubbed 201 | Fill and submit | Body keeps 255 chars, success shown | Low | Pass |
| UI-RG-12 | Catalog shows one card per package from the API | Positive | Follow the data | Real GET /api/paquetes (spy) | cy.visit("/servicios") | Cards = packages in the response | High | Pass |
| UI-RG-13 | Fixture data renders title, price and trips | Positive | EP | GET /api/paquetes stubbed with packages.json | cy.visit("/servicios") | 3 cards, "$900 MXN", "5 viajes", "1 viaje" | Medium | Pass |
| UI-RG-14 | Empty catalog renders without breaking | Edge | Selection (none) | GET /api/paquetes stubbed with [] | cy.visit("/servicios") | 0 cards, page title visible | Low | Pass |
| UI-RG-15 | Sign-up without an approved Meet & Greet | Negative | Decision Table | New email | Fill /registro and submit | 401, error mentions Meet & Greet | High | Pass |
| UI-RG-16 | Client dashboard lists the pets from the API | Positive | Follow the data | cy.loginByApi("client") | cy.visit("/client-dashboard") | Greeting with the name; pet cards = API pets | Medium | Pass |
