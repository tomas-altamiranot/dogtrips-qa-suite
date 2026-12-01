// DogTrips business logic extracted from the SUT so it can be unit-tested with Jest.
// Source of each function:
//   calculateAge          -> frontend: src/views/ClientDashboardView.jsx (calcularEdad)
//   validateRegistration  -> backend: controllers/usuariosController.js (registrarUsuario)
//   canRegister           -> backend: controllers/usuariosController.js (Meet & Greet must be approved)
//   validateContact       -> backend: controllers/contactosController.js (addContacto)
//   calculateExpiration   -> backend: controllers/paquetesCompradosController.js (setPaqueteComprado)
//   routeByRole           -> frontend: src/views/LoginView.jsx (redirect by role)
//   canEditPet            -> backend: controllers/mascotasController.js (owner or admin)
//   pricePerTrip          -> package business rule (total price / number of trips)
// Return values and error messages are kept exactly as the SUT produces them (Spanish UI).

function calculateAge(birthDate, today = new Date()) {
  if (!birthDate) return 'Edad desconocida';
  const date = new Date(birthDate);
  if (isNaN(date.getTime())) return 'Edad desconocida';

  let age = today.getFullYear() - date.getFullYear();
  const month = today.getMonth() - date.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < date.getDate())) {
    age--;
  }
  return `${age} años`;
}

function validateRegistration({ nombre, email, password } = {}) {
  if (!nombre || !email || !password) {
    throw new Error('Faltan datos obligatorios (nombre, email, password)');
  }
  return true;
}

function canRegister(contact) {
  return Boolean(contact) && contact.estatus === 'Aprobado';
}

function validateContact({ dueno, mascota } = {}) {
  if (!dueno || !mascota || !dueno.nombreCompleto || !dueno.email || !mascota.nombre) {
    throw new Error('Por favor ingrese todos los datos obligatorios del dueño y la mascota');
  }
  return true;
}

function calculateExpiration(purchaseDate = new Date()) {
  const expiration = new Date(purchaseDate);
  expiration.setFullYear(expiration.getFullYear() + 1);
  return expiration;
}

function routeByRole(role) {
  return role === 'admin' ? '/admin-dashboard' : '/client-dashboard';
}

function canEditPet(pet, user) {
  return pet.usuario.toString() === user.id || user.rol === 'admin';
}

function pricePerTrip(totalPrice, trips) {
  if (typeof totalPrice !== 'number' || typeof trips !== 'number') {
    throw new TypeError('price and trips must be numbers');
  }
  if (trips <= 0) throw new RangeError('A package must have at least 1 trip');
  if (totalPrice < 0) throw new RangeError('Price cannot be negative');
  return totalPrice / trips;
}

module.exports = {
  calculateAge,
  validateRegistration,
  canRegister,
  validateContact,
  calculateExpiration,
  routeByRole,
  canEditPet,
  pricePerTrip,
};
