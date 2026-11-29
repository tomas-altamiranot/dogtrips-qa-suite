const Reserva = require('../../src/utils/Reserva')

// SIMPLE (STATIC) FIXTURE - plain reservation data used by the summary.
const SUMMARY_RESERVATION = Object.freeze({
    folio: 42,
    estado: 'activa'
})

// SIMPLE (STATIC) FIXTURE - reference ids shared by several specs.
const IDS = Object.freeze({
    pet: 'pet123',
    trip: 'trip456'
})

// DYNAMIC FIXTURE (Factory pattern) - builds a real instance of the
// Reserva class and lets the test change its initial state.
function buildReservation(overrides = {}) {
    const { petId = IDS.pet, tripId = IDS.trip, state = 'activa' } = overrides
    return new Reserva(petId, tripId, state)
}

module.exports = { SUMMARY_RESERVATION, IDS, buildReservation }
