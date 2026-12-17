/** PUERTO DE ENTRADA — consultar vehículos, con filtro opcional por estado. */
export class ListVehiclesUseCase {
  /**
   * @param {{ status?: string }} query
   * @returns {Promise<import('../../../domain/vehicle.js').Vehicle[]>}
   * @throws {InvalidInputError}  el estado no es válido.
   */
  async execute(query) {
    throw new Error('ListVehiclesUseCase.execute no implementado');
  }
}
