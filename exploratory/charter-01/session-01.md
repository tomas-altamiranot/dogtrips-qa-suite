# Exploratory Testing - Session 01

## 1. General Information

- Project: DogTrips
- Team: 08
- Charter: Authentication and Session Management
- Tester: Isaac Padilla Lima
- Date: November 30, 2026
- Duration: 40 minutes
- Environment: Deployed web application
- URL: https://dogtrips.netlify.app
- Browser: Google Chrome (Incognito)
- Operating system: macOS
- Tools: Chrome DevTools (Network, Console, Application)

## 2. Session Objective

Explore the authentication process, session persistence,
logout functionality, and role-protected routes to
identify unexpected behaviors, authorization issues,
token management problems, and unclear error messages.

## 3. Areas Covered

- Login form validation.
- Valid and invalid credentials.
- Client and administrator authentication.
- HTTP status codes and error messages.
- Token and user information in Local Storage.
- Session persistence after page refresh.
- Role-based navigation restrictions.
- Logout and session removal.
- Protected dashboard navigation after logout.

## 4. Testing Heuristics Applied

### CRUD

Session creation and retrieval were explored by logging
in and inspecting Local Storage. Session persistence
and state changes were observed during navigation and
refresh. Deletion was verified after logout.

Direct modification of the token was not performed.

### Selection (None/Some/All)

The login form was tested with both fields empty,
only the email field completed, and both fields
completed with valid credentials.

### Constraints

Authentication requirements and role-based restrictions
were explored using invalid credentials, client access
to the administrator route, and navigation after logout.

### Follow the Data

Authentication and session behavior were followed
through the login form, HTTP responses, Local Storage,
navigation menu, and dashboard requests.

## 5. Session Observations

| ID | Scenario | Observation | Result |
|---|---|---|---|
| EXP-01 | Empty login fields | Browser validation prevented submission. No login API request was observed. | PASS |
| EXP-02 | Email only | Password field validation prevented submission. No API request was observed. | PASS |
| EXP-03 | Incorrect password | API returned HTTP 401 and the UI displayed "Credenciales incorrectas". Response time was 900 ms. | PASS |
| EXP-04 | Valid client login | Login returned HTTP 200 in 815 ms. The client dashboard displayed pet and package information. | PASS |
| EXP-05 | Token storage inspection | The token and user keys were present in Local Storage after login. | PASS |
| EXP-06 | Session persistence | The client remained authenticated after refreshing. Both Local Storage keys persisted. | PASS |
| EXP-07 | Role-protected navigation | Attempting to access the administrator dashboard as a client redirected the user to the homepage. | PASS |
| EXP-08 | Logout and token removal | Local Storage was cleared, but the navigation menu retained authenticated options and allowed access to an empty client dashboard. | FAIL |
| EXP-09 | Protected navigation after logout | Three protected API requests returned HTTP 401. Refreshing restored the login page and guest navigation menu. | PASS |
| EXP-10 | Valid administrator login | Login returned HTTP 200 in 643 ms and the administrator dashboard was displayed. | PASS |

## 6. Findings

### Finding 01 - Stale navigation menu after logout

The navigation menu continued displaying authenticated
options after the token and user keys were removed.

This reproduces a previously reported UI defect.

Proposed severity: Medium.

### Finding 02 - Client dashboard interface accessible after logout

The client dashboard interface could be opened after
logout through the stale navigation menu.

The dashboard displayed empty sections. Requests for
pets, reservations, and purchased packages returned
HTTP 401 Unauthorized.

No unauthorized access to private data was observed.

Proposed severity: Medium.

Both findings may be related to inconsistent frontend
authentication state. The root cause was not verified
through source code inspection.

## 7. Questions and Further Test Ideas

- Does the logout issue also occur for administrators?
- Does the session state remain consistent across
  multiple browser tabs?
- How does the application handle an expired or
  invalid token?
- Should the application automatically redirect users
  when protected API requests return HTTP 401?
- Can Cypress verify that the navigation menu updates
  immediately after logout?
- Can Cypress verify that a logged-out user cannot
  reopen the client dashboard without authenticating?

## 8. Evidence

Evidence directory:

evidence/exploratory/charter-01/

| Evidence | Description |
|---|---|
| EXP-01-empty-fields.png | Required field validation |
| EXP-02-email-only.png | Missing password validation |
| EXP-03-invalid-password.png | HTTP 401 and UI error |
| EXP-03-console-error.png | Console HTTP 401 error |
| EXP-04-valid-client-login.png | Successful client authentication |
| EXP-05-local-storage-token.png | Authentication storage |
| EXP-06-session-persistence.png | Session after refresh |
| EXP-07-role-protected-navigation.png | Client redirected to homepage |
| EXP-08-logout-token-removal.png | Empty Local Storage after logout |
| EXP-08-navbar-after-logout.png | Stale authenticated menu |
| EXP-08-dashboard-without-session.png | Empty dashboard without session |
| EXP-09-unauthorized-api-requests.png | Three HTTP 401 responses |
| EXP-09-dashboard-refresh-after-logout.png | Login restored after refresh |
| EXP-10-valid-admin-login.png | Successful administrator authentication |

## 9. Session Summary

- Duration: 40 minutes.
- Scenarios executed: 10.
- Passed: 9.
- Failed: 1.
- Findings documented: 2.
- Screenshots collected: 14.
- Heuristics applied: CRUD, Selection, Constraints,
  and Follow the Data.

The application correctly handled required fields,
invalid credentials, valid authentication, and the
tested client-to-administrator navigation restriction.

However, logout revealed inconsistencies between
browser storage and the frontend authentication state.

The three protected API requests observed after logout
were correctly rejected. The frontend required a page
refresh to restore the expected unauthenticated state.

The session observations were recorded from manual
testing of the deployed application.
