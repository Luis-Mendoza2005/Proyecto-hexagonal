import { respondKnownError } from './httpErrors.js';

/**
 * ADAPTADOR DE ENTRADA — traduce HTTP a una llamada al puerto de entrada y el resultado
 * (o el error) a una respuesta HTTP. Solo conoce el contrato `GetRentalUseCase`.
 */
export class RentalHttpController {
  /** @param {import('../../../application/ports/in/GetRentalUseCase.js').GetRentalUseCase} getRental */
  constructor(getRental) {
    this.getRental = getRental;
  }

  get = async (request, response, next) => {
    try {
      const rental = await this.getRental.execute(request.params.id);
      response.status(200).json({ data: rental });
    } catch (error) {
      if (!respondKnownError(error, response)) next(error);
    }
  };
}
