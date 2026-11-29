// REGRESSION - generarResumenReserva
// Techniques: Decision Table (package? / package with 5+ trips?), BVA at the
// 5-trip threshold, Error guessing (dates at the year boundary).

const { generarResumenReserva } = require('../../src/services/resumenService')
const { VALID_TRIP, buildTrip } = require('../fixtures/trip.fixture')
const { SUMMARY_RESERVATION } = require('../fixtures/reservation.fixture')
const { SMALL_PACKAGE, buildPackage } = require('../fixtures/package.fixture')

describe('Regression - generarResumenReserva', () => {

    let reservation
    let trip

    // beforeAll: static, frozen fixtures (Object.freeze); no test changes them,
    // so preparing them once is enough.
    beforeAll(() => {
        reservation = SUMMARY_RESERVATION
        trip = VALID_TRIP
    })

    // --- POSITIVE ---
    test('UT-RG-19 [Positive][Decision Table] 4-trip package: splits the price with no discount', () => {
        const summary = generarResumenReserva(reservation, trip, SMALL_PACKAGE)   // ACT

        expect(summary.total).toBe(250)                                            // ASSERT
        expect(summary.descuento).toBeNull()
        expect(summary.servicios).toContain('paquete')
    })

    test('UT-RG-22 [Positive][EP] a trip with no destination only includes the walk service', () => {
        const tripWithoutDestination = buildTrip({ destino: '' })

        const summary = generarResumenReserva(reservation, tripWithoutDestination)

        expect(summary.servicios).toEqual(['paseo'])
    })

    // --- EDGE ---
    test('UT-RG-20 [Edge][BVA] a package of exactly 5 trips gets a 10% discount', () => {
        const pkg = buildPackage({ viajes: 5, precio: 1000 })

        const summary = generarResumenReserva(reservation, trip, pkg)

        expect(summary.descuento).toBeCloseTo(20)
        expect(summary.total).toBeCloseTo(180)
    })

    test('UT-RG-21 [Edge][BVA] the folio is padded to 4 digits and never truncated', () => {
        const short = generarResumenReserva({ folio: 7, estado: 'activa' }, trip)
        const long = generarResumenReserva({ folio: 12345, estado: 'activa' }, trip)

        expect(short.codigo).toBe('DT-2026-0007')
        expect(long.codigo).toMatch(/^DT-\d{4}-12345$/)
    })

    test('UT-RG-23 [Edge][Error guessing] decimal prices are rounded to 2 places', () => {
        const pkg = buildPackage({ viajes: 6, precio: 1000 })   // 166.666... per trip

        const summary = generarResumenReserva(reservation, trip, pkg)

        expect(summary.descuento).toBeCloseTo(16.67, 2)
        expect(summary.total).toBeCloseTo(150, 2)
    })

    // --- KNOWN DEFECT (DEF-01) ---
    // new Date('2027-01-01') is parsed as UTC; in America/Mexico_City that is
    // Dec 31, 2026 18:00, so the code gets the previous year.
    // test.failing: this test PASSES while the bug exists. Once the code is fixed
    // it turns red, as a reminder to convert it into a normal test.
    test.failing('UT-RG-24 [Edge][Error guessing] DEF-01 a January 1st trip uses the correct year in the code', () => {
        const newYearTrip = buildTrip({ fecha: '2027-01-01' })

        const summary = generarResumenReserva(reservation, newYearTrip)

        expect(summary.codigo).toBe('DT-2027-0042')
    })

})
