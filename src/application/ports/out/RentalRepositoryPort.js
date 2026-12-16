/**
 * PUERTO DE SALIDA — lo que el núcleo necesita del exterior para guardar y leer alquileres.
 * Lo define la aplicación; lo implementa un adaptador (hoy, PostgreSQL).
 *
 * @typedef {Object} NewRental
 * @property {string} id
 * @property {string} vehicleId
 * @property {string} customerName
 * @property {string} customerIdNumber
 * @property {string} customerPhone
 * @property {import('../../../domain/rental.js').RentalDocuments} documents
 * @property {Date} startsAt
 * @property {Date} endsAt
 *
 * @typedef {Object} RentalFilters
 * @property {'active' | 'suspended'} [storedStatus]  Estado guardado (nunca `finished`).
 * @property {Date}   [endsAfter]     Fin posterior a esta fecha.
 * @property {Date}   [endsUntil]     Fin hasta esta fecha (inclusive).
 * @property {string} [customerName]  Búsqueda parcial, sin distinguir mayúsculas.
 * @property {string} [vehicleId]
 * @property {Date}   [from]          Inicio desde esta fecha.
 * @property {Date}   [to]            Inicio hasta esta fecha.
 * @property {'startsAt' | 'customerName' | 'duration' | 'createdAt'} sortBy
 * @property {'asc' | 'desc'} order
 * @property {number} limit
 * @property {number} offset
 */
export class RentalRepositoryPort {
  /**
   * Reserva el vehículo y crea el alquiler de forma atómica.
   * @param {NewRental} rental
   * @returns {Promise<import('../../../domain/rental.js').Rental | null>}
   *          El alquiler creado, o `null` si el vehículo ya no estaba disponible.
   */
  async createAndReserveVehicle(rental) {
    throw new Error('RentalRepositoryPort.createAndReserveVehicle no implementado');
  }

  /**
   * @param {string} id
   * @returns {Promise<import('../../../domain/rental.js').Rental | null>}
   */
  async findById(id) {
    throw new Error('RentalRepositoryPort.findById no implementado');
  }

  /**
   * @param {RentalFilters} filters
   * @returns {Promise<import('../../../domain/rental.js').Rental[]>}
   */
  async findMany(filters) {
    throw new Error('RentalRepositoryPort.findMany no implementado');
  }

  /**
   * Guarda la suspensión de un alquiler activo y libera su vehículo, de forma atómica.
   * @param {string} id
   * @param {string} reason
   * @param {Date} suspendedAt
   * @returns {Promise<import('../../../domain/rental.js').Rental | null>}
   *          El alquiler actualizado, o `null` si ya no estaba activo.
   */
  async markSuspended(id, reason, suspendedAt) {
    throw new Error('RentalRepositoryPort.markSuspended no implementado');
  }
}
