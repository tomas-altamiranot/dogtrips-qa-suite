// Dynamic fixture: builds a valid Meet & Greet contact; any field can be overridden.
// Field names match the SUT's MongoDB schema (Spanish).
let counter = 0;

function createContact(overrides = {}) {
  counter++;
  const base = {
    dueno: {
      nombreCompleto: `Owner ${counter}`,
      email: `owner${counter}@test.com`,
      telefono: '9991234567',
      direccion: { calleNumero: 'Calle 60 #100', ciudad: 'Mérida', estado: 'Yucatán' },
    },
    mascota: { nombre: `Buddy ${counter}`, raza: 'Mixed', genero: 'Macho', fechaNacimiento: '2022-05-10' },
    estatus: 'Pendiente',
  };
  return {
    ...base,
    ...overrides,
    dueno: { ...base.dueno, ...(overrides.dueno || {}) },
    mascota: { ...base.mascota, ...(overrides.mascota || {}) },
  };
}

function resetCounter() {
  counter = 0;
}

module.exports = { createContact, resetCounter };
