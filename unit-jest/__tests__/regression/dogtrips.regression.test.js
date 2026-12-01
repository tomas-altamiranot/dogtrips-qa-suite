const dt = require('../../src/dogtrips');
const users = require('../fixtures/users.json');
const { createContact, resetCounter } = require('../fixtures/contactFactory');

describe('Regression - DogTrips unit', () => {
  let today;

  beforeAll(() => {
    resetCounter();
  });

  beforeEach(() => {
    today = new Date('2026-11-26T12:00:00');
  });

  afterEach(() => {
    today = null;
  });

  describe('Positive', () => {
    test('UT-RG-01 client is redirected to /client-dashboard', () => {
      expect(dt.routeByRole(users.client.rol)).toBe('/client-dashboard');
    });

    test('UT-RG-02 owner can edit their own pet', () => {
      const pet = { usuario: 'c1' };
      expect(dt.canEditPet(pet, users.client)).toBe(true);
    });

    test('UT-RG-03 admin can edit another user\'s pet', () => {
      const pet = { usuario: 'c2' };
      expect(dt.canEditPet(pet, users.admin)).toBe(true);
    });

    test('UT-RG-04 a complete Meet & Greet contact is valid', () => {
      const contact = createContact();
      expect(dt.validateContact(contact)).toBe(true);
      expect(contact.dueno.email).toContain('@');
    });

    test('UT-RG-05 price per trip of the Adventure package (580 / 10)', () => {
      expect(dt.pricePerTrip(580, 10)).toBeCloseTo(58);
    });

    test('UT-RG-16 price per trip of the Master package (1000 / 20)', () => {
      expect(dt.pricePerTrip(1000, 20)).toBe(50);
    });

    test('UT-RG-17 calculateAge accepts a Date object', () => {
      expect(dt.calculateAge(new Date('2023-01-15T12:00:00'), today)).toBe('3 años');
    });

    test('UT-RG-18 the dynamic fixture generates different emails', () => {
      const a = createContact();
      const b = createContact();
      expect(a.dueno.email).not.toEqual(b.dueno.email);
    });
  });

  describe('Negative', () => {
    test('UT-RG-06 registration without password throws an error', () => {
      expect(() => dt.validateRegistration({ nombre: 'Ana', email: 'ana@test.com' }))
        .toThrow('Faltan datos obligatorios');
    });

    test('UT-RG-07 cannot register with a pending Meet & Greet', () => {
      const contact = createContact({ estatus: 'Pendiente' });
      expect(dt.canRegister(contact)).toBe(false);
    });

    test('UT-RG-08 cannot register when there is no contact', () => {
      expect(dt.canRegister(null)).toBeFalsy();
    });

    test('UT-RG-09 contact without pet name throws an error', () => {
      const contact = createContact({ mascota: { nombre: '' } });
      expect(() => dt.validateContact(contact)).toThrow(Error);
    });

    test('UT-RG-10 a client CANNOT edit another client\'s pet', () => {
      const pet = { usuario: 'c2' };
      expect(dt.canEditPet(pet, users.client)).toBe(false);
    });

    test('UT-RG-19 registration with an empty object throws an error', () => {
      expect(() => dt.validateRegistration({})).toThrow('Faltan datos obligatorios');
    });

    test('UT-RG-20 a rejected Meet & Greet does not allow registration', () => {
      expect(dt.canRegister(createContact({ estatus: 'Rechazado' }))).toBe(false);
    });

    test('UT-RG-21 price as text throws TypeError', () => {
      expect(() => dt.pricePerTrip('580', 10)).toThrow(TypeError);
    });

    test('UT-RG-22 negative price throws RangeError', () => {
      expect(() => dt.pricePerTrip(-1, 5)).toThrow(RangeError);
    });
  });

  describe('Edge', () => {
    test('UT-RG-11 birthday today: age increases on that exact day (BVA)', () => {
      expect(dt.calculateAge('2020-11-26T12:00:00', today)).toBe('6 años');
    });

    test('UT-RG-12 one day before the birthday: age has not increased (BVA)', () => {
      expect(dt.calculateAge('2020-11-27T12:00:00', today)).toBe('5 años');
    });

    test('UT-RG-13 invalid or empty date returns "Edad desconocida"', () => {
      expect(dt.calculateAge('not-a-date', today)).toBe('Edad desconocida');
      expect(dt.calculateAge(undefined, today)).toBe('Edad desconocida');
    });

    test('UT-RG-14 package with 0 trips throws RangeError (BVA lower bound)', () => {
      expect(() => dt.pricePerTrip(500, 0)).toThrow(RangeError);
    });

    test('UT-RG-15 purchase on Feb 29 expires on Mar 1 of the next year', () => {
      const expiration = dt.calculateExpiration(new Date('2028-02-29T12:00:00'));
      expect(expiration.getMonth()).toBe(2); // March
      expect(expiration.getDate()).toBe(1);
    });

    test('UT-RG-23 price 0 is valid (lower bound)', () => {
      expect(dt.pricePerTrip(0, 1)).toBe(0);
    });

    test('UT-RG-24 package with 1 trip (minimum valid value)', () => {
      expect(dt.pricePerTrip(65, 1)).toBe(65);
    });

    test('UT-RG-25 undefined role falls back to /client-dashboard', () => {
      expect(dt.routeByRole(undefined)).toBe('/client-dashboard');
    });
  });
});
