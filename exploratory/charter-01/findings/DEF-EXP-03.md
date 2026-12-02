# DEF-EXP-03 - Cross-Window Session State Remains Stale After Logout

## General Information

- Project: DogTrips
- Tester: Isaac Padilla Lima
- Date: December 1, 2026
- Related scenarios: EXP-13, EXP-14 and EXP-15
- Testing type: Exploratory Testing
- Category: UI / Session Management
- Proposed severity: Medium
- Status: Open
- Environment: Deployed application
- Browser: Google Chrome (Incognito)

## Description

When the same authenticated client session is open in
two browser windows, logging out from one window
removes the authentication information from shared
Local Storage.

However, the second window continues displaying
previously loaded authenticated client information.

## Preconditions

- A valid client test account is available.
- Two Chrome incognito windows share the same browser
  context.
- Both windows display the authenticated client dashboard.

## Steps to Reproduce

1. Log in using a valid client test account.
2. Open the client dashboard.
3. Open a second incognito window within the same
   browser context.
4. Navigate to the client dashboard in the second window.
5. Confirm that both windows display the client dashboard.
6. Open Chrome DevTools in both windows.
7. Select Application and inspect Local Storage.
8. Log out from the first window.
9. Observe Local Storage in both windows.
10. Observe the client dashboard in the second window
    without refreshing.
11. Refresh the second window.

## Expected Result

Logging out should synchronize the authentication
state across open browser windows.

Previously authenticated content should no longer be
displayed after the session is removed.

## Actual Result

The first window redirected the user to the login page.

The token and user keys were removed from Local Storage
in both windows.

The second window continued displaying the client
greeting, pet information, and package information.

After refreshing the second window, the application
displayed the login page.

## Impact

Previously loaded client information remains visible
in another browser window after logout.

This can create privacy concerns, particularly when
a browser is used on a shared device.

The session synchronization issue can also confuse
users about whether they are still authenticated.

Access to newly retrieved protected data was not
demonstrated during this scenario.

## Evidence

### Authenticated session across browser windows

![Shared session](../../../evidence/exploratory/charter-01/session-02/EXP-13-session-across-tabs.png)

### Session removed but dashboard remains visible

![Cross-window logout defect](../../../evidence/exploratory/charter-01/session-02/EXP-14-logout-across-tabs.png)

### Login screen restored after refresh

![Login after refresh](../../../evidence/exploratory/charter-01/session-02/EXP-15-refresh-after-logout-second-window.png)

## Recommendation

Synchronize authentication state across browser windows
when logout occurs.

Clear previously loaded authenticated information
when the session is removed.

Redirect affected windows to the login page without
requiring a manual refresh.

Add an automated UI integration test covering
cross-window logout synchronization.

## Additional Notes

This finding may be related to DEF-EXP-01 and
DEF-EXP-02 from the first exploratory session.

The exact root cause and backend token invalidation
behavior require further investigation.
