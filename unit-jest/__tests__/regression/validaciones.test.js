// REGRESSION - validarPesoMascota
// Techniques: Boundary Value Analysis (0.5 and 90), Equivalence Partitioning,
// Error guessing (invalid types).

const { validarPesoMascota, PESO_MINIMO, PESO_MAXIMO } = require('../../src/utils/validaciones')
const { WEIGHTS } = require('../fixtures/weight.fixture')

describe('Regression - validarPesoMascota', () => {

    // --- EDGE (BVA) ---
    test('UT-RG-01 [Edge][BVA] accepts exactly the minimum weight (0.5 kg)', () => {
        expect(validarPesoMascota(WEIGHTS.AT_MINIMUM)).toBe(true)
    })

    test('UT-RG-02 [Edge][BVA] accepts exactly the maximum weight (90 kg)', () => {
        expect(validarPesoMascota(WEIGHTS.AT_MAXIMUM)).toBe(true)
    })

    test('UT-RG-03 [Edge][BVA] rejects the value just below the minimum (0.49 kg)', () => {
        const weight = PESO_MINIMO - 0.01               // ARRANGE
        const result = validarPesoMascota(weight)       // ACT
        expect(result).toBeFalsy()                      // ASSERT
    })

    test('UT-RG-04 [Edge][BVA] rejects the value just above the maximum (90.01 kg)', () => {
        const weight = PESO_MAXIMO + 0.01
        const result = validarPesoMascota(weight)
        expect(result).toBe(false)
    })

    // --- NEGATIVE (Error guessing, data-driven with test.each) ---
    test.each([
        ['numeric string', '25'],
        ['null', null],
        ['undefined', undefined],
        ['NaN', NaN],
        ['object', { peso: 25 }]
    ])('UT-RG-05 [Negative][Error guessing] rejects a weight of an invalid type: %s', (_desc, value) => {
        expect(validarPesoMascota(value)).toBe(false)
    })

    test('UT-RG-06 [Negative][EP] rejects a negative weight', () => {
        expect(validarPesoMascota(-5)).toBe(false)
    })

})
