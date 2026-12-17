/**
 * PUERTO DE ENTRADA — CU-02: consultar alquileres con filtros, orden y paginación.
 */
export class ListRentalsUseCase {
  /**
   * @param {Record<string, string>} query  status, customerName, vehicleId, from, to,
   *                                        sortBy, order, limit, offset.
   * @returns {Promise<{ rentals: import('../../../domain/rental.js').Rental[],
   *                     meta: { limit: number, offset: number, count: number } }>}
   * @throws {InvalidInputError}  algún filtro es inválido.
   */
  async execute(query) {
    throw new Error('ListRentalsUseCase.execute no implementado');
  }
}
