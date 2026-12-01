# Charter 01 - Authentication and Session Management

## 1. General Information

- Project: DogTrips
- Team: 08
- Tester: Isaac Padilla Lima
- Date: November 30, 2026
- Testing type: Exploratory Testing
- Environment: Deployed web application
- URL: https://dogtrips.netlify.app
- Planned duration: 40 minutes

## 2. Test Charter

Explore the login process, session management, and
role-protected routes with Chrome DevTools and authorized
administrator and client test accounts to discover
unauthorized access, token management issues, session
inconsistencies, and unclear error messages.

## 3. Scope

- Login with valid and invalid credentials.
- Empty and incomplete login fields.
- Session persistence after page refresh.
- Token storage and removal.
- Logout functionality.
- Role-based access control.
- Error messages and HTTP responses.

## 4. Resources

- Google Chrome.
- Chrome DevTools: Application, Network, and Console.
- Administrator and client test accounts.
- DogTrips test plan.
- Session timer.

## 5. Testing Heuristics

### CRUD
Explore the creation, retrieval, update, and deletion
of authentication and session data.

### Selection (None/Some/All)
Explore login forms with none, some, or all required
fields completed.

### Constraints
Verify required fields, authentication rules, and
role-based access restrictions.

### Follow the Data
Observe how authentication data moves between the
login form, API response, browser storage, and UI.

## 6. Deliverables

- Exploratory session notes.
- Defect reports for confirmed findings.
- Chrome DevTools screenshots.
- Ideas for additional automated test cases.
