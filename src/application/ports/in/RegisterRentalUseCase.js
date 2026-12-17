/**
 * PUERTO DE ENTRADA — CU-01: registrar un alquiler.
 * Regla R-03: no se permiten alquileres con documentos faltantes.
 */
export class RegisterRentalUseCase {
  /**
   * @param {object} input  customerName, customerIdNumber, customerPhone, vehicleId,
   *                        startsAt, endsAt y documents { identityDocument, driverLicense, signedContract }.
   * @returns {Promise<import('../../../domain/rental.js').Rental>}
   * @throws {InvalidInputError}      datos inválidos o documentos faltantes (R-03).
   * @throws {ResourceNotFoundError}  el vehículo no existe.
   * @throws {ConflictError}          el vehículo no está disponible.
   */
  async execute(input) {
    throw new Error('RegisterRentalUseCase.execute no implementado');
  }
}
