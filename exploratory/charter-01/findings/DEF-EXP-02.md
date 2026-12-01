# DEF-EXP-02 - Client Dashboard Interface Accessible After Logout

## General Information

- Project: DogTrips
- Tester: Isaac Padilla Lima
- Date: November 30, 2026
- Related scenarios: EXP-08 and EXP-09
- Testing type: Exploratory Testing
- Category: UI / Access Control
- Proposed severity: Medium
- Status: Open
- Environment: Deployed application
- Browser: Google Chrome (Incognito)

## Description

The client dashboard interface can be reopened after
logout through the authenticated navigation options
that remain visible.

## Preconditions

- The user has successfully logged in as a client.
- The user has logged out from the client dashboard.
- The token and user keys have been removed.
- The page has not been refreshed.

## Steps to Reproduce

1. Log in using a valid client account.
2. Navigate to the client dashboard.
3. Click the logout button.
4. Open Chrome DevTools and inspect Local Storage.
5. Verify that authentication information was removed.
6. Open the navigation menu without refreshing.
7. Select "Mi Panel".
8. Observe the client dashboard.
9. Inspect the Network tab.
10. Refresh the page and observe the result.

## Expected Result

A logged-out user should not be able to reopen the
client dashboard. The application should redirect
the user to the login page.

## Actual Result

The application displayed the client dashboard
interface with an empty greeting and empty pet and
package sections.

The following protected requests returned HTTP 401:

- mascotas
- reservas
- paquetes-comprados

Refreshing the page redirected the user to the login
screen and restored the guest navigation menu.

## Impact

The frontend allows access to a protected interface
without an active local authentication session.

No unauthorized access to private data was observed
because the three protected API requests were rejected.

## Evidence

![Dashboard without session](../../../evidence/exploratory/charter-01/EXP-08-dashboard-without-session.png)

![Unauthorized API requests](../../../evidence/exploratory/charter-01/EXP-09-unauthorized-api-requests.png)

![Login after refresh](../../../evidence/exploratory/charter-01/EXP-09-dashboard-refresh-after-logout.png)

## Recommendation

Ensure that protected routes validate the current
authentication state during navigation.

Handle HTTP 401 responses consistently and redirect
unauthenticated users to the login page.

Add an automated regression test covering dashboard
navigation immediately after logout.

## Additional Notes

This finding may be related to DEF-EXP-01. The exact
root cause requires further investigation by the
development team.
