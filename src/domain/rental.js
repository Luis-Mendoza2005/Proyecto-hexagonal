/**
 * Modelo de datos de un alquiler.
 *
 * Estados: `active` (vigente), `suspended` (CU-03) y `finished` (derivado: un alquiler
 * activo cuya fecha de fin ya pasó; ver `effectiveStatus`). En la base solo se guardan
 * `active` y `suspended`.
 *
 * @typedef {'active' | 'suspended' | 'finished'} RentalStatus
 *
 * @typedef {Object} RentalDocuments
 * @property {string} identityDocument  Referencia a la copia escaneada de la cédula/pasaporte.
 * @property {string} driverLicense     Referencia a la copia escaneada de la licencia.
 * @property {string} signedContract    Referencia al contrato firmado y escaneado.
 *
 * @typedef {Object} Rental
 * @property {string} id
 * @property {string} customerName
 * @property {string} customerIdNumber
 * @property {string} customerPhone
 * @property {{id: string, plate: string, brand: string, model: string}} vehicle
 * @property {RentalDocuments} documents
 * @property {Date} startsAt
 * @property {Date} endsAt
 * @property {RentalStatus} status
 * @property {string | null} suspensionReason
 * @property {Date | null} suspendedAt
 * @property {Date} createdAt
 */
export const RENTAL_STATUSES = ['active', 'suspended', 'finished'];

/** Documentos que exige la regla de negocio R-03 para registrar un alquiler. */
export const REQUIRED_DOCUMENTS = ['identityDocument', 'driverLicense', 'signedContract'];

/**
 * Regla de negocio: un alquiler activo cuya fecha de fin ya pasó está finalizado.
 * El estado "finished" no se guarda; se calcula con esta función.
 */
export function effectiveStatus(rental, now) {
  if (rental.status === 'active' && rental.endsAt <= now) {
    return 'finished';
  }
  return rental.status;
}

/** Devuelve una copia del alquiler con su estado calculado a la hora indicada. */
export function withEffectiveStatus(rental, now) {
  return { ...rental, status: effectiveStatus(rental, now) };
}
