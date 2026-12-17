/** PUERTO DE ENTRADA — registrar un vehículo disponible para alquilar. */
export class RegisterVehicleUseCase {
  /**
   * @param {{ plate: string, brand: string, model: string, year: number }} input
   * @returns {Promise<import('../../../domain/vehicle.js').Vehicle>}
   * @throws {InvalidInputError}  datos inválidos.
   * @throws {ConflictError}      ya existe un vehículo con esa placa.
   */
  async execute(input) {
    throw new Error('RegisterVehicleUseCase.execute no implementado');
  }
}
