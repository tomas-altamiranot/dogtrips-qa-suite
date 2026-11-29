// REGRESSION - crearReserva (injected dependency: trip repository)
// Techniques: Decision Table (complete data? / trip exists? / seats left?),
// BVA on capacity (last seat), mocks with jest.fn().
//
// | complete data | trip exists | seats > 0 | result               |
// |---------------|-------------|-----------|----------------------|
// | No            | -           | -         | Missing data         |
// | Yes           | No          | -         | Trip not found       |
// | Yes           | Yes         | No        | Trip full            |
// | Yes           | Yes         | Yes       | ok: true             |

const { crearReserva } = require('../../src/services/reservaService')
const Reserva = require('../../src/utils/Reserva')
const { buildTrip } = require('../fixtures/trip.fixture')
const { IDS } = require('../fixtures/reservation.fixture')

describe('Regression - crearReserva (Decision Table)', () => {

    let tripRepoMock
    let data

    // beforeEach: a clean mock per test, so toHaveBeenCalledWith never
    // "inherits" calls from another test.
    beforeEach(() => {
        tripRepoMock = { obtenerPorId: jest.fn() }
        data = { viajeId: IDS.trip, mascotaId: IDS.pet }
    })

    afterEach(() => {
        jest.clearAllMocks()
    })

    // --- POSITIVE ---
    test('UT-RG-18 [Positive][Decision Table] returns an active Reserva instance with the ids', () => {
        tripRepoMock.obtenerPorId.mockReturnValue(buildTrip({ reservados: 2 }))   // ARRANGE

        const result = crearReserva(tripRepoMock, data)                           // ACT

        expect(result.reserva).toBeInstanceOf(Reserva)                           // ASSERT
        expect(result.reserva).toEqual(expect.objectContaining({
            mascotaId: IDS.pet,
            viajeId: IDS.trip,
            estado: 'activa'
        }))
        expect(tripRepoMock.obtenerPorId).toHaveBeenCalledWith(IDS.trip)
    })

    // --- NEGATIVE ---
    test('UT-RG-14 [Negative][Decision Table] missing mascotaId: the repository is never queried', () => {
        const result = crearReserva(tripRepoMock, { viajeId: IDS.trip })

        expect(result).toEqual({ ok: false, error: 'Faltan datos obligatorios de la reserva' })
        expect(tripRepoMock.obtenerPorId).not.toHaveBeenCalled()
    })

    test('UT-RG-15 [Negative][Decision Table] the trip does not exist', () => {
        tripRepoMock.obtenerPorId.mockReturnValue(null)

        const result = crearReserva(tripRepoMock, data)

        expect(result.ok).toBe(false)
        expect(result.error).toBe('Viaje no encontrado')
    })

    test('UT-RG-16 [Negative][Decision Table] the trip is full', () => {
        tripRepoMock.obtenerPorId.mockReturnValue(buildTrip({ reservados: 8 }))

        const result = crearReserva(tripRepoMock, data)

        expect(result.error).toBe('Viaje lleno')
        expect(result).not.toHaveProperty('reserva')
    })

    // --- EDGE ---
    test('UT-RG-17 [Edge][BVA] booking the last seat leaves 0 seats', () => {
        tripRepoMock.obtenerPorId.mockReturnValue(buildTrip({ capacidad_maxima: 8, reservados: 7 }))

        const result = crearReserva(tripRepoMock, data)

        expect(result.ok).toBe(true)
        expect(result.lugaresRestantes).toBe(0)
    })

})
