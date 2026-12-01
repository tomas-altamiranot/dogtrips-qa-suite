# DEF-EXP-01 - Navigation Menu Remains Authenticated After Logout

## General Information

- Project: DogTrips
- Tester: Isaac Padilla Lima
- Date: November 30, 2026
- Related scenario: EXP-08
- Testing type: Exploratory Testing
- Category: UI / Session Management
- Proposed severity: Medium
- Status: Reproduced
- Environment: Deployed application
- Browser: Google Chrome (Incognito)

## Description

After a successful logout, the application removes
the authentication token and user information from
Local Storage but continues displaying authenticated
options in the navigation menu.

## Preconditions

- The user is authenticated with a valid client account.
- The client dashboard is displayed.

## Steps to Reproduce

1. Log in using a valid client account.
2. Navigate to the client dashboard.
3. Open Chrome DevTools.
4. Select Application and inspect Local Storage.
5. Click the logout button.
6. Verify that the token and user keys are removed.
7. Open the navigation menu without refreshing the page.
8. Observe the available navigation options.

## Expected Result

The navigation menu should immediately display guest
options after logout. Authenticated options should
no longer be visible.

## Actual Result

The navigation menu continued displaying "Mi Panel"
and "Cerrar Sesion" despite Local Storage being empty.

Refreshing the page restored the expected guest menu.

## Impact

The interface incorrectly represents the authentication
state and may confuse users after logout.

## Evidence

![Local Storage after logout](../../../evidence/exploratory/charter-01/EXP-08-logout-token-removal.png)

![Navigation menu after logout](../../../evidence/exploratory/charter-01/EXP-08-navbar-after-logout.png)

![Navigation menu after refresh](../../../evidence/exploratory/charter-01/EXP-09-dashboard-refresh-after-logout.png)

## Recommendation

Synchronize the navigation menu with the authentication
state immediately after logout.

Add an automated UI test to verify that authenticated
navigation options disappear without a page refresh.

## Additional Notes

This behavior reproduces a previously reported UI defect.
The underlying source code was not inspected during
this exploratory session.
