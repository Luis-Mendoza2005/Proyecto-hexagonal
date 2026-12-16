import { respondKnownError } from './httpErrors.js';

/** ADAPTADOR DE ENTRADA — traduce HTTP a los puertos de entrada de vehículos. */
export class VehicleHttpController {
  /**
   * @param {import('../../../application/ports/in/RegisterVehicleUseCase.js').RegisterVehicleUseCase} registerVehicle
   * @param {import('../../../application/ports/in/ListVehiclesUseCase.js').ListVehiclesUseCase} listVehicles
   */
  constructor(registerVehicle, listVehicles) {
    this.registerVehicle = registerVehicle;
    this.listVehicles = listVehicles;
  }

  create = async (request, response, next) => {
    try {
      const vehicle = await this.registerVehicle.execute(request.body ?? {});
      response.status(201).json({ data: vehicle });
    } catch (error) {
      if (!respondKnownError(error, response)) next(error);
    }
  };

  list = async (request, response, next) => {
    try {
      const vehicles = await this.listVehicles.execute(request.query);
      response.status(200).json({ data: vehicles });
    } catch (error) {
      if (!respondKnownError(error, response)) next(error);
    }
  };
}
