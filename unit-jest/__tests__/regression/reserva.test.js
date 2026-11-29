// REGRESSION - Reserva class
// Main technique: State Transition.
//   activa --cancelar()--> cancelada (final)
//   activa --completar()--> completada (final)
// Any transition out of a final state is invalid.

const Reserva = require('../../src/utils/Reserva')
const { ESTADOS_VALIDOS } = require('../../src/utils/Reserva')
const { buildReservation } = require('../fixtures/reservation.fixture')

describe('Regression - Reserva (State Transition)', () => {

    let reservation

    // beforeEach: a fresh instance per test, because several tests change its state.
    beforeEach(() => {
        reservation = buildReservation()
    })

    // --- POSITIVE ---
    test('UT-RG-07 [Positive][State Transition] completar() moves from activa to completada', () => {
        const newState = reservation.completar()          // ACT
        expect(newState).toBe('completada')               // ASSERT
        expect(reservation.getEstado()).toBe('completada')
    })

    test('UT-RG-13 [Positive][EP] the domain defines exactly 3 valid states', () => {
        expect(ESTADOS_VALIDOS).toHaveLength(3)
        expect(ESTADOS_VALIDOS).toEqual(['activa', 'cancelada', 'completada'])
    })

    test.each([
        ['cancelada'],
        ['completada']
    ])('UT-RG-25 [Positive][State Transition] cambiarEstado("%s") from activa delegates the transition', (target) => {
        const result = reservation.cambiarEstado(target)
        expect(result).toBe(target)
    })

    // --- NEGATIVE ---
    test('UT-RG-08 [Negative][State Transition] a completed reservation cannot be cancelled', () => {
        reservation = buildReservation({ state: 'completada' })      // ARRANGE
        expect(() => reservation.cancelar())                          // ACT + ASSERT
            .toThrow('No se puede cancelar una reserva en estado completada')
    })

    test('UT-RG-09 [Negative][State Transition] a cancelled reservation cannot be completed', () => {
        reservation = buildReservation({ state: 'cancelada' })
        expect(() => reservation.completar()).toThrow(Error)
        expect(reservation.getEstado()).toBe('cancelada')   // the state does not change after the error
    })

    test('UT-RG-10 [Negative][EP] cambiarEstado rejects a state that does not exist', () => {
        expect(() => reservation.cambiarEstado('pendiente')).toThrow(/Estado no válido/)
    })

    test('UT-RG-12 [Negative][State Transition] it cannot go back to activa from cancelada', () => {
        reservation = buildReservation({ state: 'cancelada' })
        expect(() => reservation.cambiarEstado('activa'))
            .toThrow('No se puede regresar a activa desde cancelada')
    })

    // --- EDGE ---
    test('UT-RG-11 [Edge][State Transition] cambiarEstado to the same state is idempotent', () => {
        const result = reservation.cambiarEstado('activa')
        expect(result).toBe('activa')
        expect(reservation).toBeInstanceOf(Reserva)
    })

})
