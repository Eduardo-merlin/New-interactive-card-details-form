/**
 * Trunca un string con un valor numerico a cierta cantidad de digitos
 * @param {string} value valor que se va a truncar
 * @param {number} cantidad número de digitos
 * @return valor truncado
 */
function limitNumbers(value, cantidad) {
  if (cantidad <= 0) {
    throw new Error('La cantidad debe ser positiva');
  }
  if (/[a-zA-Z]+/.test(value)) {
    throw new Error('El input debe ser un número');
  }
  if (value.length > cantidad) {
    value = value.slice(0, cantidad);
  }
  return value;
}
export { limitNumbers };
