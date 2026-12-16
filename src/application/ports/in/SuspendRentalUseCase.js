/**
 * PUERTO DE ENTRADA — CU-03: suspender un alquiler en medio de su término.
 */
export class SuspendRentalUseCase {
  /**
   * @param {string} id  Identificador del alquiler.
   * @param {{ reason: string }} input
   * @returns {Promise<import('../../../domain/rental.js').Rental>}
   * @throws {InvalidInputError}      id o razón inválidos.
   * @throws {ResourceNotFoundError}  el alquiler no existe.
   * @throws {ConflictError}          el alquiler ya finalizó o ya estaba suspendido.
   */
  async execute(id, input) {
    throw new Error('SuspendRentalUseCase.execute no implementado');
  }
}
