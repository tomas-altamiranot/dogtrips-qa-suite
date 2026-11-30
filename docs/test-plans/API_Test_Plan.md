# API Test Plan — DogTrips

Postman collection v2.1 run with Newman · environments local and Render · regression organized by POISED (6/6 areas) · data-driven file `data/weights.csv`. Known defects DEF-02 to DEF-06 are in folder `04 Known defects`.

## Smoke

| ID | Title | Case type | Technique | Preconditions & test data | Steps / Request | Expected result | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| API-SM-01 | Package catalog is available | Positive | EP | None (public endpoint) | GET {{baseUrl}}/api/paquetes | 200, JSON, array with titulo and precio, time < maxResponseTime | High | Pass |
| API-SM-02 | Admin login | Positive | EP | Seed admin account | POST /api/usuarios/login {email, password} | 200, rol admin, JWT saved to {{adminToken}} | High | Pass |
| API-SM-03 | Client login | Positive | EP | Seed client account | POST /api/usuarios/login {email, password} | 200, rol cliente, saved to {{clientToken}} | High | Pass |
| API-SM-04 | Client lists their pets | Positive | EP | {{clientToken}} | GET /api/mascotas + Bearer token | 200, array | High | Pass |
| API-SM-05 | Request without a token is rejected | Negative | POISED: Security | No Authorization header | GET /api/mascotas | 401, "No autorizado" | High | Pass |

## Regression

| ID | Title | Case type | Technique | Preconditions & test data | Steps / Request | Expected result | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| API-RG-01 | Prospect submits a Meet & Greet | Positive | POISED: Interoperability / State Transition | Unique email qa.<timestamp>@dogtrips.test | POST /api/contactos {dueno, mascota} | 201, estatus Pendiente; saves {{contactId}} | High | Pass |
| API-RG-02 | Admin approves the Meet & Greet | Positive | POISED: Interoperability / State Transition | {{adminToken}}, {{contactId}} | PATCH /api/contactos/{{contactId}}/estatus {estatus: Aprobado} | 200, estatus Aprobado | High | Pass |
| API-RG-03 | Approved prospect signs up | Positive | POISED: Interoperability / Decision Table | {{runEmail}} approved | POST /api/usuarios/registrar | 201, rol cliente, address copied from M&G; saves {{newUserToken}} | High | Pass |
| API-RG-04 | Meet & Greet pet migrated to the account | Positive | POISED: Interoperability / Follow the data | {{newUserToken}} | GET /api/mascotas | Pet exists with default weight 15; saves {{migratedPetId}} | High | Pass |
| API-RG-05 | Client creates a pet | Positive | POISED: Data (CRUD) | {{newUserToken}} | POST /api/mascotas {nombre, peso 28.5, ...} | 201, same data; saves {{petId}} | High | Pass |
| API-RG-06 | The pet appears in the list | Positive | POISED: Data (CRUD) | {{petId}} | GET /api/mascotas | List contains {{petId}} | Medium | Pass |
| API-RG-07 | Client updates the pet weight | Positive | POISED: Data (CRUD) | {{petId}} | PUT /api/mascotas/{{petId}} {peso: 30} | 200, peso 30 | Medium | Pass |
| API-RG-08 | Client deletes the pet | Positive | POISED: Data (CRUD) | {{petId}} | DELETE /api/mascotas/{{petId}} | 200, returns the deleted id | Medium | Pass |
| API-RG-09 | Deleted pet no longer appears | Edge | POISED: Data (CRUD) | {{petId}} deleted | GET /api/mascotas | List does not contain {{petId}} | Medium | Pass |
| API-RG-10 | Create a pet without a name | Negative | POISED: Parameters / EP | {{newUserToken}} | POST /api/mascotas without nombre | 400, asks for the name | Medium | Pass |
| API-RG-11 | Weight above the maximum (90.01 kg) | Edge | POISED: Parameters / BVA | {{newUserToken}} | POST /api/mascotas {peso: 90.01} | 400, "entre 0.5 y 90" | High | Pass |
| API-RG-12 | Login response never exposes the password | Positive | POISED: Output | Seed admin account | POST /api/usuarios/login | 200, exact keys, Content-Type header, no password | High | Pass |
| API-RG-13 | User list without passwords | Positive | POISED: Output | {{adminToken}} | GET /api/usuarios | 200, no item has password | High | Pass |
| API-RG-14 | Tampered token is rejected | Negative | POISED: Security | {{clientToken}} + "x" | GET /api/mascotas | 401, "No autorizado" | High | Pass |
| API-RG-15 | Client cannot edit another user's pet | Negative | POISED: Security | {{clientToken}}, {{migratedPetId}} | PUT /api/mascotas/{{migratedPetId}} | 401, "Usuario no autorizado" | High | Pass |
| API-RG-16 | Login with a wrong password | Negative | POISED: Errors / EP | Seed admin email | POST /api/usuarios/login {password: wrong-123} | 401, "Credenciales incorrectas", no token | High | Pass |
| API-RG-17 | Sign-up without an approved Meet & Greet | Negative | POISED: Errors / Decision Table | New email with no M&G | POST /api/usuarios/registrar | 401, mentions Meet & Greet | High | Pass |
| API-RG-18 | Duplicate sign-up | Negative | POISED: Errors / Decision Table | {{runEmail}} already registered | POST /api/usuarios/registrar | 400, "Ese usuario ya existe" | Medium | Pass |
| API-RG-19 | Update a non-existent pet | Edge | POISED: Errors / Error guessing | Valid but unknown ObjectId | PUT /api/mascotas/000000000000000000000000 | 404, "Mascota no encontrada" | Medium | Pass |
| API-RG-20 | Weight validation, data-driven (7 CSV rows) | Positive / Negative / Edge | POISED: Parameters / BVA + EP | data/weights.csv | POST /api/mascotas x 7 rows (newman -d) | 25, 0.5, 90 -> 201; 0.49, 90.01, -1, "abc" -> 400 | High | Pass |
