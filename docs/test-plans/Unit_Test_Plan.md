# Unit Test Plan — DogTrips

Jest 30 · modules under test in `unit-jest/src` · fixtures in `unit-jest/__tests__/fixtures`. Exit criteria: smoke 100% before regression; statement coverage >= 70% (actual 100%). UT-RG-24 documents defect DEF-01 with `test.failing`.

## Smoke

| ID | Title | Case type | Technique | Preconditions & test data | Steps / Request | Expected result | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| UT-SM-01 | Valid weight is accepted | Positive | EP | WEIGHTS.VALID = 25 | validarPesoMascota(25) | Returns true | High | Pass |
| UT-SM-02 | A new reservation starts as "activa" | Positive | State Transition | buildReservation() | reservation.getEstado() | "activa" | High | Pass |
| UT-SM-03 | Cancelling an active reservation | Positive | State Transition | Active reservation | reservation.cancelar() | State becomes "cancelada" | High | Pass |
| UT-SM-04 | Reservation created when the trip has seats | Positive | EP | Mock repo returns trip 8 capacity / 3 booked | crearReserva(repo, {viajeId, mascotaId}) | ok: true, lugaresRestantes: 4 | High | Pass |
| UT-SM-05 | Summary without a package | Positive | EP | SUMMARY_RESERVATION, VALID_TRIP | generarResumenReserva(r, t) | Code DT-2026-0042, total 350 | High | Pass |

## Regression

| ID | Title | Case type | Technique | Preconditions & test data | Steps / Request | Expected result | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| UT-RG-01 | Weight at the minimum (0.5 kg) | Edge | BVA | 0.5 | validarPesoMascota(0.5) | true | High | Pass |
| UT-RG-02 | Weight at the maximum (90 kg) | Edge | BVA | 90 | validarPesoMascota(90) | true | High | Pass |
| UT-RG-03 | Weight just below the minimum | Edge | BVA | 0.49 | validarPesoMascota(0.49) | false | High | Pass |
| UT-RG-04 | Weight just above the maximum | Edge | BVA | 90.01 | validarPesoMascota(90.01) | false | High | Pass |
| UT-RG-05 | Invalid weight types (data-driven, 5 rows) | Negative | Error guessing | '25', null, undefined, NaN, {} | test.each -> validarPesoMascota(x) | false for every row | Medium | Pass |
| UT-RG-06 | Negative weight | Negative | EP | -5 | validarPesoMascota(-5) | false | Medium | Pass |
| UT-RG-07 | Complete an active reservation | Positive | State Transition | Active reservation | reservation.completar() | "completada" | High | Pass |
| UT-RG-08 | Cancel a completed reservation | Negative | State Transition | buildReservation({state:'completada'}) | reservation.cancelar() | Throws "No se puede cancelar..." | High | Pass |
| UT-RG-09 | Complete a cancelled reservation | Negative | State Transition | state 'cancelada' | reservation.completar() | Throws Error; state stays "cancelada" | High | Pass |
| UT-RG-10 | Non-existent state | Negative | EP | Active reservation | cambiarEstado('pendiente') | Throws /Estado no válido/ | Medium | Pass |
| UT-RG-11 | Change to the same state | Edge | State Transition | Active reservation | cambiarEstado('activa') | Returns "activa" with no error | Low | Pass |
| UT-RG-12 | Go back to activa from cancelada | Negative | State Transition | state 'cancelada' | cambiarEstado('activa') | Throws "No se puede regresar..." | Medium | Pass |
| UT-RG-13 | Catalog of states | Positive | EP | - | ESTADOS_VALIDOS | Length 3: activa, cancelada, completada | Low | Pass |
| UT-RG-14 | Missing data (no mascotaId) | Negative | Decision Table | Mock repo | crearReserva(repo, {viajeId}) | {ok:false, error:'Faltan datos...'}; repo never called | High | Pass |
| UT-RG-15 | Trip does not exist | Negative | Decision Table | Repo returns null | crearReserva(repo, data) | error: 'Viaje no encontrado' | High | Pass |
| UT-RG-16 | Trip is full | Negative | Decision Table | Repo returns 8/8 | crearReserva(repo, data) | error: 'Viaje lleno', no reserva | High | Pass |
| UT-RG-17 | Last available seat | Edge | BVA | Repo returns 7/8 | crearReserva(repo, data) | ok: true, lugaresRestantes: 0 | High | Pass |
| UT-RG-18 | Reservation created with the right data | Positive | Decision Table | Repo returns 2/8 | crearReserva(repo, data) | Active Reserva instance with the ids; repo called with viajeId | High | Pass |
| UT-RG-19 | 4-trip package, no discount | Positive | Decision Table | SMALL_PACKAGE (1000 / 4) | generarResumenReserva(r, t, p) | Total 250, descuento null, servicios contains 'paquete' | Medium | Pass |
| UT-RG-20 | Package of exactly 5 trips | Edge | BVA | buildPackage({viajes:5, precio:1000}) | generarResumenReserva(r, t, p) | Discount ~20, total ~180 | High | Pass |
| UT-RG-21 | Folio padding | Edge | BVA | Folio 7 and 12345 | generarResumenReserva(...) | DT-2026-0007 / DT-2026-12345 | Low | Pass |
| UT-RG-22 | Trip without destination | Positive | EP | buildTrip({destino:''}) | generarResumenReserva(r, t) | servicios = ['paseo'] | Medium | Pass |
| UT-RG-23 | Decimal rounding | Edge | Error guessing | buildPackage({viajes:6}) | generarResumenReserva(r, t, p) | Discount ~16.67, total ~150 | Medium | Pass |
| UT-RG-24 | January 1st trip uses the right year (DEF-01) | Edge | Error guessing | fecha '2027-01-01', TZ Mexico City | generarResumenReserva(r, t) | Code DT-2027-0042 | High | Fail |
| UT-RG-25 | cambiarEstado delegates to cancelar/completar | Positive | State Transition | Active reservation | cambiarEstado('cancelada' \| 'completada') | Returns the target state | Medium | Pass |
