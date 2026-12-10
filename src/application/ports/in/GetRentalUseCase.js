/**
 * PUERTO DE ENTRADA (driving port) — lo que el núcleo ofrece al exterior.
 * Los adaptadores de entrada (p. ej. el controlador HTTP) solo conocen este contrato,
 * nunca la clase que lo implementa.
 *
 * Caso de uso CU-02: consultar un alquiler por su identificador.
 */
export class GetRentalUseCase {
  /**
   * @param {string} id  Identificador (UUID) del alquiler.
   * @returns {Promise<import('../../../domain/rental.js').Rental>}
   * @throws {InvalidInputError}      si el id no es un UUID válido.
   * @throws {ResourceNotFoundError}  si el alquiler no existe.
   */
  async execute(id) {
    throw new Error('GetRentalUseCase.execute no implementado');
  }
}
