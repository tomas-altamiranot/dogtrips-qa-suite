# Exploratory Testing - Session 02

## 1. General Information

- Project: DogTrips
- Team: 08
- Charter: Authentication and Session Management
- Tester: Isaac Padilla Lima
- Date: December 1, 2026
- Duration: PENDING_CONFIRMATION
- Team exploratory session: 03
- Environment: Deployed web application
- URL: https://dogtrips.netlify.app
- Browser: Google Chrome (Incognito)
- Operating system: macOS
- Tools: Chrome DevTools (Network and Application)

## 2. Session Objective

Extend the previous authentication and session management
exploration by investigating additional login validation
scenarios, session synchronization across browser windows,
protected navigation after logout, administrator logout,
and switching between user roles.

This session also investigates whether previously reported
logout defects affect both client and administrator roles.

## 3. Areas Covered

- Invalid email format validation.
- Missing email validation.
- Session persistence across browser windows.
- Authentication synchronization across windows.
- Browser navigation after logout.
- Direct access to protected routes.
- Administrator session removal.
- Administrator navigation menu after logout.
- Switching between administrator and client accounts.

## 4. Testing Heuristics Applied

### CRUD

Session creation and retrieval were explored through
successful login and shared browser sessions.

Session deletion was verified by logging out from client
and administrator accounts.

Changes in authentication state were observed when
switching between administrator and client accounts.

### Selection (None/Some/All)

The login form was explored with the password completed
and the email field empty (Some), and with both required
fields completed (All).

The empty-form scenario (None) was previously covered
during Session 01.

### Constraints

Email format requirements, protected navigation,
unauthenticated dashboard access, and role-specific
authentication behavior were explored.

### Follow the Data

Authentication information was followed through browser
windows, Local Storage, API responses, navigation menus,
and client dashboards.

Particular attention was given to differences between
stored authentication data and the visible UI state.

## 5. Session Observations

| ID | Scenario | Observation | Result |
|---|---|---|---|
| EXP-11 | Invalid email format | Browser validation identified the missing @ symbol and prevented submission. No login API request was observed. | PASS |
| EXP-12 | Password only | Browser validation identified the empty email field and prevented submission. | PASS |
| EXP-13 | Session across browser windows | Both incognito windows displayed the authenticated client dashboard within the same browser context. | PASS |
| EXP-14 | Logout from one browser window | Local Storage was cleared in both windows, but the second window continued displaying previously loaded client information. | FAIL |
| EXP-15 | Refresh second window after logout | Refreshing the second window restored the login screen and removed the authenticated dashboard from view. | PASS |
| EXP-16 | Browser Back after logout | The browser returned to the homepage with guest navigation options. Previously authenticated information was not displayed. | PASS |
| EXP-17 | Direct dashboard access without session | Direct navigation to the client dashboard displayed the login page. No protected API requests were observed. | PASS |
| EXP-18 | Administrator logout | Authentication keys were removed from Local Storage, and the login page was displayed. | PASS |
| EXP-19 | Administrator navigation after logout | The navigation menu continued displaying Mi Panel and Cerrar Sesion despite Local Storage being empty. | FAIL |
| EXP-20 | Switch from administrator to client | Client login returned HTTP 200 in 618 ms and displayed the expected client dashboard. No administrative interface was visible. | PASS |

## 6. Findings

### DEF-EXP-03 - Cross-window session state remains stale after logout

Logging out from one browser window removed the token
and user keys from shared Local Storage.

However, a second open window continued displaying the
previously loaded client dashboard, including the client
greeting, pet information, and package information.

Refreshing the second window restored the login screen.

Proposed severity: Medium.

This observation confirms a frontend session
synchronization issue. It does not establish that new
protected data can be retrieved after logout.

Full defect report: [DEF-EXP-03](findings/DEF-EXP-03.md)

### DEF-EXP-01 - Reproduction with administrator role

The navigation menu defect previously documented during
Session 01 was reproduced using an administrator account.

After logout, Local Storage was empty and the login
screen was displayed. Nevertheless, the navigation menu
continued showing authenticated options.

This extends the observed scope of the existing defect
to both client and administrator accounts.

Proposed severity: Medium.

Existing defect report: [DEF-EXP-01](findings/DEF-EXP-01.md)

## 7. Questions

- Should logout immediately synchronize the authentication
  state across all open browser windows?
- Should previously loaded client information be cleared
  when authentication storage is removed?
- Do expired tokens produce similar frontend behavior?
- Is the navigation menu subscribed to authentication
  state changes?
- Does the backend invalidate issued tokens after logout?

The backend token invalidation mechanism was not
verified during this session.

## 8. Ideas for Additional Automated Tests

- Cypress: verify that invalid email formats prevent
  login requests.
- Cypress: verify that the email field is required.
- UI integration: verify session synchronization between
  browser windows after logout.
- Cypress: verify direct protected navigation without
  authentication.
- Cypress: verify that administrator logout immediately
  restores guest navigation options.
- Cypress: verify that switching from administrator to
  client displays the correct role-specific dashboard.
- API: investigate token expiration and revocation
  requirements in an authorized test environment.

## 9. Evidence

Evidence directory:

evidence/exploratory/charter-01/session-02/

| Evidence | Description |
|---|---|
| EXP-11-invalid-email-format.png | Invalid email format validation |
| EXP-12-password-only.png | Required email validation |
| EXP-13-session-across-tabs.png | Shared authentication across windows |
| EXP-14-logout-across-tabs.png | Stale dashboard after cross-window logout |
| EXP-15-refresh-after-logout-second-window.png | Login restored after refresh |
| EXP-16-browser-back-after-logout.png | Guest navigation after browser Back |
| EXP-17-direct-dashboard-without-session.png | Protected route redirects to login |
| EXP-18-admin-logout-storage.png | Administrator authentication removed |
| EXP-19-admin-navbar-after-logout.png | Existing navbar defect reproduced |
| EXP-20-admin-to-client-switch.png | Successful role transition |

## 10. Session Summary

- Scenarios executed: 10.
- Passed: 8.
- Failed: 2.
- Additional finding documented: 1.
- Existing defect reproduced: 1.
- Screenshots collected: 10.

The application correctly handled additional login
validation scenarios, direct protected navigation,
administrator authentication removal, and switching
between user roles.

However, session synchronization remained inconsistent
across browser windows. The previously reported
navigation menu defect was also reproduced with the
administrator role.

The observations were obtained through manual testing
of the deployed application. Root causes were not
confirmed through source code inspection.

## 11. Consolidated Charter 01 Results

| Metric | Session 01 | Session 02 | Total |
|---|---|---|---|
| Scenarios executed | 10 | 10 | 20 |
| Passed | 9 | 8 | 17 |
| Failed | 1 | 2 | 3 |
| Screenshots | 14 | 10 | 24 |

Three findings have been documented under Charter 01.
The existing navigation defect was reproduced in the
second session and is not counted as an additional
independent finding.
