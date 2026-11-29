// SMOKE SUITE - Unit level
// Goal: quickly check that the happy path of every critical module works.
// If anything here fails, there is no point in running regression.

const { validarPesoMascota } = require('../../src/utils/validaciones')
const { crearReserva } = require('../../src/services/reservaService')
const { generarResumenReserva, PRECIO_INDIVIDUAL } = require('../../src/services/resumenService')
const { WEIGHTS } = require('../fixtures/weight.fixture')
const { IDS, SUMMARY_RESERVATION, buildReservation } = require('../fixtures/reservation.fixture')
const { VALID_TRIP, buildTrip } = require('../fixtures/trip.fixture')

describe('Smoke - Unit', () => {

    let reservation

    beforeEach(() => {
        reservation = buildReservation()
    })

    test('UT-SM-01 validarPesoMascota accepts a valid weight', () => {
        // ARRANGE
        const weight = WEIGHTS.VALID
        // ACT
        const result = validarPesoMascota(weight)
        // ASSERT
        expect(result).toBe(true)
    })

    test('UT-SM-02 a new reservation starts in the "activa" state', () => {
        // ACT
        const state = reservation.getEstado()
        // ASSERT
        expect(state).toBe('activa')
    })

    test('UT-SM-03 cancelar() moves the reservation from activa to cancelada', () => {
        // ACT
        reservation.cancelar()
        // ASSERT
        expect(reservation.getEstado()).toBe('cancelada')
    })

    test('UT-SM-04 crearReserva creates the reservation when the trip has seats', () => {
        // ARRANGE
        const tripRepoMock = { obtenerPorId: jest.fn().mockReturnValue(buildTrip({ reservados: 3 })) }
        const data = { viajeId: IDS.trip, mascotaId: IDS.pet }
        // ACT
        const result = crearReserva(tripRepoMock, data)
        // ASSERT
        expect(result.ok).toBeTruthy()
        expect(result.lugaresRestantes).toBe(4)
    })

    test('UT-SM-05 generarResumenReserva without a package charges the single-trip price', () => {
        // ACT
        const summary = generarResumenReserva(SUMMARY_RESERVATION, VALID_TRIP)
        // ASSERT
        expect(summary).toEqual(expect.objectContaining({
            codigo: 'DT-2026-0042',
            total: PRECIO_INDIVIDUAL
        }))
    })

})
