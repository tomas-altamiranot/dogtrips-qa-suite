# Session 01 – Charter 2

| Field | Value |
|---|---|
| Tester | Stephanie Bayona |
| Date | 2026-11-30 |
| Start / End time | 21:15 – 21:45 (America/Merida) |
| Duration | 30 min |
| Charter | [Charter 2](charter.md) |
| Tools | Chrome DevTools: Network (Preserve log), Device toolbar, Accessibility |

## Areas covered
- [x] Meet & Greet form
- [x] Leads tab (admin approval)
- [x] Registration
- [x] Client panel
- [x] Mobile view and accessibility check

## Heuristics applied
| Heuristic | Where / how it was applied |
|---|---|
| CRUD | Created a lead (POST `contactos` → 201), read it in the Leads tab, updated its status to *Aprobado* (PUT `estatus` → 200), tried to approve it again, created a user (POST `registrar` → 201) and tried to create the same user again (400). |
| Selection (none / some / all) | Submitted the Meet & Greet form with no fields filled (none), with only the owner data filled and the pet data empty (some), and with all fields filled (all). |
| Constraints | Email without "@", phone with letters, a pet birth date 5 days before the test (the page states dogs must be at least 12 weeks old), registration with a non-approved email, duplicate registration. |
| Follow the Data | Tracked the test data "Stephanie Test / steph.test01@gmail.com / Tobby" from the form payload → API response → Leads table → registration response → client panel. |

## Session log (what I did and what I observed)
| Time | Action | Observation |
|---|---|---|
| 21:15 | Opened the site, DevTools → Network with Preserve log enabled. | Page loaded after the server woke up. |
| 21:17 | Submitted the Meet & Greet form with all fields filled (owner "Stephanie Test", pet "Tobby", Pastor Alemán, birth date 25/11/2026). | POST `contactos` → **201 Created**. Success message shown. Payload and response data match; lead saved with `estatus: "Pendiente"`. |
| 21:19 | Reviewed the response of the lead. | Pet birth date `2026-11-25` (5 days old) was accepted, although the page says dogs must be at least 12 weeks old. → **F-01** |
| 21:20 | Submitted the empty form. | Browser native validation "Completa este campo". No request sent. |
| 21:21 | Entered an email without "@" (caro01gmail.com). | Browser validation blocks the submit ("Incluye un signo @…"). |
| 21:23 | Logged in as admin → Leads tab. | The new lead appears as *Pendiente* with **Aprobar** and **Borrar** buttons. Data matches the form. The table also contains many automated test leads ("QA Automation", "Defecto QA"). |
| 21:25 | Approved the lead. | PUT `estatus` → **200**; status changes to *Aprobado* and the **Aprobar** button disappears (cannot approve twice). There is no "Reject" option, only "Borrar". |
| 21:27 | Logged out and registered with the approved email, typing a different name ("Stephanie"). | POST `registrar` → **201**; user created with `rol: "cliente"`; phone and address copied from the lead. The name was **not** copied: the user keeps the name typed in the registration form. → **F-02** |
| 21:29 | Tried to register with a non-approved email (prueba.noregid@gmail.com). | POST `registrar` → **401**, message "Tu solicitud del Meet & Greet aún no ha sido aprobada". Business rule is enforced, but the status code is 401 instead of 403. → **F-03** |
| 21:31 | Opened the client panel. | "Hola, Stephanie"; pet card shows "Tobby – Pastor Alemán • **0 años**" (confirms F-01). No active packages. |
| 21:33 | Device toolbar (responsive / mobile width). | Navbar collapses into a hamburger menu; panel cards stack correctly. No broken layout observed. |
| 21:35 | Accessibility pane on the login button. | Role: `button`, Name: "Entrar", focusable. Login inputs have `data-cy` attributes. |
| 21:38 | Tried to register the same approved email again. | POST `registrar` → **400**, message "Ese usuario ya existe". Duplicate users are prevented. |
| 21:38 | After logout, the panel requests (`mascotas`, `reservas`, `paquetes-comprados`) were still sent. | Responses → **401**. |
| 21:41 | Meet & Greet with phone "Snjkdvnkoov" and empty pet fields. | Browser stopped at "Nombre del perrito" (required). The phone field with letters was **not** flagged before that point. |
| 21:45 | End of session. | |

## Findings
| ID | Title | Severity | Report |
|---|---|---|---|
| F-01 | Meet & Greet accepts dogs younger than 12 weeks | High | [F-01](findings/F-01.md) |
| F-02 | Owner name changes between the approved lead and the registered user | Low | [F-02](findings/F-02.md) |
| F-03 | Non-approved registration returns 401 instead of 403 | Low | [F-03](findings/F-03.md) |

## Questions
- Should the admin be able to **reject** a lead (instead of only deleting it)? What happens to a deleted lead's email?
- Does the API accept a phone number with letters if the rest of the form is valid? (Not confirmed in this session.)
- Should the registration name be locked to the name of the approved lead?
- Why does the client panel still request `mascotas`, `reservas` and `paquetes-comprados` after logout (401)?
- Should automated test leads ("QA Automation", "Defecto QA") be removed from the production Leads table?

## Ideas for new tests
- Jest/Postman: API test that a Meet & Greet with a dog younger than 12 weeks returns 4xx.
- Postman: phone field with letters / too short / too long.
- Cypress: end-to-end flow Meet & Greet → admin approves → registration → client panel shows the same owner and pet data.
- Cypress: registration with a non-approved email shows the error and does not create the user.
- Accessibility: verify all form inputs have an accessible label (not only a placeholder).
