import { InvalidInputError } from './errors.js';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Valida un UUID y lo devuelve en minúsculas. */
export function validUuid(value, field) {
  if (typeof value !== 'string' || !UUID.test(value)) {
    throw new InvalidInputError(`${field} debe ser un UUID válido.`);
  }
  return value.toLowerCase();
}
