// SIMPLE (STATIC) FIXTURE - reference weights for validarPesoMascota.
// Each name documents what the value represents, so the test reads like
// the business rule instead of a loose number.
const WEIGHTS = Object.freeze({
    VALID: 25,
    AT_MINIMUM: 0.5,
    AT_MAXIMUM: 90,
    BELOW_MINIMUM: 0.2,
    ABOVE_MAXIMUM: 95
})

module.exports = { WEIGHTS }
