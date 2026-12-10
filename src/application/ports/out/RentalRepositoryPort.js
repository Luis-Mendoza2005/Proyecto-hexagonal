/**
 * PUERTO DE SALIDA (driven port) — lo que el núcleo necesita del exterior para obtener
 * alquileres. Lo define la aplicación; lo implementa un adaptador (hoy, PostgreSQL).
 * Contiene solo lo que este caso de uso necesita.
 */
export class RentalRepositoryPort {
  /**
   * @param {string} id
   * @returns {Promise<import('../../../domain/rental.js').Rental | null>}
   *          El alquiler con los datos de su vehículo, o `null` si no existe.
   */
  async findById(id) {
    throw new Error('RentalRepositoryPort.findById no implementado');
  }
}
