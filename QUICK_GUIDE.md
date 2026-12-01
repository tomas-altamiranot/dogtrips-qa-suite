# Quick guide (Jest + Postman)

## 0. Copy the files into the repo
Unzip `dogtrips-qa-suite.zip` over your clone of `dogtrips-qa-suite` (same folders).
Suggested branch: `git checkout -b steph/jest-postman` → commit → PR for Tomás.

## 1. Jest (no back end or database needed)
```bash
cd unit-jest
npm install
npm run test:smoke        # 5 smoke tests
npx jest --coverage       # 30 tests + coverage report
```
Expected: **30 passed**, **100 % statements**.
📸 Screenshot → `evidence/jest_coverage.png`

## 2. Postman/Newman (the back end must be running)
Terminal 1:
```bash
cd backend_dogTrips
npm install
npm start                 # needs the .env from Tomás
```
Terminal 2:
```bash
cd api-postman
npm install
```
Edit `DogTrips.postman_environment.json` **on your machine only**: replace the 4 `SET_...` values
with a client user and an admin user that exist in the database. **Do not push that change**
(before committing: `git checkout DogTrips.postman_environment.json`).

```bash
npm run smoke             # 5/5 green
npm run data              # CSV: 6 green iterations
npm run regression        # 19 green + 2 EXPECTED failures (DEF-01 and DEF-02)
npm run report            # creates newman-report/report.html
```
📸 Screenshots → `evidence/newman_smoke.png`, `evidence/newman_regression.png`

### Troubleshooting
| Symptom | Likely cause |
|---|---|
| `ECONNREFUSED` | back end not running or not on port 5000 |
| Smoke 02/03 fail with 401 | environment email/password do not exist in the database |
| RG-18 fails with 401 | the admin user does not have `rol: "admin"` |
| RG-01 and RG-15 fail | **expected**: these are the defects we found |

## 3. In Postman (for the demo)
Import → `DogTrips.postman_collection.json` and `DogTrips.postman_environment.json`.
Select the "DogTrips Local" environment (top right) → open the Smoke folder → Run.

## 4. Backup recording
Record your screen running `npm run smoke` (Jest) and `npm run smoke` (Newman) in case the live demo fails.
