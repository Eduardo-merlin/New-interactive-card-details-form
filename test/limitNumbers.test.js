import { expect, test, describe } from 'vitest';
import { limitNumbers } from '../public/assests/js/function.js';

describe('Tests de la Función limitNumber()', () => {
  test('Limita la cantiudad de numeros si la longitud es menor', () => {
    expect(limitNumbers('12345', 3)).toBe('123');
  });

  test('Devuelve la misma cantidad si la longitud es menor', () => {
    expect(limitNumbers('12345', 9)).toBe('12345');
  });

  test('Debería devolver un error', () => {
    expect(() => limitNumbers('ksjahdkjahs', 2)).toThrow(/El input debe ser un número/);
  });

  test('Debería lanzar un error si la cantidad es negativa', () => {
    expect(() => limitNumbers('1234445', -1)).toThrow(/La cantidad debe ser positiva/);
  });
});
