const dt = require('../../src/dogtrips');
const users = require('../fixtures/users.json'); // simple (static) fixture
const { createContact } = require('../fixtures/contactFactory'); // dynamic fixture

describe('Smoke - DogTrips unit', () => {
  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date('2026-11-26T12:00:00'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('UT-SM-01 calculates the age of a pet with a valid birth date', () => {
    // Arrange
    const birthDate = '2022-05-10';
    // Act
    const age = dt.calculateAge(birthDate, new Date());
    // Assert
    expect(age).toBe('4 años');
  });

  test('UT-SM-02 accepts a registration with name, email and password', () => {
    const data = { nombre: 'Ana', email: 'ana@test.com', password: 'Secret123' };
    const result = dt.validateRegistration(data);
    expect(result).toBeTruthy();
  });

  test('UT-SM-03 allows registration when the Meet & Greet is approved', () => {
    const contact = createContact({ estatus: 'Aprobado' });
    const allowed = dt.canRegister(contact);
    expect(allowed).toBe(true);
  });

  test('UT-SM-04 package expiration date is 1 year after purchase', () => {
    const purchase = new Date('2026-11-26T12:00:00');
    const expiration = dt.calculateExpiration(purchase);
    expect(expiration).toEqual(new Date('2027-11-26T12:00:00'));
  });

  test('UT-SM-05 admin is redirected to the admin dashboard', () => {
    const route = dt.routeByRole(users.admin.rol);
    expect(route).toBe('/admin-dashboard');
  });
});
