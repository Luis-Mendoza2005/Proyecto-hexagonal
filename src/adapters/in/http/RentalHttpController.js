import { respondKnownError } from './httpErrors.js';

/**
 * ADAPTADOR DE ENTRADA — traduce HTTP a llamadas a los puertos de entrada de alquileres
 * y el resultado (o el error) a una respuesta HTTP. Solo conoce los contratos `*UseCase`.
 */
export class RentalHttpController {
  /**
   * @param {import('../../../application/ports/in/RegisterRentalUseCase.js').RegisterRentalUseCase} registerRental
   * @param {import('../../../application/ports/in/ListRentalsUseCase.js').ListRentalsUseCase} listRentals
   * @param {import('../../../application/ports/in/GetRentalUseCase.js').GetRentalUseCase} getRental
   * @param {import('../../../application/ports/in/SuspendRentalUseCase.js').SuspendRentalUseCase} suspendRental
   */
  constructor(registerRental, listRentals, getRental, suspendRental) {
    this.registerRental = registerRental;
    this.listRentals = listRentals;
    this.getRental = getRental;
    this.suspendRental = suspendRental;
  }

  create = async (request, response, next) => {
    try {
      const rental = await this.registerRental.execute(request.body ?? {});
      response.status(201).json({ data: rental });
    } catch (error) {
      if (!respondKnownError(error, response)) next(error);
    }
  };

  list = async (request, response, next) => {
    try {
      const { rentals, meta } = await this.listRentals.execute(request.query);
      response.status(200).json({ data: rentals, meta });
    } catch (error) {
      if (!respondKnownError(error, response)) next(error);
    }
  };

  get = async (request, response, next) => {
    try {
      const rental = await this.getRental.execute(request.params.id);
      response.status(200).json({ data: rental });
    } catch (error) {
      if (!respondKnownError(error, response)) next(error);
    }
  };

  suspend = async (request, response, next) => {
    try {
      const rental = await this.suspendRental.execute(request.params.id, request.body ?? {});
      response.status(200).json({ data: rental });
    } catch (error) {
      if (!respondKnownError(error, response)) next(error);
    }
  };
}
