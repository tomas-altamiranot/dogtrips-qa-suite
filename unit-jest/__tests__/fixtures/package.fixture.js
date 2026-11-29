// SIMPLE (STATIC) FIXTURE - small package (fewer than 5 trips, no discount).
// Field names (nombre, precio, viajes) match the SUT's data model.
const SMALL_PACKAGE = Object.freeze({
    nombre: 'Basic Package',
    precio: 1000,
    viajes: 4
})

// DYNAMIC FIXTURE (Factory pattern) - builds packages changing only what
// each case needs (number of trips, price).
function buildPackage(overrides = {}) {
    return {
        nombre: 'Test Package',
        precio: 1000,
        viajes: 5,
        ...overrides
    }
}

module.exports = { SMALL_PACKAGE, buildPackage }
