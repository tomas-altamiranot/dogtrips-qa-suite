// SIMPLE (STATIC) FIXTURE - reference trip that never changes.
// Object.freeze guarantees no test can modify it by accident.
// Field names (fecha, destino, capacidad_maxima, reservados) match the SUT's model.
const VALID_TRIP = Object.freeze({
    fecha: '2026-07-15',
    destino: 'Playa Norte',
    capacidad_maxima: 8,
    reservados: 3
})

// DYNAMIC FIXTURE (Factory pattern) - builds a trip and lets each test
// override only the fields it needs to vary.
function buildTrip(overrides = {}) {
    return {
        fecha: '2026-07-15',
        destino: 'Playa Norte',
        capacidad_maxima: 8,
        reservados: 0,
        ...overrides
    }
}

module.exports = { VALID_TRIP, buildTrip }
