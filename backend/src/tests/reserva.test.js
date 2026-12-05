import {
  validateStay,
  validateArrivalTime,
  validateGuest,
  validateCard,
  ValidationError,
  todayString,
} from '../utils/validate.js';

describe('Validaciones del sistema de reservas', () => {
  test('Debe rechazar una reserva con más de 6 huéspedes', () => {
    const today = todayString();

    expect(() =>
      validateStay({
        checkIn: today,
        checkOut: '2027-01-01',
        guests: 10,
      })
    ).toThrow(ValidationError);
  });

  test('Debe rechazar una fecha de salida anterior a la entrada', () => {
    expect(() =>
      validateStay({
        checkIn: '2027-12-10',
        checkOut: '2027-12-09',
        guests: 2,
      })
    ).toThrow('La salida debe ser posterior a la entrada');
  });

  test('Debe rechazar un horario de llegada no permitido', () => {
    expect(() => validateArrivalTime('12:00'))
      .toThrow('Horario de llegada no válido');
  });

  test('Debe rechazar un correo electrónico inválido', () => {
    expect(() =>
      validateGuest({
        firstName: 'Carlos',
        lastName: 'Perez',
        email: 'correo-invalido',
        phone: '999999999',
        docType: 'DNI',
        docNumber: '12345678',
      })
    ).toThrow('Correo electrónico no válido');
  });

  test('Debe rechazar una tarjeta con número inválido', () => {
    expect(() =>
      validateCard({
        cardNumber: '123',
        cardHolder: 'Carlos Perez',
        expiry: '12/28',
        cvv: '123',
      })
    ).toThrow('Número de tarjeta no válido');
  });
});
